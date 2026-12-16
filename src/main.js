import * as THREE from 'three';

const mount = document.querySelector('#game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050a12);
scene.fog = new THREE.FogExp2(0x07101b, 0.009);
const camera = new THREE.PerspectiveCamera(68, innerWidth / innerHeight, 0.1, 500);
const renderer = new THREE.WebGLRenderer({ antialias:true, powerPreference:'high-performance' });
renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.15;
renderer.outputColorSpace = THREE.SRGBColorSpace;
mount.appendChild(renderer.domElement);

const hemi = new THREE.HemisphereLight(0x7896bd, 0x11141a, 1.15); scene.add(hemi);
const moon = new THREE.DirectionalLight(0x8caed8, 1.35); moon.position.set(-45,70,35); moon.castShadow=true; moon.shadow.mapSize.set(2048,2048); moon.shadow.camera.left=-70; moon.shadow.camera.right=70; moon.shadow.camera.top=70; moon.shadow.camera.bottom=-70; scene.add(moon);
const ambient = new THREE.AmbientLight(0x26384d, .5); scene.add(ambient);

const mat = (color, roughness=.8, metalness=0) => new THREE.MeshStandardMaterial({color,roughness,metalness});
const asphalt = new THREE.MeshStandardMaterial({color:0x111820,roughness:.28,metalness:.38});
const concrete = mat(0x343b43,.92);
const glassMats = [0x142638,0x182c3e,0x1c3040,0x101d2a].map(c=>new THREE.MeshStandardMaterial({color:c,roughness:.22,metalness:.55}));
const windowMats = [0xffc978,0x8bd7ed,0x42627c,0x263d54].map(c=>new THREE.MeshBasicMaterial({color:c}));
const cyanGlow = new THREE.MeshBasicMaterial({color:0x55e7f4});
const warmGlow = new THREE.MeshBasicMaterial({color:0xffbd76});
const road = new THREE.Mesh(new THREE.PlaneGeometry(34,420),asphalt); road.rotation.x=-Math.PI/2; road.position.set(0,-.04,-145); road.receiveShadow=true; scene.add(road);
const pavementMat=mat(0x242c35,.88);
for (const x of [-12.8,12.8]) { const p=new THREE.Mesh(new THREE.BoxGeometry(8,.28,420),pavementMat);p.position.set(x,.02,-145);p.receiveShadow=true;scene.add(p); }
const lineMat=new THREE.MeshBasicMaterial({color:0xc1cbd1});
for(let z=65;z>-350;z-=12){const dash=new THREE.Mesh(new THREE.BoxGeometry(.16,.012,5),lineMat);dash.position.set(0,.025,z);scene.add(dash);}
for(const x of [-8.7,8.7]) { const edge=new THREE.Mesh(new THREE.BoxGeometry(.09,.018,420),new THREE.MeshBasicMaterial({color:0x64717d}));edge.position.set(x,.03,-145);scene.add(edge); }

const city = new THREE.Group(); scene.add(city);
function building(x,z,w,d,h,seed){
  const group=new THREE.Group(); group.position.set(x,0,z);
  const baseMat=glassMats[seed%glassMats.length];
  const body=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),baseMat);body.position.y=h/2;body.castShadow=true;body.receiveShadow=true;group.add(body);
  const roof=new THREE.Mesh(new THREE.BoxGeometry(w+.18,.24,d+.18),mat(0x293541,.65,.5));roof.position.y=h+.12;group.add(roof);
  const floors=Math.floor(h/3.1), cols=Math.max(2,Math.floor(w/2.0));
  const winGeo=new THREE.PlaneGeometry(.82,1.35);
  for(let f=0;f<floors;f++) for(let c=0;c<cols;c++){
    if(((f*13+c*7+seed*3)%11)<3) continue;
    const m=windowMats[(f*7+c*3+seed)%windowMats.length];
    const win=new THREE.Mesh(winGeo,m);
    win.position.set(-w/2+(c+.5)*(w/cols),1.7+f*3.1,d/2+.012);group.add(win);
    const win2=new THREE.Mesh(winGeo,m);win2.position.set(-w/2+(c+.5)*(w/cols),1.7+f*3.1,-d/2-.012);win2.rotation.y=Math.PI;group.add(win2);
  }
  if(seed%3===0){for(let xx=-w/2;xx<=w/2;xx+=w/4){const fin=new THREE.Mesh(new THREE.BoxGeometry(.09,h,.12),mat(0x52616c,.45,.65));fin.position.set(xx,h/2,d/2+.08);group.add(fin);}}
  city.add(group);
}
let seed=1;
for(let z=48;z>-360;z-=30){
  const height1=22+(seed*17%55),height2=28+(seed*29%65);
  building(-22,z,14,18,height1,seed++);
  building(22,z-8,15,20,height2,seed++);
  if(seed%3===0) building(-42,z-14,17,18,35+(seed*11%48),seed++);
  if(seed%4===0) building(42,z-16,18,18,30+(seed*9%50),seed++);
}
for(let i=0;i<55;i++){const x=(Math.random()-.5)*190,z=-100-Math.random()*300,w=7+Math.random()*13,h=25+Math.random()*90;const b=new THREE.Mesh(new THREE.BoxGeometry(w,h,9),mat(0x0c1723,.9));b.position.set(x,h/2,z);scene.add(b);}

