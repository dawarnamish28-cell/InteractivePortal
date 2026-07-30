#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity,u_rotation;
in vec2 uv; in vec2 screen_uv; out vec4 fragColor;
void main(){vec3 c=texture(camera_tex,screen_uv+vec2(sin(screen_uv.y*120.+u_time*6.)*.002,0)).rgb;float scan=.78+.22*sin(uv.y*900.+u_time*8.);float n=fract(sin(dot(floor(uv*vec2(310.,190.)),vec2(12.9,78.2)))*43758.5);float rim=pow(1.-min(min(uv.x,uv.y),min(1.-uv.x,1.-uv.y))*2.,7.);float l=dot(c,vec3(.25,.65,.1));float cut=smoothstep(.08,.72,l);vec3 holo=vec3(.002,.018,.06)+vec3(.02,.63,1.)*(cut*1.18)+vec3(.05,.55,1.)*rim+vec3(1.,.08,.62)*step(.985,n)*cut;fragColor=vec4(holo*scan+n*.02,u_alpha);}
