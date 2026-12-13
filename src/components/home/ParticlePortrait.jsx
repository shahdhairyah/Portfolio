import {useEffect, useRef, useState} from "react";
import * as THREE from "three";

export function ParticlePortrait() {
  const host = useRef(null);
  const [ready, setReady] = useState(false);
  const [showParticles, setShowParticles] = useState(true);
  useEffect(() => {
    const el = host.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!el || media.matches || !showParticles) { setReady(false); return; }
    let disposed = false, frame = 0, visible = true, renderer, geometry, material, scene, camera, observer, resize, points;
    let restart = null, wake = null, lastInput = 0, cleaned = false;
    let start = 0;
    setReady(false);
    const mouse = new THREE.Vector2(10,10);
    const image = new Image();
    const onContextLost = e => { e.preventDefault(); disposed=true; cleanup(); setReady(false); };
    function cleanup() {
      if(cleaned)return;cleaned=true;
      cancelAnimationFrame(frame); observer?.disconnect(); resize?.disconnect();
      geometry?.dispose(); material?.dispose();
      renderer?.domElement.removeEventListener("webglcontextlost",onContextLost);
      renderer?.dispose(); renderer?.forceContextLoss(); renderer?.domElement.remove();
      if(restart) document.removeEventListener("visibilitychange",restart);
      el.removeEventListener("pointermove",move); el.removeEventListener("pointerleave",leave);
    }
    const move = e => { const r=el.getBoundingClientRect(); if(!r.width||!r.height)return; mouse.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2); lastInput=performance.now(); wake?.(); };
    const leave = () => { mouse.set(10,10); lastInput=performance.now(); wake?.(); };
    image.onerror = () => { if(!disposed)setReady(false); };
    image.onload = () => {
      if(disposed) return;
      try {
        const w=window.innerWidth<700?240:320, h=Math.round(w*image.height/image.width);
        const canvas=document.createElement("canvas"); canvas.width=w;canvas.height=h;
        const ctx=canvas.getContext("2d",{willReadFrequently:true});ctx.drawImage(image,0,0,w,h);
        const pixels=ctx.getImageData(0,0,w,h).data, pos=[], colors=[], sizes=[];
        const stride=window.innerWidth<700?3:2;
        for(let y=0;y<h;y+=stride) for(let x=0;x<w;x+=stride){
          const i=(y*w+x)*4; if(pixels[i+3]<80)continue;
          const l=(pixels[i]*.2126+pixels[i+1]*.7152+pixels[i+2]*.0722)/255;
          pos.push((x/w-.5)*2,(.5-y/h)*2*h/w,0);
          colors.push(.16+l*.75,.40+l*.58,.42+l*.54);sizes.push(.55+l*1.35);
        }
        renderer=new THREE.WebGLRenderer({alpha:true,antialias:false});
        renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5));
        renderer.setClearColor(0x000000,0);el.appendChild(renderer.domElement);
        scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,10);camera.position.z=3;
        geometry=new THREE.BufferGeometry();
        geometry.setAttribute("position",new THREE.Float32BufferAttribute(pos,3));
        geometry.setAttribute("aColor",new THREE.Float32BufferAttribute(colors,3));
        geometry.setAttribute("aSize",new THREE.Float32BufferAttribute(sizes,1));
        material=new THREE.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{uTime:{value:0},uMouse:{value:mouse},uDpr:{value:renderer.getPixelRatio()}},
          vertexShader:"attribute vec3 aColor; attribute float aSize; varying vec3 vColor; uniform float uTime; uniform vec2 uMouse; uniform float uDpr; void main(){vec3 p=position; float intro=1.0-smoothstep(0.0,1.8,uTime); p.xy+=vec2(sin(p.y*31.0),cos(p.x*23.0))*intro*.07; vec4 q=projectionMatrix*modelViewMatrix*vec4(p,1.0); vec2 d=q.xy-uMouse; q.xy+=normalize(d+vec2(.0001))*max(0.0,.13-length(d))*.11; gl_Position=q; gl_PointSize=aSize*uDpr; vColor=aColor;}",
          fragmentShader:"varying vec3 vColor; void main(){float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vColor,1.0-smoothstep(.28,.5,d));}"});
        points=new THREE.Points(geometry,material);scene.add(points);
        const fit=()=>{const width=el.clientWidth,height=el.clientHeight;if(!width||!height)return;const a=width/height, scale=Math.max(h/w,1/a);camera.left=-scale*a;camera.right=scale*a;camera.top=scale;camera.bottom=-scale;camera.updateProjectionMatrix();renderer.setSize(width,height,false);};
        resize=new ResizeObserver(()=>{fit();wake?.();});resize.observe(el);fit();
        start=performance.now();
        const tick=()=>{frame=0;if(disposed||!visible||document.hidden)return;const now=performance.now();material.uniforms.uTime.value=(now-start)/1000;renderer.render(scene,camera);if(now-start<1900||now-lastInput<180)frame=requestAnimationFrame(tick);};
        wake=()=>{if(!frame&&!disposed&&visible&&!document.hidden)frame=requestAnimationFrame(tick);};
        restart=()=>{cancelAnimationFrame(frame);frame=0;if(visible&&!document.hidden)wake();};
        observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart();});observer.observe(el);
        document.addEventListener("visibilitychange",restart);
        el.addEventListener("pointermove",move);el.addEventListener("pointerleave",leave);
        renderer.domElement.addEventListener("webglcontextlost",onContextLost);
        renderer.render(scene,camera);setReady(true);tick();

      } catch {cleanup();setReady(false);}
    };
    image.src="/passport.webp";
    return ()=>{disposed=true;image.onload=null;image.onerror=null;cleanup();};
  },[showParticles]);
  return (
    <div className="sd-portrait sd-signature-portrait">
      <img className={ready&&showParticles?"sd-photo sd-photo-dim":"sd-photo"} src="/passport.webp" alt="Shah Dhairya" width="380" height="475" fetchPriority="high" />
      <div className="sd-particles" ref={host} aria-hidden="true"/>
      <div className="sd-signature-overlay" aria-hidden="true">
        <span className="sd-signature-orbit"/><span className="sd-signature-corner sd-signature-corner-a"/><span className="sd-signature-corner sd-signature-corner-b"/>
      </div>
      <div className="sd-signature-mode">
        <span><i/> PORTRAIT / 01</span>
        <button type="button" className="sd-signature-switch" aria-pressed={showParticles} onClick={()=>setShowParticles(v=>!v)} aria-label={showParticles?"Switch to original portrait":"Switch to particle portrait"}>{showParticles?"Original":"Particles"}</button>
      </div>
      <div className="sd-signature-id">
        <span className="sd-signature-monogram" aria-hidden="true">SD<span>.</span></span>
        <div className="sd-signature-wordmark"><span>SHAH DHAIRYA</span><strong>Digital Architect</strong></div>
        <span className="sd-signature-index" aria-hidden="true">26<br/>✳</span>
      </div>
    </div>
  );
}