const lampGroup=new THREE.Group();scene.add(lampGroup);
for(let z=55;z>-350;z-=24) for(const side of [-1,1]){
 const x=side*9.8;
 const pole=new THREE.Mesh(new THREE.CylinderGeometry(.07,.11,6.3,8),mat(0x303a43,.5,.8));pole.position.set(x,3.15,z);pole.castShadow=true;lampGroup.add(pole);
 const arm=new THREE.Mesh(new THREE.BoxGeometry(1.5,.09,.1),mat(0x303a43,.5,.8));arm.position.set(x-side*.65,6.15,z);lampGroup.add(arm);
 const bulb=new THREE.Mesh(new THREE.BoxGeometry(.8,.09,.32),warmGlow);bulb.position.set(x-side*1.2,6.08,z);lampGroup.add(bulb);
 const light=new THREE.PointLight(0xffbd7a,26,19,2);light.position.set(x-side*1.1,5.8,z);lampGroup.add(light);
}

function box(parent,w,h,d,material,x,y,z){const m=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),material);m.position.set(x,y,z);m.castShadow=true;m.receiveShadow=true;parent.add(m);return m;}
for(const z of [-12,-72,-132,-192,-252]){
 for(const side of [-1,1]){
  const x=side*10.2;
  const shop=new THREE.Group();shop.position.set(x,0,z);scene.add(shop);
  box(shop,5.2,3.5,5.5,mat(0x101c27,.4,.5),0,1.75,0);
  box(shop,5.25,.35,.18,side===1?cyanGlow:warmGlow,0,3.3,2.82);
  box(shop,4.4,1.65,.12,new THREE.MeshStandardMaterial({color:0x0a1923,roughness:.12,metalness:.35,emissive:0x092332,emissiveIntensity:.65}),0,1.55,2.8);
  for(let n=-1;n<=1;n++){box(shop,.06,1.5,.08,mat(0x73818b,.4,.4),n*1.35,1.55,2.9);}
 }
}
const carColors=[0x172b3c,0x343d49,0x6a777f,0x241e22];
function makeCar(x,z,color,moving=false){
 const g=new THREE.Group();g.position.set(x,.35,z);
 const bodyMat=new THREE.MeshStandardMaterial({color,roughness:.28,metalness:.72});
 box(g,2.1,.72,4.3,bodyMat,0,.4,0);box(g,1.65,.72,2.2,new THREE.MeshStandardMaterial({color:0x142535,roughness:.12,metalness:.4}),0,.98,-.12);
 const wheelMat=mat(0x080b0e,.95);
 for(const wx of [-1.04,1.04])for(const wz of [-1.35,1.35]){const wh=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.18,16),wheelMat);wh.rotation.z=Math.PI/2;wh.position.set(wx,.18,wz);g.add(wh);}
 for(const hx of [-.72,.72]){const head=new THREE.Mesh(new THREE.BoxGeometry(.36,.14,.08),new THREE.MeshBasicMaterial({color:0xfff1c9}));head.position.set(hx,.48,2.17);g.add(head);const tail=new THREE.Mesh(new THREE.BoxGeometry(.36,.14,.08),new THREE.MeshBasicMaterial({color:0xff302a}));tail.position.set(hx,.48,-2.17);g.add(tail);}
 g.userData.moving=moving;g.userData.speed= moving? (z%2?8:11):0;scene.add(g);return g;
}
const cars=[];
for(let i=0;i<12;i++){const side=i%2?1:-1;const lane=side*5.7;const z=30-i*29;cars.push(makeCar(lane,z,carColors[i%4],i%3===0));}

