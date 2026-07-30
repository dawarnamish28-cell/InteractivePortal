#version 330
in vec2 seed_pos; in float seed,corner_id; uniform vec2 u_corners[4]; uniform float u_time,u_speed;
out float life; void main(){vec2 c=u_corners[int(corner_id)];float a=seed*31.4+u_time*(.5+seed);vec2 pos=c+vec2(cos(a),sin(a))*(.02+fract(seed*17.+u_time*.08)*.23)+seed_pos*.018;life=fract(seed+u_time*.12);gl_Position=vec4(pos,0.,1.);gl_PointSize=1.5+5.*(1.-life)+u_speed*120.;}
