#version 330
uniform sampler2D camera_tex; uniform float u_time, u_alpha, u_speed, u_intensity, u_rotation;
in vec2 uv; out vec4 fragColor;
float hash(vec2 p){return fract(sin(dot(p,vec2(41.17,289.63)))*43758.54);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+1.),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.55;for(int i=0;i<5;i++){s+=a*noise(p);p=p*2.03+4.2;a*=.5;}return s;}
void main(){vec2 p=uv-.5;float r=length(p),a=atan(p.y,p.x)+u_rotation;vec2 q=vec2(a*1.9-r*5.2,r*8.-u_time*(.35+u_speed*18.));float cloud=fbm(q+u_time*.06);float arms=smoothstep(.36,.82,fbm(vec2(a*2.8-r*7.,r*10.-u_time*.18)));vec3 deep=mix(vec3(.008,.012,.07),vec3(.22,.02,.52),cloud);vec3 cyan=vec3(.04,.55,1.)*pow(arms,3.);float core=exp(-r*9.)*(.75+.25*sin(u_time*2.));float edge=smoothstep(.42,.0,abs(r-.48));vec3 energy=deep+cyan+vec3(.8,.24,1.)*core+vec3(.1,.7,1.)*edge;fragColor=vec4(energy,u_alpha);}
