"""Interactive Portal entry point."""
from __future__ import annotations

import argparse
import logging
import platform
import time
import glfw
import moderngl

from camera import Camera
from config import AppConfig
from effects import KEY_EFFECTS, random_effect
from gestures import GestureEngine
from renderer import Renderer
from tracker import HandTracker
from ui import draw_hud


def main() -> None:
    parser = argparse.ArgumentParser(description="GPU hand-controlled holographic portal")
    parser.add_argument("--camera", type=int, default=0); parser.add_argument("--width", type=int, default=1280); parser.add_argument("--height", type=int, default=720)
    args = parser.parse_args(); config = AppConfig(); config.camera.index = args.camera; config.camera.width = args.width; config.camera.height = args.height
    logging.basicConfig(level=logging.INFO, format="%(levelname)s %(message)s")
    camera = Camera(config.camera); tracker = HandTracker(config.tracking); gestures = GestureEngine()
    if not glfw.init(): raise RuntimeError("GLFW initialization failed")
    glfw.window_hint(glfw.CONTEXT_VERSION_MAJOR, 3)
    glfw.window_hint(glfw.CONTEXT_VERSION_MINOR, 3)
    glfw.window_hint(glfw.OPENGL_PROFILE, glfw.OPENGL_CORE_PROFILE)
    # AppKit requires forward-compatible core contexts; without this GLFW may
    # return a null window even on otherwise capable Apple GPUs.
    if platform.system() == "Darwin":
        glfw.window_hint(glfw.OPENGL_FORWARD_COMPAT, glfw.TRUE)
    window = glfw.create_window(camera.width, camera.height, "INTERACTIVE PORTAL", None, None)
    if not window:
        error_code, description = glfw.get_error()
        glfw.terminate()
        detail = description.decode() if description else "No GLFW diagnostic was returned."
        raise RuntimeError(f"Could not create OpenGL window: {detail}")
    glfw.make_context_current(window); glfw.swap_interval(1); renderer = Renderer(moderngl.create_context(), camera.width, camera.height, config.render)
    effect, frozen, frozen_corners, last = config.render.effect, False, None, time.monotonic(); fps = 60.0
    key_events: list[int] = []

    def on_key(_: object, key: int, __: int, action: int, ___: int) -> None:
        if action == glfw.PRESS:
            key_events.append(key)

    glfw.set_key_callback(window, on_key)
    try:
        while not glfw.window_should_close(window):
            now = time.monotonic(); dt = now - last; last = now; fps = .9 * fps + .1 / max(dt, 1e-5)
            frame = camera.read()
            if frame is None: continue
            result = tracker.process(frame); state = gestures.update(result.landmarks, result.corners, result.speed)
            if state.double_pinch: config.render.border_enabled = not config.render.border_enabled
            if state.pinch_started and not frozen: effect = random_effect()
            corners = frozen_corners if frozen else result.corners
            renderer.render(frame, corners, result.confidence, now, effect, result.speed)
            glfw.swap_buffers(window); glfw.poll_events()
            for key in key_events:
                if key == glfw.KEY_ESCAPE: glfw.set_window_should_close(window, True)
                elif key == glfw.KEY_9: effect = random_effect()
                elif key in KEY_EFFECTS: effect = KEY_EFFECTS[key]
                elif key == glfw.KEY_SPACE: frozen, frozen_corners = not frozen, result.corners
                elif key == glfw.KEY_B: config.render.border_enabled = not config.render.border_enabled
                elif key == glfw.KEY_P: config.render.particles_enabled = not config.render.particles_enabled
                elif key == glfw.KEY_R: frozen, frozen_corners, effect = False, None, "portrait"
            key_events.clear()
            # HUD is intentionally in the title bar to preserve the full GPU composition.
            glfw.set_window_title(window, f"INTERACTIVE PORTAL  |  {fps:4.0f} FPS  |  {effect.upper()}  |  {'LOCKED' if corners is not None else 'SEARCHING'}")
    finally:
        tracker.close(); camera.close(); glfw.destroy_window(window); glfw.terminate()


if __name__ == "__main__": main()
