#version 330
uniform float u_time,u_speed; out vec4 fragColor;
void main(){float p=.65+.35*sin(u_time*5.+gl_FragCoord.x*.035);fragColor=vec4(.12*p,.55*p,1.,.96);}
