#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; in vec2 screen_uv; out vec4 fragColor;
void main(){vec2 p=uv-.5;vec2 d=normalize(p+vec2(.0001))*(.002+.006*sin(length(p)*20.-u_time));vec3 c=vec3(texture(camera_tex,screen_uv+d).r,texture(camera_tex,screen_uv).g,texture(camera_tex,screen_uv-d).b);float sheen=.5+.5*sin(atan(p.y,p.x)*5.+length(p)*15.+u_rotation*3.);vec3 tint=.5+.5*cos(vec3(0.,2.,4.)+sheen*3.);float facets=pow(.5+.5*sin(p.x*31.+p.y*19.+u_time*.4),14.);fragColor=vec4(c*.52+tint*(.24+.32*facets)+vec3(.1,.55,1.)*pow(1.-length(p)*1.55,6.),u_alpha);}
