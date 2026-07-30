#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; out vec4 fragColor;
float n(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5);}
float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(n(i),n(i+vec2(1,0)),f.x),mix(n(i+vec2(0,1)),n(i+1.),f.x),f.y);}
void main(){vec2 p=uv-.5;float wave=sin(p.x*7.+u_time*.35+vnoise(p*4.+u_time*.05)*5.)*.18;float band=exp(-abs(p.y-wave)*12.);float wisps=band*(.55+.45*sin(p.x*18.-u_time));vec3 col=mix(vec3(.01,.08,.18),vec3(.08,1.,.62),wisps)+vec3(.55,.05,1.)*pow(wisps,4.);float rim=pow(1.-min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))*2.,5.);fragColor=vec4(col+rim*vec3(.1,.8,1.),u_alpha);}
