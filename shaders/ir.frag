#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; in vec2 screen_uv; out vec4 fragColor;
float l(vec2 p){return dot(texture(camera_tex,p).rgb,vec3(.299,.587,.114));}
void main(){float v=pow(l(screen_uv),.8);float edge=abs(l(screen_uv+vec2(.003,0))-l(screen_uv-vec2(.003,0)))+abs(l(screen_uv+vec2(0,.003))-l(screen_uv-vec2(0,.003)));float scan=.82+.18*sin(uv.y*740.+u_time*7.);float grid=step(.982,fract(uv.x*52.))+step(.986,fract(uv.y*36.));vec3 c=mix(vec3(.001,.012,.018),vec3(.02,.86,.42),v)+edge*vec3(.35,1.,.75)*2.4+grid*vec3(.04,.2,.1);fragColor=vec4(c*scan,u_alpha);}
