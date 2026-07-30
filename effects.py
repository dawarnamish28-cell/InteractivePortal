"""Effect registry and keyboard-facing effect selection."""
from __future__ import annotations

import random

EFFECTS = ("portrait", "thermal", "ir", "hologram", "prism", "contour", "cyberpunk", "neural", "chromatic", "heat", "glitch")
KEY_EFFECTS = {
    49: "portrait", 50: "thermal", 51: "ir", 52: "hologram",
    53: "prism", 54: "contour", 55: "cyberpunk", 56: "neural",
}


def random_effect() -> str:
    return random.choice(EFFECTS)
