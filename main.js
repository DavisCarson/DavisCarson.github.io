const $=id=>document.getElementById(id)
document.querySelectorAll('[data-dialog]').forEach(b=>b.onclick=()=>$(b.dataset.dialog).showModal())
document.querySelectorAll('dialog').forEach(d=>d.onclick=e=>{if(e.target===d && (e.clientX<d.getBoundingClientRect().left||e.clientX>d.getBoundingClientRect().right||e.clientY<d.getBoundingClientRect().top||e.clientY>d.getBoundingClientRect().bottom)) d.close()})
const notes=[['The city will reopen the east bridge on Friday.','Original statement. The city bulletin is the first source in this collection.'],['The city will reopen the east bridge on Friday.','Reprint. The paper reproduces the city bulletin word for word. Both records point to the same source.'],['According to the city bulletin, drivers can use the east bridge again on Friday.','Attribution. The radio host paraphrases the city bulletin. Three mentions lead back to one original statement.']]
const rs=[...document.querySelectorAll('.records button')]
rs.forEach((r,i)=>r.onclick=()=>{rs.forEach(b=>b.setAttribute('aria-pressed',String(b===r)));$('excerpt').textContent=notes[i][0];$('origin').textContent=notes[i][1]})
rs[0].click()
function lab(hex){
 const [r,g,b]=hex.slice(1).match(/../g).map(s=>parseInt(s,16)/255).map(t=>t<=.04045?t/12.92:((t+.055)/1.055)**2.4)
 const [x,y,z]=[(.4124564*r+.3575761*g+.1804375*b)/.95047,.2126729*r+.7151522*g+.072175*b,(.0193339*r+.119192*g+.9503041*b)/1.08883].map(t=>t>(6/29)**3?Math.cbrt(t):t*841/108+4/29)
 return [116*y-16,500*(x-y),200*(y-z)]
}
function de([l,a,b],[m,c,d]){
 const {hypot,sqrt,atan2,abs,exp,PI}=Math,rad=PI/180,cos=t=>Math.cos(t*rad),sin=t=>Math.sin(t*rad)
 const root=t=>sqrt(t**7/(t**7+25**7)),G=.5*(1-root((hypot(a,b)+hypot(c,d))/2))
 const A=a*(1+G),B=c*(1+G),C=hypot(A,b),D=hypot(B,d),M=(C+D)/2,L=(l+m)/2
 const h=(atan2(b,A)/rad+360)%360,k=(atan2(d,B)/rad+360)%360
 const dh=C*D===0?0:abs(k-h)<=180?k-h:(k>h?k-h-360:k-h+360)
 const H=C*D===0?h+k:abs(k-h)<=180?(k+h)/2:(h+k+(h+k<360?360:-360))/2
 const T=1-.17*cos(H-30)+.24*cos(2*H)+.32*cos(3*H+6)-.20*cos(4*H-63)
 const X=(m-l)/(1+.015*(L-50)**2/sqrt(20+(L-50)**2)),Y=(D-C)/(1+.045*M),Z=2*sqrt(C*D)*sin(dh/2)/(1+.015*M*T)
 return sqrt(X*X+Y*Y+Z*Z-2*root(M)*sin(60*exp(-(((H-275)/25)**2)))*Y*Z)
}
const update=()=>$('score').textContent='ΔE₀₀ = '+de(lab($('a').value),lab($('b').value)).toFixed(2)
$('a').oninput=$('b').oninput=update
$('match').onclick=()=>{$('b').value=$('a').value;update()}
$('reset').onclick=()=>{$('a').value='#ab5749';$('b').value='#c16756';update()}
update()
