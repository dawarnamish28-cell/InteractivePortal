#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; in vec2 screen_uv; out vec4 fragColor;
float luma(vec2 p){return dot(texture(camera_tex,p).rgb,vec3(.2126,.7152,.0722));}
vec3 inferno(float x){vec3 a=vec3(.001,.001,.014),b=vec3(.18,.014,.28),c=vec3(.9,.16,.04),d=vec3(1.,.92,.42);return mix(mix(mix(a,b,smoothstep(.0,.30,x)),c,smoothstep(.25,.68,x)),d,smoothstep(.64,1.,x));}
void main(){vec2 p=screen_uv+vec2(sin(screen_uv.y*42.+u_time*2.)*.0018,0.);float t=pow(luma(p),.62);float detail=abs(luma(p+vec2(.002,0))-luma(p-vec2(.002,0)))+abs(luma(p+vec2(0,.002))-luma(p-vec2(0,.002)));vec3 c=inferno(clamp(t+detail*.85,0.,1.));float scan=.93+.07*sin(uv.y*720.);fragColor=vec4(c*scan,u_alpha);}
