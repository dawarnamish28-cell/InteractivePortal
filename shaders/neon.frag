#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; out vec4 fragColor;
void main(){vec2 p=uv-.5;float r=length(p);float grid=min(abs(sin(p.x*28.+u_rotation*5.)),abs(sin(p.y*28.)));float lines=pow(1.-grid,18.);vec3 n=.5+.5*cos(u_time*.55+vec3(0.,2.,4.)+r*12.);vec3 c=vec3(.006,.008,.025)+n*(pow(1.-min(r*1.5,1.),2.)*.32+lines*.85);fragColor=vec4(c,u_alpha);}
