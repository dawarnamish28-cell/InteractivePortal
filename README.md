# Interactive Portal

A local, GPU-rendered hand-controlled visual portal for a webcam. Two hands provide four dynamic corners; the portal is a 60×60 bilinear mesh rather than a screen-space rectangle. ModernGL composites live video, GLSL effects, an animated neon boundary, and GPU point particles.

## Features

- Two-hand MediaPipe tracking with priority fingertip selection (thumb/index, thumb/middle, index/middle, then alternatives).
- One Euro and EMA landmark smoothing, confidence fading, stable left-to-right hand ordering.
- Eleven live-camera AR treatments: the primary **Portrait** mode reconstructs the covered live face as cyan scan-lines, contours and particles; thermal, infrared, hologram, prism, contour, Cyberpunk, Neural, chromatic, heat and glitch provide alternatives. A GPU-drawn neon frame and animated corner brackets precisely surround the covered area.
- Animated border and 4,096 orbiting, corner-emitted GPU particles.
- Pinch to cycle effects; double pinch toggles the border; a held-still gesture is detected for future installation mappings.

## Install and run

Requires Python 3.12 and a GPU driver supporting OpenGL 3.3.

```bash
cd InteractivePortal
python3.12 -m venv .venv
source .venv/bin/activate              # Windows: .venv\\Scripts\\activate
pip install -r requirements.txt
python main.py
```

For a different camera or capture size:

```bash
python main.py --camera 1 --width 1920 --height 1080
```

On macOS, grant camera permission to the terminal or Python interpreter. On Linux, verify the account can read `/dev/video0`. If no window opens, update the graphics driver and confirm OpenGL 3.3 is available.

## Controls

| Key | Action |
| --- | --- |
| 1–8 | Portrait, Thermal, Infrared, Hologram, Prism, Contour, Cyberpunk, Neural |
| 9 | Random effect |
| Space | Freeze/unfreeze current portal geometry |
| B | Toggle animated border |
| P | Toggle particles |
| R | Reset to Portal |
| Esc | Exit |

Pinch cycles to a randomly selected effect. Double-pinch toggles the animated border. A wider portal raises effect intensity, hand rotation steers effects with directional detail, and hand movement increases particle energy.

## Architecture

`camera.py` captures a BGR frame. `tracker.py` produces smoothed normalized corners and confidence. `mesh.py` bilinearly updates a 60×60 VBO each frame. `renderer.py` uploads the camera texture once, renders it as the background, then renders the portal mesh and composited border/particles. Each file in `shaders/` is a standalone GLSL effect program.

```
camera → MediaPipe tracker → filters → deformable mesh → GLSL effect → border + particles → GLFW window
```

## Performance notes

Start at 1280×720. The mesh, texture, and buffers are allocated once and reused. Use a dedicated GPU on dual-GPU laptops. If the camera cannot sustain the requested mode, choose `--width 1280 --height 720` or reduce `particle_count` in `config.py`.

## Troubleshooting

- **Camera error:** try `--camera 1`, close video-conferencing software, or grant OS camera permission.
- **Black render window:** ensure an OpenGL 3.3+ driver; remote-desktop sessions often expose a software OpenGL renderer.
- **Hands are not found:** light both hands evenly and keep their fingertips apart.
- **Low FPS:** lower capture resolution; this is usually the dominant cost.

## Future extension points

The effect registry, shader uniforms, gesture state machine, and renderer are intentionally separated so installation-specific effects, LUT textures, particle transform feedback, or MIDI/OSC controls can be added without changing tracking.
