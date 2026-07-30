"""Minimal in-window status overlay; rendering remains GPU-first."""
from __future__ import annotations

import cv2
import numpy as np


def draw_hud(frame: np.ndarray, fps: float, effect: str, tracking: bool, gesture: str) -> np.ndarray:
    overlay = frame.copy()
    cv2.rectangle(overlay, (24, 22), (355, 124), (8, 17, 36), -1)
    cv2.addWeighted(overlay, .62, frame, .38, 0, frame)
    lines = (f"{fps:05.1f} FPS", f"EFFECT  {effect.upper()}", f"TRACKING  {'LOCKED' if tracking else 'SEARCHING'}", f"GESTURE  {gesture.upper()}")
    for i, line in enumerate(lines):
        color = (232, 200, 85) if i < 2 else ((90, 255, 170) if tracking else (110, 160, 255))
        cv2.putText(frame, line, (42, 48 + i * 21), cv2.FONT_HERSHEY_SIMPLEX, .48, color, 1, cv2.LINE_AA)
    return frame
