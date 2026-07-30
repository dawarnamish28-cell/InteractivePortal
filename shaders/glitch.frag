#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity;
in vec2 uv; in vec2 screen_uv; out vec4 fragColor;
float h(float x){return fract(sin(x)*43758.5);}
float h(vec2 p){return fract(sin(dot(p,vec2(41.71,289.13)))*43758.5);}
void main(){float row=floor(uv.y*180.);float event=step(.88,h(row+floor(u_time*8.)));float shift=(h(row+floor(u_time*8.))-.5)*event*.08;vec3 c=vec3(texture(camera_tex,screen_uv+vec2(shift,0)).r,texture(camera_tex,screen_uv).g,texture(camera_tex,screen_uv-vec2(shift,0)).b);float bits=step(.988,h(floor(uv*vec2(150.,92.))+floor(u_time*6.)));fragColor=vec4(c*.58+event*vec3(.05,.28,.55)+bits*vec3(.7,.1,1.),u_alpha);}
