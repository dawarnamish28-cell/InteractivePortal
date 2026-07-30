#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; out vec4 fragColor;
float n(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
void main(){vec2 p=uv*5.;float f=0.;for(int i=0;i<5;i++){f+=n(floor(p));p=mat2(.8,-.6,.6,.8)*p*1.65+u_time*.05;}f/=5.;float vapor=smoothstep(.28,.82,f);vec3 c=mix(vec3(.006,.009,.025),vec3(.16,.08,.35),vapor)+vec3(.08,.5,.85)*pow(vapor,5.);fragColor=vec4(c,u_alpha);}
