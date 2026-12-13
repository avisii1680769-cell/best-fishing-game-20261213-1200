export const C={cream:'#f5e5bf',muted:'#a7c3b8',gold:'#efbf70',ink:'#0e2e36',panel:'#112f38',green:'#9ad9ac',red:'#ee866f'};
export function text(c,str,x,y,size=16,color=C.cream,font='sans-serif',align='left'){c.fillStyle=color;c.font=`${font==='serif'?'':'500 '}${size}px ${font==='serif'?'Georgia,serif':'"Trebuchet MS",sans-serif'}`;c.textAlign=align;c.fillText(str,x,y);}
export function rect(c,x,y,w,h,r=12,fill=C.panel,stroke=null){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();}}
export function path(c,points,fill,stroke=null,width=1){c.beginPath();points.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));if(fill){c.closePath();c.fillStyle=fill;c.fill();}if(stroke){c.strokeStyle=stroke;c.lineWidth=width;c.stroke();}}
export function ellipse(c,x,y,rx,ry,color){c.beginPath();c.ellipse(x,y,rx,ry,0,0,Math.PI*2);c.fillStyle=color;c.fill();}
export function line(c,x,y,a,b,color,width=1){c.beginPath();c.moveTo(x,y);c.lineTo(a,b);c.strokeStyle=color;c.lineWidth=width;c.stroke();}
export function button(c,s,id,label,x,y,w,h=38,active=false){s.buttons.push({id,label,x,y,w,h});const focus=s.focus===s.buttons.length-1;rect(c,x,y,w,h,8,active?'#dcb875':focus?'#365c5c':'#23434a',focus?'#f0cf91':'#73938666');text(c,label,x+w/2,y+h/2+6,14,active?'#183a3b':C.cream,'sans-serif','center');}
export function heading(c,kicker,title,x,y){text(c,kicker,x,y,11,C.gold);text(c,title,x,y+37,31,C.cream,'serif');}