const rainCount=1800, rainPositions=new Float32Array(rainCount*3);
for(let i=0;i<rainCount;i++){rainPositions[i*3]=(Math.random()-.5)*70;rainPositions[i*3+1]=Math.random()*28;rainPositions[i*3+2]=Math.random()*260-190;}
const rainGeo=new THREE.BufferGeometry();rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPositions,3));
const rain=new THREE.Points(rainGeo,new THREE.PointsMaterial({color:0x9bb8d2,size:.075,transparent:true,opacity:.45}));scene.add(rain);

const player=new THREE.Group();scene.add(player);
const rig=new THREE.Group();player.add(rig);
const skin=mat(0x9b6d55,.75), shirt=new THREE.MeshStandardMaterial({color:0x182b3a,roughness:.72}), pants=mat(0x111923,.85), shoe=mat(0x11151b,.65), hair=mat(0x15171a,.9);
function limb(parent,a,b,r1,r2,material){const dir=new THREE.Vector3().subVectors(b,a);const mesh=new THREE.Mesh(new THREE.CylinderGeometry(r2,r1,dir.length(),10),material);mesh.position.copy(a).add(b).multiplyScalar(.5);mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0,1,0),dir.normalize());mesh.castShadow=true;parent.add(mesh);return mesh;}
const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.31,.62,5,10),shirt);torso.position.y=1.15;torso.castShadow=true;rig.add(torso);
const pelvis=new THREE.Mesh(new THREE.BoxGeometry(.48,.28,.3),pants);pelvis.position.y=.67;rig.add(pelvis);
const head=new THREE.Mesh(new THREE.SphereGeometry(.22,16,12),skin);head.position.set(0,1.82,0);head.castShadow=true;rig.add(head);
const hairCap=new THREE.Mesh(new THREE.SphereGeometry(.225,16,8,0,Math.PI*2,0,Math.PI*.55),hair);hairCap.position.set(0,1.89,-.015);rig.add(hairCap);
const neck=new THREE.Mesh(new THREE.CylinderGeometry(.09,.1,.16,10),skin);neck.position.y=1.58;rig.add(neck);
const limbs=[];
function makeSegmentPair(kind, topY, bottomY, radius, material){
 for(const side of [-1,1]){
  const pivot=new THREE.Group();pivot.position.set(side*(kind==='leg'?.16:.36),topY,0);rig.add(pivot);
  const length=topY-bottomY;
  const upper=limb(pivot,new THREE.Vector3(0,0,0),new THREE.Vector3(0,-length,0),radius,radius*.84,material);
  let lower=null,foot=null;
  if(kind==='leg'){const knee=new THREE.Group();knee.position.y=-length; pivot.add(knee);lower=limb(knee,new THREE.Vector3(0,0,0),new THREE.Vector3(0,-.42,0),radius*.78,radius*.62,material);foot=new THREE.Mesh(new THREE.BoxGeometry(.2,.12,.38),shoe);foot.position.set(0,-.46,.11);knee.add(foot);limbs.push({pivot,knee,kind,side});}
  else {const elbow=new THREE.Group();elbow.position.y=-length;pivot.add(elbow);lower=limb(elbow,new THREE.Vector3(0,0,0),new THREE.Vector3(0,-.36,0),radius*.72,radius*.5,skin);const hand=new THREE.Mesh(new THREE.SphereGeometry(.09,10,8),skin);hand.position.y=-.39;elbow.add(hand);limbs.push({pivot,knee:elbow,kind,side});}
 }
}
makeSegmentPair('leg',.62,.16,.13,pants);makeSegmentPair('arm',1.43,.92,.105,shirt);
player.position.set(0,0,18);

