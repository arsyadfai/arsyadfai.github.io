import {useEffect,useRef,useState} from 'react'
import * as THREE from 'three'
export default function Orb({motion=true}) {
 const host=useRef(null), [ready,setReady]=useState(false)
 useEffect(()=>{
  const el=host.current; if(!el)return
  let renderer,scene,camera,pmrem,env,room,observer,resize,frame,active=true,dead=false
  const geometries=[],materials=[]
  const pointer=new THREE.Vector2(),sm=new THREE.Vector2()
  try {
   renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'})
   renderer.setPixelRatio(Math.min(window.devicePixelRatio,innerWidth<700?1.15:1.4))
   renderer.setClearColor(0,0); renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.37
   el.appendChild(renderer.domElement)
   scene=new THREE.Scene()
   camera=new THREE.PerspectiveCamera(36,1,.1,35)
   camera.position.set(0,0,7.5)
   pmrem=new THREE.PMREMGenerator(renderer)
   const envCanvas=document.createElement('canvas');envCanvas.width=128;envCanvas.height=64;const ctx=envCanvas.getContext('2d')
   ctx.fillStyle='#626d63';ctx.fillRect(0,0,128,64);ctx.fillStyle='#231d19';ctx.fillRect(0,36,128,28)
   ctx.fillStyle='#fff3e1';ctx.fillRect(10,3,32,24);ctx.fillStyle='#e5b38e';ctx.fillRect(71,4,13,20);ctx.fillStyle='#d7e6d4';ctx.fillRect(104,13,18,34)
   room=new THREE.CanvasTexture(envCanvas);room.mapping=THREE.EquirectangularReflectionMapping;room.colorSpace=THREE.SRGBColorSpace
   env=pmrem.fromEquirectangular(room);scene.environment=env.texture
   const group=new THREE.Group();scene.add(group)
   const metal=new THREE.MeshPhysicalMaterial({color:0xc96b42,metalness:.88,roughness:.23,clearcoat:.98,clearcoatRoughness:.13,envMapIntensity:1.3})
   const cream=new THREE.MeshPhysicalMaterial({color:0xf5e9d4,metalness:.63,roughness:.25,clearcoat:.9,envMapIntensity:1.35})
   const dark=new THREE.MeshPhysicalMaterial({color:0x334b3e,metalness:.88,roughness:.24,clearcoat:.9})
   materials.push(metal,cream,dark)
   // A custom continuous ribbon: the surface twists twice around a three-lobed path.
   const N=180,M=18,positions=[],indices=[]
   for(let i=0;i<=N;i++){const a=i/N*Math.PI*2;const r=1.17+.20*Math.cos(3*a);const center=new THREE.Vector3(r*Math.cos(a),r*Math.sin(a),.42*Math.sin(3*a));const radial=new THREE.Vector3(Math.cos(a),Math.sin(a),0);const vertical=new THREE.Vector3(0,0,1);let twist=2*a+.4
    for(let j=0;j<=M;j++){const b=j/M*Math.PI*2;const w=.39*Math.cos(b),h=.12*Math.sin(b);const x=w*Math.cos(twist)-h*Math.sin(twist),y=w*Math.sin(twist)+h*Math.cos(twist);const v=center.clone().addScaledVector(radial,x).addScaledVector(vertical,y);positions.push(v.x,v.y,v.z)}
   }
   for(let i=0;i<N;i++)for(let j=0;j<M;j++){const a=i*(M+1)+j,b=a+M+1;indices.push(a,b,a+1,b,b+1,a+1)}
   const ribbonGeom=new THREE.BufferGeometry();ribbonGeom.setAttribute('position',new THREE.Float32BufferAttribute(positions,3));ribbonGeom.setIndex(indices);ribbonGeom.computeVertexNormals();geometries.push(ribbonGeom)
   const ribbon=new THREE.Mesh(ribbonGeom,metal);group.add(ribbon)
   const coreGeom=new THREE.IcosahedronGeometry(.64,3);geometries.push(coreGeom);const core=new THREE.Mesh(coreGeom,cream);group.add(core)
   const ringGeom=new THREE.TorusGeometry(1.78,.027,12,128);geometries.push(ringGeom)
   const ring=new THREE.Mesh(ringGeom,dark);ring.rotation.x=1.07;ring.rotation.y=.35;group.add(ring)
   const ring2=new THREE.Mesh(ringGeom,cream);ring2.rotation.x=.35;ring2.rotation.y=-1.03;group.add(ring2)
   const beadGeom=new THREE.SphereGeometry(.10,18,12);geometries.push(beadGeom)
   const bead=new THREE.Mesh(beadGeom,dark);bead.position.set(1.47,.82,.54);group.add(bead)
   const key=new THREE.DirectionalLight(0xfff2dc,3.4);key.position.set(-4,6,6);scene.add(key)
   const fill=new THREE.DirectionalLight(0xc4d6bc,1.3);fill.position.set(4,-3,1);scene.add(fill)
   const rim=new THREE.DirectionalLight(0xffa56d,2);rim.position.set(1,2,-5);scene.add(rim)
   const bounds=()=>{let w=el.clientWidth,h=el.clientHeight;if(w&&h){camera.aspect=w/h;camera.position.z=w/h<.8?9:7.5;camera.updateProjectionMatrix();renderer.setSize(w,h,false);renderer.render(scene,camera)}}
   resize=new ResizeObserver(bounds);resize.observe(el);bounds()
   const move=(e)=>{const r=el.getBoundingClientRect();pointer.set(((e.clientX-r.left)/r.width-.5)*2,((e.clientY-r.top)/r.height-.5)*2)}
   window.addEventListener('pointermove',move,{passive:true})
   const start=performance.now();let lastFrame=0
   const loop=(time)=>{if(dead)return;frame=requestAnimationFrame(loop);if(!active||document.hidden||time-lastFrame<32)return;lastFrame=time;const t=(time-start)*.001;sm.lerp(pointer,.055);const sc=Math.min(window.scrollY/Math.max(innerHeight,1),1.3);group.rotation.y=motion?t*.19+sm.x*.30+sc*.8:.32;group.rotation.x=-.26+(motion?sm.y*.20+Math.sin(t*.65)*.10:0);group.rotation.z=.26+(motion?Math.sin(t*.5)*.08:0);group.position.y=motion?Math.sin(t*1.2)*.08:0;core.rotation.y=t*.12;renderer.render(scene,camera)}
   observer=new IntersectionObserver(([entry])=>{active=entry.isIntersecting},{rootMargin:'160px'});observer.observe(el)
   if(motion)frame=requestAnimationFrame(loop);else{group.rotation.set(-.26,.32,.26);renderer.render(scene,camera)}
   setReady(true)
   return ()=>{dead=true;cancelAnimationFrame(frame);window.removeEventListener('pointermove',move);observer.disconnect();resize.disconnect();geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());room.dispose();env.dispose();pmrem.dispose();renderer.dispose();renderer.domElement.remove()}
  }catch{renderer?.dispose();renderer?.domElement?.remove();setReady(false)}
 },[motion])
 return <div className={'orb-wrap '+(ready?'orb-ready':'')} aria-hidden="true"><div className="orb-fallback"><span/><span/><span/></div><div className="orb-shadow"/><div ref={host} className="orb-canvas"/></div>
}
