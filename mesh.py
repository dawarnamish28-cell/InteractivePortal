"""Dynamic bilinear grid used to make the portal a genuine deformable surface."""
from __future__ import annotations

import moderngl
import numpy as np


class PortalMesh:
    def __init__(self, ctx: moderngl.Context, resolution: int) -> None:
        self.ctx, self.resolution = ctx, resolution
        uv = np.stack(np.meshgrid(np.linspace(0, 1, resolution), np.linspace(0, 1, resolution)), -1).reshape(-1, 2)
        indices: list[int] = []
        for y in range(resolution - 1):
            for x in range(resolution - 1):
                i = y * resolution + x
                indices.extend((i, i + 1, i + resolution, i + 1, i + resolution + 1, i + resolution))
        self.vbo = ctx.buffer(reserve=len(uv) * 16, dynamic=True)
        self.ibo = ctx.buffer(np.asarray(indices, dtype="u4").tobytes())
        self.count = len(indices)
        self.update(np.array([[-.3, -.3], [.3, -.3], [.3, .3], [-.3, .3]], dtype="f4"))

    def update(self, corners: np.ndarray) -> None:
        u, v = np.meshgrid(np.linspace(0, 1, self.resolution), np.linspace(0, 1, self.resolution))
        # Bilinear interpolation supports independent, non-rectangular corners.
        pts = ((1-u[..., None])*(1-v[..., None])*corners[0] + u[..., None]*(1-v[..., None])*corners[1] +
               u[..., None]*v[..., None]*corners[2] + (1-u[..., None])*v[..., None]*corners[3]).reshape(-1, 2)
        data = np.concatenate((pts, np.stack((u.ravel(), v.ravel()), 1)), 1).astype("f4")
        self.vbo.write(data.tobytes())

    def vao(self, program: moderngl.Program) -> moderngl.VertexArray:
        return self.ctx.vertex_array(program, [(self.vbo, "2f 2f", "in_pos", "in_uv")], self.ibo)
