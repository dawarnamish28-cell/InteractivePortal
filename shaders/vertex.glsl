#version 330
in vec2 in_pos;
in vec2 in_uv;
out vec2 uv;
out vec2 screen_uv;
void main() {
    uv = in_uv;
    // Actual camera coordinate behind this deformed mesh vertex. `uv` remains
    // local to the panel for procedural grids and scan patterns.
    screen_uv = in_pos * 0.5 + 0.5;
    gl_Position = vec4(in_pos, 0.0, 1.0);
}
