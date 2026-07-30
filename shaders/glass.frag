#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity;
in vec2 uv; out vec4 fragColor;
void main(){vec2 d=vec2(sin(uv.y*28.+u_time),cos(uv.x*31.-u_time))*.012*u_intensity;vec3 c=texture(camera_tex,uv+d).rgb;float shine=pow(1.-length(uv-.5)*1.5,5.);fragColor=vec4(c+vec3(.15,.28,.42)*shine,u_alpha*.82);}
