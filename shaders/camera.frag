#version 330
uniform sampler2D camera_tex;
in vec2 uv; out vec4 fragColor;
void main() { fragColor = texture(camera_tex, uv); }
