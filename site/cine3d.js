import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js';
const canvas=document.querySelector('#cine3d');
if(canvas){
 const scene=new THREE.Scene();scene.background=new THREE.Color('#0b1214');scene.fog=new THREE.Fog('#0b1214',24,52);
 const camera=new THREE.PerspectiveCamera(38,1,.1,100);
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.shadowMap.enabled=true;renderer.outputColorSpace=THREE.SRGBColorSpace;
 scene.add(new THREE.HemisphereLight(0xb8d7e4,0x1b211d,2));
 const key=new THREE.DirectionalLight(0xffd99a,3);key.position.set(-7,14,9);key.castShadow=true;scene.add(key);
 const fill=new THREE.PointLight(0x82c6a6,30,28);fill.position.set(0,5,5);scene.add(fill);
 const mat=(c,r=.72,m=0)=>new THREE.MeshStandardMaterial({color:c,roughness:r,metalness:m});
 const stone=mat('#b5a17d'),dark=mat('#293936'),trim=mat('#d4bd8d'),glass=mat('#4e997f',.28,.15),glass2=mat('#8bc59a',.3,.12),gold=mat('#e5b65e',.3,.55),black=mat('#111817');
 const building=new THREE.Group();scene.add(building);
 function box(w,h,d,m,x,y,z,g=building){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;g.add(o);return o}
 box(10,.8,7,stone,0,.4,0);box(9.6,.25,6.7,trim,0,.95,0);
 const tower=new THREE.Mesh(new THREE.CylinderGeometry(4.1,4.45,8.2,64,1,false,-Math.PI*.72,Math.PI*1.44),stone);tower.position.set(0,5.1,-.15);tower.castShadow=true;tower.receiveShadow=true;building.add(tower);
 const lower=new THREE.Mesh(new THREE.CylinderGeometry(4.38,4.55,1.05,64,1,false,-Math.PI*.72,Math.PI*1.44),dark);lower.position.set(0,1.55,-.15);building.add(lower);
 for(let i=0;i<11;i++){const a=-Math.PI*.69+i*(Math.PI*1.38/10),r=4.18,x=Math.sin(a)*r,z=Math.cos(a)*r-.15;const bay=new THREE.Group();bay.position.set(x,5.05,z);bay.rotation.y=a;building.add(bay);box(.55,5.65,.13,trim,0,0,0,bay);box(.39,5.35,.16,glass,0,0,.08,bay);for(let y=-2.35;y<=2.4;y+=.95){box(.42,.09,.19,gold,0,y,.18,bay);box(.09,.8,.19,glass2,0,y+.42,.18,bay)}box(.11,5.3,.2,gold,-.18,0,.2,bay);box(.11,5.3,.2,gold,.18,0,.2,bay)}
 const crown=new THREE.Mesh(new THREE.CylinderGeometry(3.15,3.85,1.25,64,1,false,-Math.PI*.72,Math.PI*1.44),trim);crown.position.set(0,9.85,-.15);building.add(crown);
 const roof=new THREE.Mesh(new THREE.CylinderGeometry(2.25,3.2,1.3,64,1,false,-Math.PI*.72,Math.PI*1.44),dark);roof.position.set(0,11.05,-.15);building.add(roof);
 for(let i=0;i<17;i++){const a=-Math.PI*.69+i*(Math.PI*1.38/16),r=4.22;const rib=box(.07,7.9,.08,gold,Math.sin(a)*r,5.15,Math.cos(a)*r-.15);rib.rotation.y=a}
 box(7.8,.55,2.5,trim,0,1.25,3.8);box(7.4,1.75,2.25,dark,0,2.35,3.65);
 for(let i=0;i<6;i++){const x=-2.8+i*1.12;box(.88,1.45,.12,glass2,x,2.35,4.82);box(.06,1.5,.16,gold,x-.45,2.35,4.9)}
 box(8.8,.18,2.8,gold,0,3.35,3.7);box(4.8,.55,.12,black,0,3.95,4.92);
 const signCanvas=document.createElement('canvas');signCanvas.width=1024;signCanvas.height=128;const sc=signCanvas.getContext('2d');sc.fillStyle='#171b18';sc.fillRect(0,0,1024,128);sc.fillStyle='#ff654c';sc.font='bold 64px Georgia';sc.textAlign='center';sc.fillText('CINE THEATRO BRASIL',512,84);const tex=new THREE.CanvasTexture(signCanvas);tex.colorSpace=THREE.SRGBColorSpace;const face=new THREE.Mesh(new THREE.PlaneGeometry(4.7,.5),new THREE.MeshBasicMaterial({map:tex}));face.position.set(0,3.95,4.99);building.add(face);
 const ground=new THREE.Mesh(new THREE.PlaneGeometry(80,80),mat('#151d1c'));ground.rotation.x=-Math.PI/2;ground.position.y=-.05;ground.receiveShadow=true;scene.add(ground);
 box(16,.18,12,mat('#343a35'),0,.02,0,scene);
 for(const x of [-8,8]){box(.12,4,.12,black,x,2,5,scene);const lamp=new THREE.PointLight(0xffca79,18,9);lamp.position.set(x,4.1,5);scene.add(lamp)}

 // Praça Sete 3D: rua molhada, fachadas comerciais, obelisco e iluminação urbana.
 const spectatorWorld=new THREE.Group();scene.add(spectatorWorld);
 const streetMat=mat('#171b1e',.22,.18),sidewalkMat=mat('#66645d',.88),concrete=mat('#77736b'),facadeA=mat('#5b5148'),facadeB=mat('#777064'),windowMat=new THREE.MeshStandardMaterial({color:'#c1a77a',emissive:'#d59b4e',emissiveIntensity:.55,roughness:.35}),shopRed=new THREE.MeshStandardMaterial({color:'#9d2925',roughness:.55}),whiteLine=mat('#c9c3b0',.5);
 function streetBox(w,h,d,m,x,y,z){return box(w,h,d,m,x,y,z,spectatorWorld)}
 const road=new THREE.Mesh(new THREE.PlaneGeometry(54,38),streetMat);road.rotation.x=-Math.PI/2;road.position.set(0,.03,0);road.receiveShadow=true;spectatorWorld.add(road);
 // Textura procedural de asfalto: granulação, remendos e marcas de pneus para quebrar o aspecto geométrico liso.
 const asphaltCanvas=document.createElement('canvas');asphaltCanvas.width=512;asphaltCanvas.height=512;
 const ac=asphaltCanvas.getContext('2d');ac.fillStyle='#343a3c';ac.fillRect(0,0,512,512);
 for(let i=0;i<14500;i++){const v=35+Math.random()*55;ac.fillStyle='rgba('+Math.floor(v)+','+Math.floor(v+2)+','+Math.floor(v+4)+','+(Math.random()*.24)+')';const size=Math.random()*2.8+.3;ac.fillRect(Math.random()*512,Math.random()*512,size,size)}
 for(let i=0;i<16;i++){ac.strokeStyle='rgba(8,12,14,.18)';ac.lineWidth=Math.random()*5+1;ac.beginPath();const y=Math.random()*512;ac.moveTo(0,y);ac.bezierCurveTo(150,y-12,330,y+15,512,y+Math.random()*22-11);ac.stroke()}
 const asphaltTexture=new THREE.CanvasTexture(asphaltCanvas);asphaltTexture.wrapS=asphaltTexture.wrapT=THREE.RepeatWrapping;asphaltTexture.repeat.set(3,2);asphaltTexture.colorSpace=THREE.SRGBColorSpace;streetMat.map=asphaltTexture;streetMat.bumpMap=asphaltTexture;streetMat.bumpScale=.11;streetMat.needsUpdate=true;
 const wetSheen=new THREE.Mesh(new THREE.PlaneGeometry(54,38),new THREE.MeshBasicMaterial({color:0x35444a,transparent:true,opacity:.12,depthWrite:false}));wetSheen.rotation.x=-Math.PI/2;wetSheen.position.set(0,.045,0);spectatorWorld.add(wetSheen);
 // Poças rasas refletem a luz dos postes sobre o asfalto.
 const puddleMat=new THREE.MeshPhysicalMaterial({color:0x60747a,metalness:.48,roughness:.12,transparent:true,opacity:.34,clearcoat:1,clearcoatRoughness:.08,depthWrite:false});
 for(let i=0;i<34;i++){const w=1+Math.random()*3.2,d=.25+Math.random()*.85;const puddle=new THREE.Mesh(new THREE.CircleGeometry(1,20),puddleMat);puddle.rotation.x=-Math.PI/2;puddle.scale.set(w,d,1);puddle.position.set((Math.random()-.5)*49,.058+i*.0001,(Math.random()-.5)*17);spectatorWorld.add(puddle)}
 for(const z of [-10,10]){const sidewalk=new THREE.Mesh(new THREE.BoxGeometry(54,.35,5),sidewalkMat);sidewalk.position.set(0,.18,z);sidewalk.receiveShadow=true;spectatorWorld.add(sidewalk);for(let x=-25;x<26;x+=2.5){const seam=new THREE.Mesh(new THREE.BoxGeometry(.035,.012,4.8),mat('#494943'));seam.position.set(x,.37,z);spectatorWorld.add(seam)}}
 for(const x of [-21,-14,-7,0,7,14,21]){const stripe=new THREE.Mesh(new THREE.BoxGeometry(1.05,.035,.18),whiteLine);stripe.position.set(x,.07,6.7);spectatorWorld.add(stripe)}
 // Fachadas altas do centro, com janelas acesas e comércio no térreo.
 for(let side of [-1,1]){for(let i=0;i<6;i++){const x=-23+i*9.2,w=8.4,h=14+(i%3)*3,z=side*14.1;const facade=new THREE.Mesh(new THREE.BoxGeometry(w,h,7),i%2?facadeA:facadeB);facade.position.set(x,h/2,z);facade.castShadow=true;facade.receiveShadow=true;spectatorWorld.add(facade);
 for(let floor=0;floor<Math.floor(h/2.5);floor++){for(let col=0;col<3;col++){const win=new THREE.Mesh(new THREE.PlaneGeometry(1.35,1.55),windowMat);win.position.set(x-2.55+col*2.55,2+floor*2.45,z-side*3.53);if(side===1)win.rotation.y=Math.PI;spectatorWorld.add(win)}}
 const storefront=new THREE.Mesh(new THREE.BoxGeometry(w-.35,2.8,.18),mat('#242827'));storefront.position.set(x,1.55,z-side*3.57);spectatorWorld.add(storefront);for(let col=0;col<3;col++){const pane=new THREE.Mesh(new THREE.PlaneGeometry(2.3,2.2),mat('#52605d',.24,.12));pane.position.set(x-2.65+col*2.65,1.5,z-side*3.46);if(side===1)pane.rotation.y=Math.PI;spectatorWorld.add(pane)}}
 }
 // Detalhes de fachadas: pilares, marquises, peitoris, sacadas e condensadoras de ar.
 const facadeTrim=mat('#aaa18e',.78),metalRail=mat('#242b2b',.42,.72),awning=mat('#6b342d',.72),acMetal=mat('#92958f',.62,.48);
 for(let side of [-1,1]){for(let i=0;i<6;i++){const x=-23+i*9.2,w=8.4,h=14+(i%3)*3,z=side*14.1;
  for(let y=3.1;y<h;y+=2.5){const band=new THREE.Mesh(new THREE.BoxGeometry(w+.12,.13,.16),facadeTrim);band.position.set(x,y,z-side*3.56);spectatorWorld.add(band)}
  for(let col=0;col<4;col++){const px=x-3.1+col*2.05;const pilaster=new THREE.Mesh(new THREE.BoxGeometry(.14,h-1,.2),facadeTrim);pilaster.position.set(px,h/2,z-side*3.58);spectatorWorld.add(pilaster)}
  for(let floor=1;floor<Math.floor(h/3);floor++){for(let col=0;col<2;col++){const px=x-1.7+col*3.4;const balcony=new THREE.Mesh(new THREE.BoxGeometry(2.35,.08,.68),metalRail);balcony.position.set(px,floor*2.5+1.05,z-side*3.83);spectatorWorld.add(balcony);for(let k=0;k<7;k++){const rail=new THREE.Mesh(new THREE.CylinderGeometry(.025,.025,.72,6),metalRail);rail.position.set(px-1.1+k*.36,floor*2.5+1.4,z-side*4.12);spectatorWorld.add(rail)}}
  }
  for(let col=0;col<2;col++){const ac=new THREE.Mesh(new THREE.BoxGeometry(.78,.48,.38),acMetal);ac.position.set(x-2.25+col*4.5,3.9,z-side*3.72);spectatorWorld.add(ac);const fan=new THREE.Mesh(new THREE.CircleGeometry(.14,16),metalRail);fan.position.set(x-2.25+col*4.5,3.9,z-side*3.92);if(side===1)fan.rotation.y=Math.PI;spectatorWorld.add(fan)}
  const canopy=new THREE.Mesh(new THREE.BoxGeometry(w+.3,.16,1.05),awning);canopy.position.set(x,3.15,z-side*4.05);spectatorWorld.add(canopy);
 }}
 // Árvores urbanas em canteiros e carros estacionados para dar escala à rua.
 const trunkMat=mat('#4c392b'),leafMat=mat('#263e32',.92),carPaint=[mat('#20272a',.3,.72),mat('#7c2925',.3,.62),mat('#a9aaa3',.28,.55)];
 for(const x of [-23,-8,8,23]){const bed=new THREE.Mesh(new THREE.BoxGeometry(1.6,.22,1.6),concrete);bed.position.set(x,.16,-7.7);spectatorWorld.add(bed);const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.12,.2,2.2,8),trunkMat);trunk.position.set(x,1.25,-7.7);spectatorWorld.add(trunk);const crown=new THREE.Mesh(new THREE.IcosahedronGeometry(1.35,1),leafMat);crown.position.set(x,3,-7.7);crown.scale.set(1,1.2,1);crown.castShadow=true;spectatorWorld.add(crown)}
 function makeStreetCar(x,z,colorIndex){const car=new THREE.Group(),paint=carPaint[colorIndex%carPaint.length];const base=new THREE.Mesh(new THREE.BoxGeometry(3.5,.72,1.55),paint);base.position.y=.68;base.castShadow=true;car.add(base);const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.85,.72,1.35),mat('#303b3e',.24,.35));cabin.position.set(-.12,1.35,0);car.add(cabin);for(const side of [-1,1]){for(const ax of [-1.1,1.1]){const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.34,.34,.2,16),mat('#111315',.85));wheel.rotation.x=Math.PI/2;wheel.position.set(ax,.36,side*.79);car.add(wheel)}const headlight=new THREE.Mesh(new THREE.BoxGeometry(.12,.2,.42),new THREE.MeshBasicMaterial({color:0xffe1a5}));headlight.position.set(1.77,.76,side*.48);car.add(headlight)}car.position.set(x,0,z);spectatorWorld.add(car)}
 makeStreetCar(-15,7.6,0);makeStreetCar(-4,7.6,1);makeStreetCar(10,7.6,2);
 // Farmácia de esquina, inspirada no comércio real da região central.
 const pharmacy=new THREE.Mesh(new THREE.BoxGeometry(8.1,1.15,.24),shopRed);pharmacy.position.set(14,4.1,-10.35);spectatorWorld.add(pharmacy);
 const pharmacyCanvas=document.createElement('canvas');pharmacyCanvas.width=512;pharmacyCanvas.height=96;const pc=pharmacyCanvas.getContext('2d');pc.fillStyle='#fff';pc.font='bold 54px Arial';pc.textAlign='center';pc.fillText('DROGARIA',256,66);const pharmacyTex=new THREE.CanvasTexture(pharmacyCanvas);pharmacyTex.colorSpace=THREE.SRGBColorSpace;const pharmacySign=new THREE.Mesh(new THREE.PlaneGeometry(7.8,1.05),new THREE.MeshBasicMaterial({map:pharmacyTex,transparent:true}));pharmacySign.position.set(14,4.1,-10.2);spectatorWorld.add(pharmacySign);
 // Semáforos e placas de rua para dar escala urbana à avenida.
 for(const x of [-17,19]){const pole=new THREE.Mesh(new THREE.CylinderGeometry(.07,.09,4.6,8),mat('#202629',.4,.6));pole.position.set(x,2.3,5.9);spectatorWorld.add(pole);const head=new THREE.Mesh(new THREE.BoxGeometry(.48,1.12,.38),mat('#171b1c'));head.position.set(x,4.55,5.9);spectatorWorld.add(head);for(let j=0;j<3;j++){const lamp=new THREE.Mesh(new THREE.CircleGeometry(.13,14),new THREE.MeshBasicMaterial({color:[0xd84b42,0xd5a34d,0x54a66d][j]}));lamp.position.set(x,4.88-j*.33,5.695);spectatorWorld.add(lamp)}}
 const signPost=new THREE.Mesh(new THREE.CylinderGeometry(.045,.055,3.4,8),mat('#353b3d',.45,.6));signPost.position.set(-25,1.7,3.6);spectatorWorld.add(signPost);
 const streetSign=new THREE.Mesh(new THREE.BoxGeometry(2.5,.58,.09),mat('#244b43',.55));streetSign.position.set(-24,3.35,3.6);spectatorWorld.add(streetSign);
 // Obelisco central como referência visual da Praça Sete.
 const obeliskBase=new THREE.Mesh(new THREE.BoxGeometry(1.5,.65,1.5),concrete);obeliskBase.position.set(-20,.34,-3);spectatorWorld.add(obeliskBase);
 const obelisk=new THREE.Mesh(new THREE.CylinderGeometry(.08,.48,8,4),mat('#a69b83'));obelisk.position.set(-20,4.55,-3);obelisk.castShadow=true;spectatorWorld.add(obelisk);
 const lampPosts=[];
 for(const x of [-24,-12,2,17,25]){const pole=new THREE.Mesh(new THREE.CylinderGeometry(.075,.11,5.7,8),mat('#252a2b',.35,.65));pole.position.set(x,2.85,8.4);spectatorWorld.add(pole);const arm=new THREE.Mesh(new THREE.BoxGeometry(1.15,.1,.12),mat('#303536'));arm.position.set(x+.48,5.5,8.4);spectatorWorld.add(arm);const glow=new THREE.PointLight(0xffc47c,42,15,2);glow.position.set(x+.8,5.25,8.4);spectatorWorld.add(glow);lampPosts.push(glow);const bulb=new THREE.Mesh(new THREE.SphereGeometry(.18,12,8),new THREE.MeshBasicMaterial({color:0xffd59b}));bulb.position.copy(glow.position);spectatorWorld.add(bulb)}
 const rainCount=950,rainPositions=new Float32Array(rainCount*3);for(let i=0;i<rainCount;i++){rainPositions[i*3]=(Math.random()-.5)*52;rainPositions[i*3+1]=Math.random()*22;rainPositions[i*3+2]=(Math.random()-.5)*32}const rainGeo=new THREE.BufferGeometry();rainGeo.setAttribute('position',new THREE.BufferAttribute(rainPositions,3));const rain=new THREE.Points(rainGeo,new THREE.PointsMaterial({color:0xa9c5d2,size:.075,transparent:true,opacity:.62}));spectatorWorld.add(rain);
 const blockMat=mat('#39443d'),survivorMat=mat('#477c72',.68),killerMat=mat('#842f31',.55),selectionMat=mat('#e8c778',.35,.25);
 const avatarMap=new Map();let spectatorMode=false,followId='',followTarget=null;
 function mapToWorld(x,y){return {x:(x/960-.5)*38,z:(y/540-.5)*22}}
 function makeAvatar(id,isKiller=false){
 const g=new THREE.Group(),clothing=isKiller?mat('#21191d',.86):mat('#354d49',.82),shirt=mat(isKiller?'#3b252b':'#536d65'),skin=mat('#a77b5b'),shoe=mat('#17191b',.82),pants=mat('#252b30',.9),limbs=[];
 const torso=new THREE.Mesh(new THREE.CapsuleGeometry(.34,.72,6,12),clothing);torso.position.y=1.18;torso.castShadow=true;g.add(torso);
 const chest=new THREE.Mesh(new THREE.BoxGeometry(.48,.46,.32),shirt);chest.position.set(0,1.28,.16);g.add(chest);
 const neck=new THREE.Mesh(new THREE.CylinderGeometry(.105,.12,.18,10),skin);neck.position.y=1.72;g.add(neck);
 const head=new THREE.Mesh(new THREE.SphereGeometry(.245,18,14),skin);head.position.y=1.96;head.castShadow=true;g.add(head);
 const hair=new THREE.Mesh(new THREE.SphereGeometry(.255,16,10,0,Math.PI*2,0,Math.PI*.58),mat(isKiller?'#171719':'#29221d'));hair.position.y=2.04;g.add(hair);
 const face=new THREE.Mesh(new THREE.BoxGeometry(.16,.045,.025),mat('#292321'));face.position.set(0,1.98,.235);g.add(face);
 const shoulderPivots=[],legPivots=[];
 for(const side of [-1,1]){
  const shoulder=new THREE.Group();shoulder.position.set(side*.39,1.48,0);g.add(shoulder);const arm=new THREE.Mesh(new THREE.CapsuleGeometry(.105,.48,5,9),clothing);arm.position.set(side*.025,-.31,0);arm.castShadow=true;shoulder.add(arm);const hand=new THREE.Mesh(new THREE.SphereGeometry(.105,10,8),skin);hand.position.set(side*.025,-.61,.015);shoulder.add(hand);shoulderPivots.push(shoulder);
  const hip=new THREE.Group();hip.position.set(side*.17,.78,0);g.add(hip);const leg=new THREE.Mesh(new THREE.CapsuleGeometry(.135,.55,5,9),pants);leg.position.y=-.31;leg.castShadow=true;hip.add(leg);const boot=new THREE.Mesh(new THREE.BoxGeometry(.25,.14,.39),shoe);boot.position.set(0,-.62,.075);hip.add(boot);legPivots.push(hip);
 }
 const belt=new THREE.Mesh(new THREE.CylinderGeometry(.27,.29,.12,12),shoe);belt.position.y=.82;g.add(belt);
 const ring=new THREE.Mesh(new THREE.TorusGeometry(.65,.045,8,28),selectionMat);ring.rotation.x=Math.PI/2;ring.position.y=.08;ring.name='selection-ring';g.add(ring);
 g.userData.shoulders=shoulderPivots;g.userData.legs=legPivots;g.userData.phase=Math.random()*6.28;g.userData.speed=0;g.userData.lastX=0;g.userData.lastZ=0;g.userData.isKiller=isKiller;
 spectatorWorld.add(g);avatarMap.set(id,g);return g
 }
 function updateSpectatorView(data){
 spectatorMode=!!data?.active;followId=data?.selectedId||'';
 if(!spectatorMode){building.visible=true;spectatorWorld.visible=false;return}
 building.visible=false;spectatorWorld.visible=true;
 const players=Array.isArray(data.players)?data.players:[],aliveIds=new Set(players.map(p=>p.id));
 for(const [id,g] of avatarMap){if(!aliveIds.has(id)){spectatorWorld.remove(g);avatarMap.delete(id)}}
 players.forEach(p=>{let g=avatarMap.get(p.id);if(!g)g=makeAvatar(p.id,p.role==='ASSASSINO');const pos=mapToWorld(p.x,p.y);const dx=pos.x-g.userData.lastX,dz=pos.z-g.userData.lastZ;const speed=Math.min(1,Math.hypot(dx,dz)*5);g.userData.speed+=(speed-g.userData.speed)*.35;g.userData.lastX=pos.x;g.userData.lastZ=pos.z;g.position.set(pos.x,0,pos.z);g.visible=p.alive!==false;const ring=g.getObjectByName('selection-ring');if(ring)ring.visible=p.id===followId;if(speed>.025)g.rotation.y=Math.atan2(dx,dz)});
 const selected=players.find(p=>p.id===followId);if(selected){const pos=mapToWorld(selected.x,selected.y);followTarget.set(pos.x,0,pos.z)}
 }
 followTarget=new THREE.Vector3(0,0,0);
 window.addEventListener('bhad-spectator-update',e=>updateSpectatorView(e.detail||{}));
 let dragging=false,px=0,py=0,rot=0,tilt=.12,dist=23;
 canvas.addEventListener('pointerdown',e=>{dragging=true;px=e.clientX;py=e.clientY;canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!dragging)return;rot+=(e.clientX-px)*.008;tilt=Math.max(-.1,Math.min(.65,tilt+(e.clientY-py)*.004));px=e.clientX;py=e.clientY});
 canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointercancel',()=>dragging=false);
 canvas.addEventListener('wheel',e=>{dist=Math.max(13,Math.min(34,dist+e.deltaY*.025))},{passive:true});
 function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
 new ResizeObserver(resize).observe(canvas);resize();
 function animate(){requestAnimationFrame(animate);if(spectatorMode){for(const g of avatarMap.values()){const t=performance.now()*.012+g.userData.phase,amp=g.userData.speed*.72;g.userData.shoulders.forEach((p,i)=>p.rotation.x=Math.sin(t+i*Math.PI)*amp);g.userData.legs.forEach((p,i)=>p.rotation.x=Math.sin(t+i*Math.PI)*amp);g.position.y=Math.abs(Math.sin(t*2))*.035*g.userData.speed}const pos=rain.geometry.attributes.position;for(let i=0;i<rainCount;i++){pos.array[i*3+1]-=.22;if(pos.array[i*3+1]<.15)pos.array[i*3+1]=22}pos.needsUpdate=true;const desired=new THREE.Vector3(followTarget.x+Math.sin(rot)*10,5.4+tilt*5,followTarget.z+Math.cos(rot)*10);camera.position.lerp(desired,.09);camera.lookAt(followTarget.x,1.1,followTarget.z)}else{if(!dragging)rot+=.0012;camera.position.set(Math.sin(rot)*dist,7+tilt*8,Math.cos(rot)*dist);camera.lookAt(0,5,0)}renderer.render(scene,camera)}animate();
}