const keys={};let started=false, yaw=0, pitch=.12, velocityY=0, onGround=true, distance=0, lastTime=performance.now(), interactTarget=null;
let cameraDrag=false,lastX=0,lastY=0;
const notice=document.querySelector('#notice'), prompt=document.querySelector('#prompt');
function toast(msg){notice.textContent=msg;notice.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>notice.classList.remove('show'),2800);}
function setKey(k,v){keys[k.toLowerCase()]=v;}
addEventListener('keydown',e=>{if([' ','arrowup','arrowdown','arrowleft','arrowright'].includes(e.key.toLowerCase()))e.preventDefault();setKey(e.key,true);if(e.key.toLowerCase()==='e'&&interactTarget){toast(interactTarget.message);}});
addEventListener('keyup',e=>setKey(e.key,false));
renderer.domElement.addEventListener('pointerdown',e=>{if(!started)return;cameraDrag=true;lastX=e.clientX;lastY=e.clientY;});
addEventListener('pointerup',()=>cameraDrag=false);
addEventListener('pointermove',e=>{if(!cameraDrag)return;yaw-= (e.clientX-lastX)*.004;pitch=THREE.MathUtils.clamp(pitch+(e.clientY-lastY)*.002,-.15,.58);lastX=e.clientX;lastY=e.clientY;});
document.querySelectorAll('#mobile button').forEach(b=>{const k=b.dataset.key;b.addEventListener('pointerdown',e=>{e.preventDefault();setKey(k,true)});['pointerup','pointerleave','pointercancel'].forEach(ev=>b.addEventListener(ev,()=>setKey(k,false)));});
document.querySelector('#enter').addEventListener('click',()=>{started=true;document.querySelector('#intro').classList.add('hidden');toast('You are in the city. Explore the streets.');});
const points=[
 {x:-10,z:-12,name:'NEON COFFEE',message:'NEON COFFEE — A late-night coffee stop. More of the city is coming soon.'},
 {x:10,z:-72,name:'NORTHSIDE RECORDS',message:'NORTHSIDE RECORDS — A record shop tucked beneath the towers.'},
 {x:-10,z:-132,name:'THE UNDERPASS',message:'THE UNDERPASS — The route continues beyond this district.'},
 {x:10,z:-192,name:'ROOFTOP ACCESS',message:'ROOFTOP ACCESS — This location will unlock a new area in a later build.'}
];
const markerMat=new THREE.MeshBasicMaterial({color:0x62e6f1});
const markers=[];
for(const p of points){const m=new THREE.Mesh(new THREE.TorusGeometry(.7,.035,8,32),markerMat);m.position.set(p.x,.12,p.z);m.rotation.x=Math.PI/2;scene.add(m);const beam=new THREE.Mesh(new THREE.CylinderGeometry(.015,.015,2.5,6),new THREE.MeshBasicMaterial({color:0x4edce8,transparent:true,opacity:.4}));beam.position.set(p.x,1.35,p.z);scene.add(beam);markers.push(m);}

