"""Gesture state machine with debounced pinch and motion events."""
from __future__ import annotations

from dataclasses import dataclass
import time
import numpy as np


@dataclass(slots=True)
class GestureState:
    pinch: bool = False
    pinch_started: bool = False
    double_pinch: bool = False
    freeze: bool = False
    expansion: float = 0.0


class GestureEngine:
    def __init__(self) -> None:
        self.last_pinch = 0.0
        self.last_area: float | None = None
        self.still_since: float | None = None
        self.was_pinch = False

    def update(self, landmarks: list[np.ndarray], corners: np.ndarray | None, speed: float) -> GestureState:
        now = time.monotonic()
        pinch = any(np.linalg.norm(hand[4] - hand[8]) < 0.055 for hand in landmarks)
        started = pinch and not self.was_pinch
        double = started and now - self.last_pinch < 0.42
        if started:
            self.last_pinch = now
        self.was_pinch = pinch
        area = 0.0 if corners is None else abs(np.cross(corners[1] - corners[0], corners[3] - corners[0]))
        expansion = 0.0 if self.last_area is None else area - self.last_area
        self.last_area = area
        self.still_since = now if speed > 0.007 else (self.still_since or now)
        return GestureState(pinch, started, double, now - self.still_since > 1.3, expansion)
