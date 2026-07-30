#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; out vec4 fragColor;
float bolt(vec2 p,float o){float line=sin(p.x*17.+sin(p.y*10.+u_time*3.+o)*2.+o);return pow(max(0.,1.-abs(line+p.y*2.)),20.);}
void main(){vec2 p=uv-.5;float a=bolt(p,0.)+bolt(p,2.1)+bolt(vec2(p.y,-p.x),4.2);float glow=pow(a,.28);vec3 c=vec3(.004,.008,.035)+vec3(.08,.45,1.2)*glow+vec3(.65,.12,1.)*pow(a,3.);fragColor=vec4(c,u_alpha);}
