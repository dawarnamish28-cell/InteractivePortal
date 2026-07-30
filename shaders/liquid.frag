#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity;
in vec2 uv; out vec4 fragColor;
void main(){vec2 d=vec2(sin(uv.y*35.+u_time*2.),cos(uv.x*29.-u_time*1.7))*.009*u_intensity;vec3 c=texture(camera_tex,uv+d).rgb;fragColor=vec4(c+vec3(.0,.14,.2),u_alpha*.9);}
