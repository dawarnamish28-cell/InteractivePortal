#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; in vec2 screen_uv; out vec4 fragColor;
float l(vec2 p){return dot(texture(camera_tex,p).rgb,vec3(.2126,.7152,.0722));}
float hash(vec2 p){return fract(sin(dot(p,vec2(17.3,71.7)))*43758.5);}
void main(){
    float face=l(screen_uv); vec2 p=uv-.5; vec2 cell=floor(uv*vec2(24.,15.));
    vec2 local=fract(uv*vec2(24.,15.))-.5; float node=1.-smoothstep(.025,.065,length(local));
    float wires=(1.-smoothstep(.018,.045,abs(local.x)))+(1.-smoothstep(.018,.045,abs(local.y)));
    float energy_level=smoothstep(.18,.72,face)*( .55+.45*sin(hash(cell)*9.+u_time*2.));
    float edge=abs(l(screen_uv+vec2(.003,0))-l(screen_uv-vec2(.003,0)))+abs(l(screen_uv+vec2(0,.003))-l(screen_uv-vec2(0,.003)));
    vec3 c=vec3(.003,.008,.025)+vec3(.02,.26,.65)*energy_level*wires+vec3(.12,.8,1.)*node*energy_level+vec3(1.,.08,.5)*smoothstep(.05,.18,edge);
    fragColor=vec4(c,u_alpha);
}
