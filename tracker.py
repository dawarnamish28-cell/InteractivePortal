"""MediaPipe two-hand tracker that converts fingertips into stable portal corners."""
from __future__ import annotations

from collections import deque
import time
from dataclasses import dataclass
import cv2
import mediapipe as mp
import numpy as np

from config import TrackingConfig
from filters import PointSmoother

TIPS = (4, 8, 12, 16, 20)
PAIRS = ((4, 8), (4, 12), (8, 12), (4, 16), (8, 16), (12, 16), (4, 20), (8, 20), (12, 20), (16, 20))


@dataclass(slots=True)
class TrackingResult:
    corners: np.ndarray | None
    landmarks: list[np.ndarray]
    confidence: float
    speed: float


class HandTracker:
    def __init__(self, config: TrackingConfig) -> None:
        self.config = config
        self.hands = mp.solutions.hands.Hands(False, config.max_hands, 1, config.detection_confidence, config.tracking_confidence)
        self.filters = [PointSmoother(config.smoothing_min_cutoff, config.smoothing_beta) for _ in range(4)]
        self.previous: np.ndarray | None = None
        self.last_seen = 0.0
        self.velocity = deque(maxlen=8)

    @staticmethod
    def _pair(hand: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
        # Priority ordering makes pair selection deterministic; hand-world depth filters curled fingers.
        for a, b in PAIRS:
            if np.linalg.norm(hand[a] - hand[b]) > .035:
                return hand[a], hand[b]
        return hand[4], hand[8]

    def process(self, frame: np.ndarray) -> TrackingResult:
        now = time.monotonic()
        output = self.hands.process(cv2.cvtColor(frame, cv2.COLOR_BGR2RGB))
        all_hands: list[np.ndarray] = []
        if output.multi_hand_landmarks:
            for hand in output.multi_hand_landmarks:
                # OpenGL texture upload treats the first camera row as the
                # lower row. Match that displayed orientation exactly so a
                # hand moving up moves the portal up on screen.
                all_hands.append(np.asarray([(p.x * 2 - 1, p.y * 2 - 1) for p in hand.landmark], dtype="f4"))
        if len(all_hands) >= 2:
            # Left-to-right ordering persists well across frame-to-frame detections.
            all_hands.sort(key=lambda h: float(h[:, 0].mean()))
            a0, a1 = self._pair(all_hands[0]); b0, b1 = self._pair(all_hands[1])
            raw = np.array((a0, a1, b1, b0), dtype="f4")
            corners = np.array([f.update(p, now) for f, p in zip(self.filters, raw)], dtype="f4")
            speed = 0.0 if self.previous is None else float(np.mean(np.linalg.norm(corners - self.previous, axis=1)))
            self.previous, self.last_seen = corners, now
            self.velocity.append(speed)
            return TrackingResult(corners, all_hands, 1.0, float(np.mean(self.velocity)))
        fade = max(0.0, 1.0 - (now - self.last_seen) / self.config.fade_seconds)
        return TrackingResult(self.previous, all_hands, fade, float(np.mean(self.velocity)) if self.velocity else 0.0)

    def close(self) -> None:
        self.hands.close()
