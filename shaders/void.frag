#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; out vec4 fragColor;
float h(vec2 p){return fract(sin(dot(p,vec2(23.4,71.7)))*43758.5);}
void main(){vec2 p=uv-.5;float r=length(p);float a=atan(p.y,p.x)+u_rotation;float stars=step(.996,h(floor(p*vec2(130.,95.))));float ring=exp(-abs(r-.32-sin(a*3.+u_time)*.025)*35.);vec3 c=vec3(.002,.004,.018)+stars*vec3(.3,.65,1.)+ring*vec3(.55,.05,1.);float lens=smoothstep(.48,.03,r);c+=vec3(.08,.22,.6)*pow(lens,5.);fragColor=vec4(c,u_alpha);}