const clockEl=document.querySelector('#clock');
function updateClock(){const d=new Date();clockEl.textContent=d.toLocaleTimeString('en-AU',{hour:'2-digit',minute:'2-digit',second:'2-digit',hour12:false});}
function animate(now){
 requestAnimationFrame(animate);const dt=Math.min((now-lastTime)/1000,.04);lastTime=now;
 const elapsed=now*.001;
 if(started){
  const forward=(keys.w||keys.arrowup?1:0)-(keys.s||keys.arrowdown?1:0);
  const sideways=(keys.d||keys.arrowright?1:0)-(keys.a||keys.arrowleft?1:0);
  const sprint=keys.shift, speed=sprint?12.5:6.2;
  const dir=new THREE.Vector3(-Math.sin(yaw),0,-Math.cos(yaw));
  const right=new THREE.Vector3(Math.cos(yaw),0,-Math.sin(yaw));
  const move=dir.multiplyScalar(forward).add(right.multiplyScalar(sideways));
  if(move.lengthSq()>0)move.normalize();
  const old=player.position.clone();
  player.position.addScaledVector(move,speed*dt);
  player.position.x=THREE.MathUtils.clamp(player.position.x,-7.3,7.3);
  player.position.z=THREE.MathUtils.clamp(player.position.z,-345,62);
  if(Math.abs(player.position.x)>7.1)player.position.x=old.x;
  if(keys[' ']&&onGround){velocityY=7.4;onGround=false;}
  velocityY-=19*dt;player.position.y+=velocityY*dt;
  if(player.position.y<0){player.position.y=0;velocityY=0;onGround=true;}
  const moving=move.lengthSq()>.001;
  if(moving){const targetYaw=Math.atan2(-move.x,-move.z);let diff=THREE.MathUtils.euclideanModulo(targetYaw-player.rotation.y+Math.PI,Math.PI*2)-Math.PI;player.rotation.y+=diff*Math.min(1,dt*12);distance+=speed*dt*.85;}
  const cycle=elapsed*(sprint?12:8);
  const amp=moving?1:0;
  limbs.forEach(l=>{const phase=cycle+(l.side===1?Math.PI:0);if(l.kind==='leg'){l.pivot.rotation.x=Math.sin(phase)*.62*amp;l.knee.rotation.x=Math.max(0,Math.cos(phase))*.85*amp;}else{l.pivot.rotation.x=-Math.sin(phase)*.48*amp-.12;l.knee.rotation.x=-.18+Math.max(0,Math.sin(phase))*.35*amp;}});
  torso.position.y=1.15+(moving?Math.abs(Math.sin(cycle*2))*.035:0);rig.rotation.z=moving?Math.sin(cycle)*.035:0;
  document.querySelector('#distance').textContent=String(Math.floor(distance)).padStart(3,'0');
  document.querySelector('#pace').innerHTML=(moving?speed/3.6*3.6:0).toFixed(1)+' <small style="font:500 10px DM Sans;color:#91a0ac">M/S</small>';
  const target=new THREE.Vector3(player.position.x,1.3+player.position.y,player.position.z);
  const back=new THREE.Vector3(Math.sin(yaw)*7,3.0+pitch*5,Math.cos(yaw)*7);
  const desired=target.clone().add(back);
  camera.position.lerp(desired,1-Math.pow(.001,dt));
  camera.lookAt(target.x,target.y+.15,target.z);
  interactTarget=null;let nearest=999;
  for(const p of points){const d=Math.hypot(player.position.x-p.x,player.position.z-p.z);if(d<3.5&&d<nearest){nearest=d;interactTarget=p;}}
  prompt.style.opacity=interactTarget?'1':'0';
  if(interactTarget)document.querySelector('#prompt-text').textContent=interactTarget.name+'  ·  INTERACT';
  else document.querySelector('#prompt-text').textContent='Explore';
 } else {
  camera.position.set(Math.sin(elapsed*.08)*13,7,25+Math.cos(elapsed*.08)*2);
  camera.lookAt(0,3,-20);
 }
 cars.forEach(c=>{if(c.userData.moving){c.position.z+=c.userData.speed*dt;if(c.position.z>70)c.position.z=-330;}});
 const pos=rainGeo.attributes.position;
 for(let i=0;i<rainCount;i++){pos.array[i*3+1]-=24*dt;if(pos.array[i*3+1]<0){pos.array[i*3+1]=28;pos.array[i*3]=player.position.x+(Math.random()-.5)*55;pos.array[i*3+2]=player.position.z+(Math.random()-.5)*120;}}
 pos.needsUpdate=true;
 markers.forEach((m,i)=>{m.rotation.z=elapsed*.7;m.position.y=.12+Math.sin(elapsed*2+i)*.08;});
 updateClock();renderer.render(scene,camera);
}
requestAnimationFrame(animate);

addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);renderer.setPixelRatio(Math.min(devicePixelRatio,1.8));});
