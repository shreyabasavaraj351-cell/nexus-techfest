import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import * as THREE from 'three';
import './style.css';

function Orb(){
 const mount=useRef(null);
 useEffect(()=>{
  const host=mount.current; const scene=new THREE.Scene();
  const camera=new THREE.PerspectiveCamera(45,host.clientWidth/host.clientHeight,.1,100);camera.position.z=7;
  const renderer=new THREE.WebGLRenderer({alpha:true,antialias:true});renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(host.clientWidth,host.clientHeight);renderer.setClearColor(0,0);host.appendChild(renderer.domElement);
  const group=new THREE.Group();scene.add(group);
  const geo=new THREE.IcosahedronGeometry(1.65,4);
  const wire=new THREE.Mesh(geo,new THREE.MeshBasicMaterial({color:0x73f5ff,wireframe:true,transparent:true,opacity:.28}));group.add(wire);
  const core=new THREE.Mesh(new THREE.IcosahedronGeometry(1.48,3),new THREE.MeshBasicMaterial({color:0x101c38,transparent:true,opacity:.85}));group.add(core);
  const pointsGeo=new THREE.BufferGeometry();let pts=[];for(let i=0;i<1500;i++){let v=new THREE.Vector3().randomDirection().multiplyScalar(1.58+Math.random()*.16);pts.push(v.x,v.y,v.z)}pointsGeo.setAttribute('position',new THREE.Float32BufferAttribute(pts,3));let points=new THREE.Points(pointsGeo,new THREE.PointsMaterial({color:0x9bfaff,size:.025}));group.add(points);
  const ring=new THREE.Mesh(new THREE.TorusGeometry(2.15,.012,8,180),new THREE.MeshBasicMaterial({color:0xa06bff,transparent:true,opacity:.8}));ring.rotation.x=1.05;ring.rotation.y=.25;group.add(ring);
  const ring2=new THREE.Mesh(new THREE.TorusGeometry(2.45,.008,8,180),new THREE.MeshBasicMaterial({color:0x4d93ff,transparent:true,opacity:.5}));ring2.rotation.x=1.35;ring2.rotation.z=.6;group.add(ring2);
  let pointer={x:0,y:0};const onMove=e=>{pointer.x=(e.clientX/window.innerWidth-.5)*.5;pointer.y=(e.clientY/window.innerHeight-.5)*.35};window.addEventListener('mousemove',onMove);
  let frame;const animate=()=>{frame=requestAnimationFrame(animate);group.rotation.y+=.0024;group.rotation.x+=.0008;group.rotation.y+=pointer.x*.003;group.rotation.x+=pointer.y*.003;renderer.render(scene,camera)};animate();
  const resize=()=>{camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();renderer.setSize(host.clientWidth,host.clientHeight)};window.addEventListener('resize',resize);
  return()=>{cancelAnimationFrame(frame);window.removeEventListener('mousemove',onMove);window.removeEventListener('resize',resize);renderer.dispose();host.removeChild(renderer.domElement);geo.dispose();pointsGeo.dispose()};
 },[]);return <div className="orb" ref={mount}/>;
}
const events=[['01','ROBOTICS','Build. Break. Rebuild.','A high-energy arena where autonomous ideas come alive.'],['02','HACKATHON','48 hours. One idea.','Prototype solutions that push beyond the obvious.'],['03','CIRCUITX','Logic meets lightning.','Race through circuits, systems and clever challenges.'],['04','DESIGN LAB','Make the future visible.','A creative playground for digital makers and creators.']];
function App(){const [menu,setMenu]=useState(false);return <><nav><a className="brand" href="#home"><span className="mark">N</span> NEXUS<span className="year">/26</span></a><div className={`navlinks ${menu?'show':''}`}><a href="#experience">Experience</a><a href="#events">Events</a><a href="#about">About</a><a href="#register" className="navcta">Join the orbit ↗</a></div><button className="menubtn" onClick={()=>setMenu(!menu)}>☰</button></nav>
<section className="hero" id="home"><div className="heroText"><div className="eyebrow"><span className="pulse"/> THE NEXT FRONTIER OF INNOVATION</div><h1>IDEAS<br/>IN <span>ORBIT.</span></h1><p>A playground for curious minds, bold builders, and the beautifully impossible.</p><div className="actions"><a className="primary" href="#events">Explore the universe ↗</a><a className="ghost" href="#about">Discover NEXUS</a></div><div className="heroFoot"><span>TECHFEST · 2026</span><span>12—13 DEC / CAMPUS</span></div></div><Orb/><div className="orbitLabel label1">CREATIVITY <span>✳</span></div><div className="orbitLabel label2">TECHNOLOGY <span>↗</span></div><div className="scrollHint">SCROLL TO EXPLORE <span>↓</span></div></section>
<section className="ticker"><div>BUILD THE FUTURE&nbsp; ✳ &nbsp;THINK BEYOND&nbsp; ✳ &nbsp;MAKE IT REAL&nbsp; ✳ &nbsp;BUILD THE FUTURE&nbsp; ✳ &nbsp;THINK BEYOND&nbsp; ✳ &nbsp;MAKE IT REAL&nbsp; ✳</div></section>
<section className="intro" id="experience"><div className="eyebrow">01 / THE EXPERIENCE</div><h2>Not just a fest.<br/><em>A launchpad.</em></h2><p className="introcopy">Two days of experimentation, competition and discovery. Meet minds that challenge the status quo and leave with something you didn't arrive with.</p><div className="stats"><div><strong>02</strong><small>DAYS OF DISCOVERY</small></div><div><strong>∞</strong><small>IDEAS TO EXPLORE</small></div><div><strong>01</strong><small>SHARED FUTURE</small></div></div></section>
<section className="events" id="events"><div className="sectionhead"><div><div className="eyebrow">02 / THE MISSIONS</div><h2>Pick your<br/><em>trajectory.</em></h2></div><p>Every challenge is a new world.<br/>Where will you leave your mark?</p></div><div className="eventlist">{events.map(e=><article className="event" key={e[0]}><div className="eventnum">{e[0]}</div><div className="eventmain"><h3>{e[1]}</h3><h4>{e[2]}</h4><p>{e[3]}</p></div><div className="eventarrow">↗</div></article>)}</div></section>
<section className="about" id="about"><div className="aboutglow"/><div className="eyebrow">03 / WHY NEXUS</div><h2>Curiosity is<br/>our <em>engine.</em></h2><p>We bring technology, art and imagination into one space. NEXUS is a meeting point for people who are ready to question, create and collaborate.</p><div className="quote">“The future isn't a spectator sport.”<span>— NEXUS MANIFESTO</span></div></section>
<section className="register" id="register"><div className="eyebrow">04 / YOUR NEXT MOVE</div><h2>Ready to<br/><em>launch?</em></h2><p>Bring your curiosity. We'll bring the universe.</p><a href="mailto:hello@nexusfest.example" className="primary">Get in touch ↗</a><div className="registerOrb">N<span>✳</span></div></section>
<footer><a className="brand" href="#home"><span className="mark">N</span> NEXUS<span className="year">/26</span></a><span>MADE FOR THE CURIOUS.</span><a href="#home">BACK TO TOP ↑</a></footer></>}
createRoot(document.getElementById('root')).render(<App/>);
