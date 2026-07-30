#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity;
in vec2 uv; in vec2 screen_uv; out vec4 fragColor;
void main(){vec2 d=vec2(sin(uv.y*55.+u_time*4.),sin(uv.x*40.-u_time*3.))*.006*(1.+u_intensity);vec3 c=texture(camera_tex,screen_uv+d).rgb;float glow=pow(max(0.,sin(uv.y*18.+u_time*3.)),9.);fragColor=vec4(c*.52+vec3(1.,.12,.02)*glow+vec3(.08,.25,.75)*(.35-glow),u_alpha);}
