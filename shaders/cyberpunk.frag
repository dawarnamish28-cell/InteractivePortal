#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; in vec2 screen_uv; out vec4 fragColor;
float l(vec2 p){return dot(texture(camera_tex,p).rgb,vec3(.2126,.7152,.0722));}
float h(vec2 p){return fract(sin(dot(p,vec2(41.7,93.2)))*43758.5);}
void main(){
    vec2 p=uv-.5; vec3 src=texture(camera_tex,screen_uv).rgb; float v=l(screen_uv);
    float e=length(vec2(l(screen_uv+vec2(.003,0))-l(screen_uv-vec2(.003,0)),l(screen_uv+vec2(0,.003))-l(screen_uv-vec2(0,.003))));
    vec2 g=uv*vec2(34.,21.); vec2 f=fract(g)-.5; float hex=max(abs(f.x)*1.15,abs(f.y)+abs(f.x)*.5);
    float hexline=1.-smoothstep(.39,.46,hex); float rain=step(.986,h(floor(g)+floor(u_time*7.)));
    vec3 noir=vec3(.003,.004,.018); vec3 face=vec3(.05,.55,1.)*pow(v,.72)+vec3(1.,.03,.48)*pow(max(v-.52,0.),1.7);
    vec3 c=noir+face*.75+vec3(.15,.9,1.)*smoothstep(.03,.17,e)*1.7+hexline*vec3(.02,.13,.31)+rain*vec3(1.,.1,.6);
    c*=.83+.17*sin(uv.y*820.+u_time*8.); fragColor=vec4(c,u_alpha);
}
