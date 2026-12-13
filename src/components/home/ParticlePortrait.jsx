import {useEffect, useRef, useState} from "react";
import * as THREE from "three";

export function ParticlePortrait() {
  const host = useRef(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const el = host.current;
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!el || media.matches) return;
    let disposed = false, frame = 0, visible = true, renderer, geometry, material, scene, camera, observer, resize, points;
    const mouse = new THREE.Vector2(10,10);
    const image = new Image();
    function cleanup() {
      cancelAnimationFrame(frame); observer?.disconnect(); resize?.disconnect();
      geometry?.dispose(); material?.dispose();
      renderer?.dispose(); renderer?.domElement.remove();
    }
    const move = e => { const r=el.getBoundingClientRect(); mouse.set((e.clientX-r.left)/r.width*2-1,1-(e.clientY-r.top)/r.height*2); };
    const leave = () => mouse.set(10,10);
    image.onload = () => {
      if(disposed) return;
      try {
        const w=240, h=Math.round(w*image.height/image.width);
        const canvas=document.createElement("canvas"); canvas.width=w;canvas.height=h;
        const ctx=canvas.getContext("2d",{willReadFrequently:true});ctx.drawImage(image,0,0,w,h);
        const pixels=ctx.getImageData(0,0,w,h).data, pos=[], colors=[], sizes=[];
        const stride=window.innerWidth<700?3:2;
        for(let y=0;y<h;y+=stride) for(let x=0;x<w;x+=stride){
          const i=(y*w+x)*4; if(pixels[i+3]<80)continue;
          const l=(pixels[i]*.2126+pixels[i+1]*.7152+pixels[i+2]*.0722)/255;
          pos.push((x/w-.5)*2,(.5-y/h)*2*h/w,0);
          colors.push(.12+l*.73,.35+l*.65,.36+l*.58);sizes.push(.7+l*1.8);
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
          vertexShader:"attribute vec3 aColor; attribute float aSize; varying vec3 vColor; uniform float uTime; uniform vec2 uMouse; uniform float uDpr; void main(){vec3 p=position; float intro=1.0-smoothstep(0.0,1.8,uTime); p.xy+=vec2(sin(p.y*31.0),cos(p.x*23.0))*intro*.24; vec4 q=projectionMatrix*modelViewMatrix*vec4(p,1.0); vec2 d=q.xy-uMouse; q.xy+=normalize(d+vec2(.0001))*max(0.0,.19-length(d))*.24; gl_Position=q; gl_PointSize=aSize*uDpr; vColor=aColor;}",
          fragmentShader:"varying vec3 vColor; void main(){float d=length(gl_PointCoord-.5); gl_FragColor=vec4(vColor,1.0-smoothstep(.28,.5,d));}"});
        points=new THREE.Points(geometry,material);scene.add(points);
        const fit=()=>{const width=el.clientWidth,height=el.clientHeight;if(!width||!height)return;const a=width/height, scale=Math.max(h/w,1/a)*1.04;camera.left=-scale*a;camera.right=scale*a;camera.top=scale;camera.bottom=-scale;camera.updateProjectionMatrix();renderer.setSize(width,height,false);};
        resize=new ResizeObserver(fit);resize.observe(el);fit();
        const start=performance.now();
        const tick=()=>{if(disposed||!visible||document.hidden)return;material.uniforms.uTime.value=(performance.now()-start)/1000;renderer.render(scene,camera);frame=requestAnimationFrame(tick);};
        const restart=()=>{cancelAnimationFrame(frame);if(visible&&!document.hidden)tick();};
        observer=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;restart();});observer.observe(el);
        document.addEventListener("visibilitychange",restart);
        el.addEventListener("pointermove",move);el.addEventListener("pointerleave",leave);
        renderer.render(scene,camera);setReady(true);tick();
        el._portraitRestart=restart;
      } catch {cleanup();setReady(false);}
    };
    image.src="/passport.webp";
    return ()=>{disposed=true;image.onload=null;cleanup();el.removeEventListener("pointermove",move);el.removeEventListener("pointerleave",leave);if(el._portraitRestart)document.removeEventListener("visibilitychange",el._portraitRestart);delete el._portraitRestart;};
  },[]);
  return <div className="sd-portrait"><img className={ready?"sd-photo sd-photo-dim":"sd-photo"} src="/passport.webp" alt="Shah Dhairya" width="380" height="475" fetchPriority="high"/><div className="sd-particles" ref={host} aria-hidden="true"/><span className="sd-portrait-tag">SD / DIGITAL ARCHITECT</span></div>;
}
