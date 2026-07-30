#version 330
uniform float u_time,u_speed,u_alpha;
in vec2 uv; out vec4 fragColor;
float line(float value,float width){return 1.-smoothstep(width,width+.008,value);}
void main(){
    float d=min(min(uv.x,1.-uv.x),min(uv.y,1.-uv.y));
    float outer=line(d,.030);
    float core=line(d,.010);
    float flow=.62+.38*sin((uv.x+uv.y)*26.-u_time*(4.+u_speed*60.));
    vec3 cyan=vec3(.02,.55,1.); vec3 hot=vec3(1.,.04,.52);
    vec3 col=cyan*outer*(.42+.58*flow)+vec3(.45,.88,1.)*core*1.2;
    // Four bright L-brackets reinforce the physical AR panel silhouette.
    vec2 q=abs(uv-.5)-.5;
    float corner=max(abs(q.x),abs(q.y));
    float nearCorner=1.-smoothstep(.10,.18,min(abs(uv.x),min(abs(uv.y),min(abs(1.-uv.x),abs(1.-uv.y)))));
    float brackets=outer*nearCorner;
    col+=hot*brackets*(.7+.3*sin(u_time*5.));
    fragColor=vec4(col, max(outer*.88, brackets)*u_alpha);
}
