const cu=document.querySelector('.cursor'),cf=document.querySelector('.cursor-follower');
document.addEventListener('mousemove',e=>{cu.style.left=e.clientX+'px';cu.style.top=e.clientY+'px';setTimeout(()=>{cf.style.left=e.clientX+'px';cf.style.top=e.clientY+'px'},100)});
document.querySelectorAll('a,button,.fc,.ec,.rc,.ac,.pnc').forEach(el=>{el.addEventListener('mouseenter',()=>cu.classList.add('hover'));el.addEventListener('mouseleave',()=>cu.classList.remove('hover'))});

const nv=document.getElementById('nv');
window.addEventListener('scroll',()=>{if(window.scrollY>100){nv.classList.add('s')}else{nv.classList.remove('s')}});

const c=document.getElementById('hc'),sc=new THREE.Scene(),ca=new THREE.PerspectiveCamera(75,window.innerWidth/window.innerHeight,0.1,1000),re=new THREE.WebGLRenderer({canvas:c,alpha:true,antialias:true});
re.setSize(window.innerWidth,window.innerHeight);re.setPixelRatio(Math.min(window.devicePixelRatio,2));
const pc=200,pa=new Float32Array(pc*3),vl=[];
for(let i=0;i<pc;i++){pa[i*3]=(Math.random()-.5)*20;pa[i*3+1]=(Math.random()-.5)*20;pa[i*3+2]=(Math.random()-.5)*10;vl.push({x:(Math.random()-.5)*.005,y:(Math.random()-.5)*.005,z:(Math.random()-.5)*.002})}
const ge=new THREE.BufferGeometry();ge.setAttribute('position',new THREE.BufferAttribute(pa,3));
const ma=new THREE.PointsMaterial({color:0xc9a84c,size:.05,transparent:true,opacity:.6,blending:THREE.AdditiveBlending});
const pt=new THREE.Points(ge,ma);sc.add(pt);ca.position.z=5;
let mx=0,my=0;document.addEventListener('mousemove',e=>{mx=(e.clientX/window.innerWidth-.5)*2;my=(e.clientY/window.innerHeight-.5)*2});
function ap(){requestAnimationFrame(ap);const a=pt.geometry.attributes.position.array;for(let i=0;i<pc;i++){a[i*3]+=vl[i].x;a[i*3+1]+=vl[i].y;a[i*3+2]+=vl[i].z;if(Math.abs(a[i*3])>10)vl[i].x*=-1;if(Math.abs(a[i*3+1])>10)vl[i].y*=-1;if(Math.abs(a[i*3+2])>5)vl[i].z*=-1}pt.geometry.attributes.position.needsUpdate=true;ca.position.x+=(mx*.5-ca.position.x)*.02;ca.position.y+=(-my*.5-ca.position.y)*.02;ca.lookAt(sc.position);re.render(sc,ca)}
ap();
window.addEventListener('resize',()=>{ca.aspect=window.innerWidth/window.innerHeight;ca.updateProjectionMatrix();re.setSize(window.innerWidth,window.innerHeight)});

gsap.registerPlugin(ScrollTrigger);
const ht=gsap.timeline({delay:.5});
ht.to('.hb',{opacity:1,y:0,duration:.8,ease:'power3.out'})
.to('.hth',{opacity:1,y:0,duration:1,ease:'power3.out'},'-=.4')
.to('.hte',{opacity:1,y:0,duration:1,ease:'power3.out'},'-=.6')
.to('.hs',{opacity:1,y:0,duration:.8,ease:'power3.out'},'-=.5')
.to('.hcg',{opacity:1,y:0,duration:.8,ease:'power3.out'},'-=.4')
.to('.hst',{opacity:1,duration:1,ease:'power3.out'},'-=.3')
.to('.si',{opacity:1,duration:.8},'-=.5');

gsap.utils.toArray('.rv').forEach(el=>{gsap.to(el,{scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none none'},opacity:1,y:0,duration:1,ease:'power3.out'})});
gsap.utils.toArray('.rl').forEach(el=>{gsap.to(el,{scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none none'},opacity:1,x:0,duration:1,ease:'power3.out'})});
gsap.utils.toArray('.rr').forEach(el=>{gsap.to(el,{scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none none'},opacity:1,x:0,duration:1,ease:'power3.out'})});
gsap.utils.toArray('.rs').forEach(el=>{gsap.to(el,{scrollTrigger:{trigger:el,start:'top 85%',toggleActions:'play none none none'},opacity:1,scale:1,duration:1,ease:'power3.out'})});

gsap.utils.toArray('.fc').forEach((card,i)=>{gsap.to(card,{scrollTrigger:{trigger:card,start:'top 90%',toggleActions:'play none none none'},opacity:1,y:0,duration:.8,delay:i*.1,ease:'power3.out'})});

gsap.utils.toArray('.in[data-count]').forEach(el=>{const t=parseInt(el.dataset.count);ScrollTrigger.create({trigger:el,start:'top 85%',onEnter:()=>{gsap.to(el,{innerText:t,duration:2,snap:{innerText:1},ease:'power2.out'})},once:true})});

gsap.utils.toArray('.sn[data-count]').forEach(el=>{const t=parseInt(el.dataset.count);gsap.to(el,{innerText:t,duration:2,delay:1.5,snap:{innerText:1},ease:'power2.out'})});

gsap.to('.hc',{scrollTrigger:{trigger:'.h',start:'top top',end:'bottom top',scrub:true},y:100,opacity:.3});

document.querySelectorAll('.nlk a').forEach(link=>{link.addEventListener('click',e=>{e.preventDefault();const t=document.querySelector(link.getAttribute('href'));if(t){gsap.to(window,{duration:1.5,scrollTo:{y:t,offsetY:80},ease:'power3.inOut'})}})});
