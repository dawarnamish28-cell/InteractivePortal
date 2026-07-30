"""GPU-rendered energy particles emitted from moving portal corners."""
from __future__ import annotations

import moderngl
import numpy as np


class ParticleSystem:
    def __init__(self, ctx: moderngl.Context, count: int) -> None:
        self.ctx, self.count = ctx, count
        rng = np.random.default_rng(7)
        self.data = np.empty((count, 4), "f4")
        self.data[:, :2] = rng.uniform(-1, 1, (count, 2))
        self.data[:, 2] = rng.random(count)
        self.data[:, 3] = rng.integers(0, 4, count)
        self.vbo = ctx.buffer(self.data.tobytes(), dynamic=True)

    def update(self, corners: np.ndarray, time_s: float, speed: float) -> None:
        # Draw shader animates positions; CPU updates only the four moving emitters.
        self.corners = corners.astype("f4")
        self.time, self.speed = time_s, speed

    def vao(self, program: moderngl.Program) -> moderngl.VertexArray:
        return self.ctx.vertex_array(program, [(self.vbo, "2f 1f 1f", "seed_pos", "seed", "corner_id")])
