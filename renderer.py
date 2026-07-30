"""ModernGL compositor: camera texture + mesh effects + glowing animated border."""
from __future__ import annotations

from pathlib import Path
import moderngl
import numpy as np

from config import RenderConfig, SHADER_DIR
from mesh import PortalMesh
from particles import ParticleSystem


class Renderer:
    def __init__(self, ctx: moderngl.Context, width: int, height: int, config: RenderConfig) -> None:
        self.ctx, self.width, self.height, self.config = ctx, width, height, config
        self.camera = ctx.texture((width, height), 3)
        self.camera.filter = moderngl.LINEAR, moderngl.LINEAR
        self.camera.swizzle = "BGR1"
        self.base = self._program("vertex.glsl", "camera.frag")
        screen = np.array([[-1, -1, 0, 0], [1, -1, 1, 0], [-1, 1, 0, 1], [1, 1, 1, 1]], "f4")
        self.base_vao = ctx.vertex_array(self.base, [(ctx.buffer(screen.tobytes()), "2f 2f", "in_pos", "in_uv")])
        # The mesh is the mask: shaders below transform only camera pixels
        # inside the four-fingertip quadrilateral.
        self.effects = {name: self._program("vertex.glsl", f"{name}.frag") for name in ("portrait", "thermal", "ir", "hologram", "prism", "contour", "chromatic", "heat", "glitch", "cyberpunk", "neural")}
        self.mesh = PortalMesh(ctx, config.mesh_resolution)
        self.effect_vaos = {k: self.mesh.vao(p) for k, p in self.effects.items()}
        self.border = self._program("vertex.glsl", "panel_border.frag")
        self.border_vao = self.mesh.vao(self.border)
        self.particle = self._program("particle.vert", "particle.frag")
        self.particles = ParticleSystem(ctx, config.particle_count)
        self.particle_vao = self.particles.vao(self.particle)
        ctx.enable(moderngl.BLEND)
        ctx.blend_func = moderngl.SRC_ALPHA, moderngl.ONE_MINUS_SRC_ALPHA

    def _program(self, vertex: str, fragment: str) -> moderngl.Program:
        return self.ctx.program(vertex_shader=(SHADER_DIR / vertex).read_text(), fragment_shader=(SHADER_DIR / fragment).read_text())

    @staticmethod
    def _uniform(program: moderngl.Program, name: str, value: object) -> None:
        if name in program: program[name].value = value

    def render(self, frame: np.ndarray, corners: np.ndarray | None, alpha: float, time_s: float, effect: str, speed: float) -> None:
        self.camera.write(frame.tobytes())
        self.ctx.clear(0.005, 0.01, 0.03)
        self.base["camera_tex"].value = 0
        self.camera.use(0); self.base_vao.render(moderngl.TRIANGLE_STRIP)
        if corners is None or alpha <= 0.0: return
        self.mesh.update(corners)
        program = self.effects[effect]
        rotation = float(np.arctan2(corners[1, 1] - corners[0, 1], corners[1, 0] - corners[0, 0]))
        for name, value in (("camera_tex", 0), ("u_time", time_s), ("u_alpha", alpha), ("u_speed", speed), ("u_rotation", rotation), ("u_intensity", min(1.5, .35 + abs(np.cross(corners[1]-corners[0], corners[3]-corners[0])) * 2))): self._uniform(program, name, value)
        self.camera.use(0); self.effect_vaos[effect].render(moderngl.TRIANGLES)
        if self.config.border_enabled:
            self._uniform(self.border, "u_time", time_s); self._uniform(self.border, "u_speed", speed)
            self._uniform(self.border, "u_alpha", alpha)
            self.border_vao.render(moderngl.TRIANGLES)
        if self.config.particles_enabled:
            self.particles.update(corners, time_s, speed)
            self._uniform(self.particle, "u_time", time_s); self._uniform(self.particle, "u_speed", speed)
            if "u_corners" in self.particle: self.particle["u_corners"].write(corners.astype("f4").tobytes())
            self.particle_vao.render(moderngl.POINTS)
