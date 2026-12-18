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

 // Arena 3D usada também como câmera de espectador durante partidas online.
 const spectatorWorld=new THREE.Group();scene.add(spectatorWorld);
 const arenaFloor=new THREE.Mesh(new THREE.PlaneGeometry(40,30),mat('#17211e'));arenaFloor.rotation.x=-Math.PI/2;arenaFloor.position.y=.02;spectatorWorld.add(arenaFloor);
 const arenaGrid=new THREE.GridHelper(40,20,0x34483f,0x26362f);arenaGrid.position.y=.04;spectatorWorld.add(arenaGrid);
 const blockMat=mat('#39443d'),survivorMat=mat('#70c8b1',.45),killerMat=mat('#b94e4e',.42),selectionMat=mat('#e8c778',.35,.25);
 const blocks=[[-12,-7,5,3],[1,-9,7,3],[10,-1,4,5],[-8,5,5,4],[2,7,8,3]];
 blocks.forEach(([x,z,w,d])=>{const b=new THREE.Mesh(new THREE.BoxGeometry(w,2,d),blockMat);b.position.set(x,1,z);b.castShadow=true;b.receiveShadow=true;spectatorWorld.add(b)});
 const avatarMap=new Map();let spectatorMode=false,followId='',followTarget=null;
 function makeAvatar(id,killer=false){const g=new THREE.Group();const body=new THREE.Mesh(new THREE.CapsuleGeometry(.42,.9,4,8),killer?killerMat:survivorMat);body.position.y=.9;body.castShadow=true;g.add(body);const ring=new THREE.Mesh(new THREE.TorusGeometry(.72,.055,8,32),selectionMat);ring.rotation.x=Math.PI/2;ring.position.y=.08;ring.name='selection-ring';g.add(ring);spectatorWorld.add(g);avatarMap.set(id,g);return g}
 function mapToWorld(x,y){return {x:(x/960-.5)*32,z:(y/540-.5)*22}}
 function updateSpectatorView(data){spectatorMode=!!data?.active;followId=data?.selectedId||'';if(!spectatorMode){building.visible=true;spectatorWorld.visible=false;return}building.visible=false;spectatorWorld.visible=true;const players=Array.isArray(data.players)?data.players:[];const aliveIds=new Set(players.map(p=>p.id));for(const [id,g] of avatarMap){if(!aliveIds.has(id)){spectatorWorld.remove(g);avatarMap.delete(id)}}players.forEach(p=>{let g=avatarMap.get(p.id);if(!g)g=makeAvatar(p.id,p.role==='ASSASSINO');const pos=mapToWorld(p.x,p.y);g.position.set(pos.x,0,pos.z);g.visible=p.alive!==false;const ring=g.getObjectByName('selection-ring');if(ring)ring.visible=p.id===followId});const selected=players.find(p=>p.id===followId);if(selected){const pos=mapToWorld(selected.x,selected.y);followTarget.set(pos.x,0,pos.z);}}
 followTarget=new THREE.Vector3(0,0,0);
 window.addEventListener('bhad-spectator-update',e=>updateSpectatorView(e.detail||{}));
 let dragging=false,px=0,py=0,rot=0,tilt=.12,dist=23;
 canvas.addEventListener('pointerdown',e=>{dragging=true;px=e.clientX;py=e.clientY;canvas.setPointerCapture(e.pointerId)});
 canvas.addEventListener('pointermove',e=>{if(!dragging)return;rot+=(e.clientX-px)*.008;tilt=Math.max(-.1,Math.min(.65,tilt+(e.clientY-py)*.004));px=e.clientX;py=e.clientY});
 canvas.addEventListener('pointerup',()=>dragging=false);canvas.addEventListener('pointercancel',()=>dragging=false);
 canvas.addEventListener('wheel',e=>{dist=Math.max(13,Math.min(34,dist+e.deltaY*.025))},{passive:true});
 function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
 new ResizeObserver(resize).observe(canvas);resize();
 function animate(){requestAnimationFrame(animate);if(spectatorMode){const desired=new THREE.Vector3(followTarget.x+Math.sin(rot)*10,7+tilt*5,followTarget.z+Math.cos(rot)*10);camera.position.lerp(desired,.09);camera.lookAt(followTarget.x,1,followTarget.z)}else{if(!dragging)rot+=.0012;camera.position.set(Math.sin(rot)*dist,7+tilt*8,Math.cos(rot)*dist);camera.lookAt(0,5,0)}renderer.render(scene,camera)}animate();
}