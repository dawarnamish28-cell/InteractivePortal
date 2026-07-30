"""Low-latency landmark smoothing filters."""
from __future__ import annotations

import math
from dataclasses import dataclass

import numpy as np


@dataclass
class LowPass:
    value: np.ndarray | None = None

    def update(self, value: np.ndarray, alpha: float) -> np.ndarray:
        self.value = value if self.value is None else alpha * value + (1.0 - alpha) * self.value
        return self.value.copy()


class OneEuroFilter:
    """One Euro filter for responsive smoothing of a 2D point."""

    def __init__(self, min_cutoff: float = 1.1, beta: float = 0.025, d_cutoff: float = 1.0) -> None:
        self.min_cutoff, self.beta, self.d_cutoff = min_cutoff, beta, d_cutoff
        self.value_filter, self.derivative_filter = LowPass(), LowPass()
        self.timestamp: float | None = None

    @staticmethod
    def _alpha(cutoff: float, dt: float) -> float:
        tau = 1.0 / (2.0 * math.pi * cutoff)
        return 1.0 / (1.0 + tau / max(dt, 1e-5))

    def update(self, value: np.ndarray, timestamp: float) -> np.ndarray:
        if self.timestamp is None:
            self.timestamp = timestamp
            return self.value_filter.update(value, 1.0)
        dt = timestamp - self.timestamp
        self.timestamp = timestamp
        previous = self.value_filter.value if self.value_filter.value is not None else value
        derivative = (value - previous) / max(dt, 1e-5)
        speed = float(np.linalg.norm(self.derivative_filter.update(derivative, self._alpha(self.d_cutoff, dt))))
        return self.value_filter.update(value, self._alpha(self.min_cutoff + self.beta * speed, dt))


class PointSmoother:
    """One Euro followed by a light EMA, preserving stable corner identities."""

    def __init__(self, min_cutoff: float, beta: float, ema: float = 0.68) -> None:
        self.filter = OneEuroFilter(min_cutoff, beta)
        self.ema = ema
        self.value: np.ndarray | None = None

    def update(self, point: np.ndarray, timestamp: float) -> np.ndarray:
        filtered = self.filter.update(point, timestamp)
        self.value = filtered if self.value is None else self.ema * filtered + (1 - self.ema) * self.value
        return self.value.copy()
