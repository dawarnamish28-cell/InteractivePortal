#version 330
in float life; out vec4 fragColor; void main(){float d=length(gl_PointCoord-.5)*2.;fragColor=vec4(.15,.7,1.,(1.-d)*(1.-life)*.8);}
