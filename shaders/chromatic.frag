#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity;
in vec2 uv; in vec2 screen_uv; out vec4 fragColor;
void main(){vec2 p=uv-.5;float k=length(p)*(.008+u_intensity*.012);vec3 c=vec3(texture(camera_tex,screen_uv+p*k).r,texture(camera_tex,screen_uv).g,texture(camera_tex,screen_uv-p*k).b);float scan=.88+.12*sin(uv.y*620.);float vignette=1.-smoothstep(.18,.72,length(p));fragColor=vec4(c*.72*scan+vec3(.04,.16,.34)*vignette,u_alpha);}
