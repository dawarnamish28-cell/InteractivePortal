#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; in vec2 screen_uv; out vec4 fragColor;
float l(vec2 p){return dot(texture(camera_tex,p).rgb,vec3(.2126,.7152,.0722));}
void main(){float dx=l(screen_uv+vec2(.003,0))-l(screen_uv-vec2(.003,0));float dy=l(screen_uv+vec2(0,.003))-l(screen_uv-vec2(0,.003));float e=smoothstep(.045,.20,length(vec2(dx,dy)));float face=l(screen_uv);float bands=smoothstep(.04,.0,abs(fract(face*10.+u_time*.08)-.5));vec3 base=vec3(.006,.012,.035)+vec3(.03,.13,.32)*face+bands*vec3(.02,.16,.3);vec3 ink=vec3(.15,.82,1.)*e+vec3(.8,.1,1.)*pow(e,5.);fragColor=vec4(base+ink,u_alpha);}
