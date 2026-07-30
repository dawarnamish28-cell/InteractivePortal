"""Application configuration, kept in one place for easy tuning."""
from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path


ROOT = Path(__file__).parent
SHADER_DIR = ROOT / "shaders"


@dataclass(slots=True)
class CameraConfig:
    index: int = 0
    width: int = 1280
    height: int = 720
    fps: int = 60


@dataclass(slots=True)
class TrackingConfig:
    detection_confidence: float = 0.62
    tracking_confidence: float = 0.58
    max_hands: int = 2
    fade_seconds: float = 0.35
    smoothing_min_cutoff: float = 1.1
    smoothing_beta: float = 0.025


@dataclass(slots=True)
class RenderConfig:
    mesh_resolution: int = 60
    particle_count: int = 4096
    border_width: float = 0.013
    fullscreen: bool = False
    effect: str = "portrait"
    border_enabled: bool = True
    particles_enabled: bool = True


@dataclass(slots=True)
class AppConfig:
    camera: CameraConfig = field(default_factory=CameraConfig)
    tracking: TrackingConfig = field(default_factory=TrackingConfig)
    render: RenderConfig = field(default_factory=RenderConfig)
