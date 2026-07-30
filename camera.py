"""Webcam capture with predictable format and graceful errors."""
from __future__ import annotations

import logging
import cv2
import numpy as np

from config import CameraConfig

LOG = logging.getLogger(__name__)


class Camera:
    def __init__(self, config: CameraConfig) -> None:
        self.config = config
        self.cap = cv2.VideoCapture(config.index)
        if not self.cap.isOpened():
            raise RuntimeError(f"Unable to open camera {config.index}. Try --camera 1.")
        self.cap.set(cv2.CAP_PROP_FRAME_WIDTH, config.width)
        self.cap.set(cv2.CAP_PROP_FRAME_HEIGHT, config.height)
        self.cap.set(cv2.CAP_PROP_FPS, config.fps)
        self.cap.set(cv2.CAP_PROP_BUFFERSIZE, 1)
        LOG.info("Camera opened at %sx%s", self.width, self.height)

    @property
    def width(self) -> int: return int(self.cap.get(cv2.CAP_PROP_FRAME_WIDTH))
    @property
    def height(self) -> int: return int(self.cap.get(cv2.CAP_PROP_FRAME_HEIGHT))

    def read(self) -> np.ndarray | None:
        ok, frame = self.cap.read()
        # Rotate 180° for the inverted capture device, while retaining a
        # mirrored self-view: move your right hand right on screen.
        return cv2.flip(frame, -1) if ok else None

    def close(self) -> None:
        self.cap.release()
