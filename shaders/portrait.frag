#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; in vec2 screen_uv; out vec4 fragColor;
float lum(vec2 p){return dot(texture(camera_tex,p).rgb,vec3(.2126,.7152,.0722));}
float hash(vec2 p){return fract(sin(dot(p,vec2(27.19,91.73)))*43758.545);}
void main(){
    // Pixelated camera sample turns the live portrait into a digital sculpture.
    vec2 cell=floor(screen_uv*vec2(180.,100.));
    vec2 snapped=(cell+.5)/vec2(180.,100.);
    float l=lum(snapped);
    float dx=lum(screen_uv+vec2(.003,0.))-lum(screen_uv-vec2(.003,0.));
    float dy=lum(screen_uv+vec2(0,.003))-lum(screen_uv-vec2(0,.003));
    float edge=smoothstep(.035,.18,length(vec2(dx,dy)));
    float detail=smoothstep(.13,.75,l);
    float speck=step(.70,hash(cell+floor(u_time*5.)))*detail;
    float scan=.78+.22*sin(screen_uv.y*620.+u_time*9.);
    float grid=(step(.985,fract(uv.x*42.))+step(.985,fract(uv.y*28.)))*.10;
    vec3 dark=vec3(.002,.009,.025)+grid*vec3(.02,.10,.22);
    vec3 portrait=vec3(.03,.48,1.)*detail+vec3(.15,.95,1.3)*edge*1.4+vec3(1.,.12,.58)*speck;
    float pulse=.82+.18*sin(u_time*2.+length(uv-.5)*18.);
    fragColor=vec4((dark+portrait*pulse)*scan,u_alpha);
}
