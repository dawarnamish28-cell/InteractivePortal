#version 330
uniform sampler2D camera_tex; uniform float u_time,u_alpha,u_speed,u_intensity;
in vec2 uv; out vec4 fragColor;
float h(float n){return fract(sin(n)*43758.5453);}
void main(){vec2 g=uv*vec2(25.,38.);float col=floor(g.x), row=floor(g.y-u_time*(2.+h(col)*5.));float glyph=step(.55,h(col*13.+row*7.));float shape=step(.15,fract(g.x))*step(.12,fract(g.y));vec3 c=vec3(.0,.95,.25)*glyph*shape*(.45+.55*sin(row+u_time));fragColor=vec4(c,u_alpha);}
