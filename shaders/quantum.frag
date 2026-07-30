#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; out vec4 fragColor;
float h(float x){return fract(sin(x)*43758.5453);}
void main(){vec2 p=uv-.5;float r=length(p);float rings=pow(.5+.5*cos(r*55.-u_time*(3.+u_speed*45.)),18.);float spokes=pow(.5+.5*cos(atan(p.y,p.x)*12.+u_rotation*3.),16.);float dots=step(.992,h(floor(p.x*80.)+floor(p.y*80.)*91.+floor(u_time*4.)));vec3 q=vec3(.012,.025,.07)+vec3(.1,.75,1.)*rings+vec3(.75,.15,1.)*spokes+vec3(1.)*dots;fragColor=vec4(q,u_alpha);}
