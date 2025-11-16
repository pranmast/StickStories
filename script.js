let renderer, scene, camera, plane, ctx, stickman;

init();
animate();

function init(){
 const canvas=document.getElementById("scene");
 renderer=new THREE.WebGLRenderer({canvas});
 renderer.setSize(window.innerWidth, window.innerHeight);

 scene=new THREE.Scene();
 camera=new THREE.PerspectiveCamera(45, innerWidth/innerHeight, 0.1, 1000);
 camera.position.set(0,2,6);

 const light=new THREE.DirectionalLight(0xffffff,1);
 light.position.set(3,3,3);
 scene.add(light);

 // texture canvas for 2D stickman
 const c=document.createElement("canvas");
 c.width=512; c.height=512;
 ctx=c.getContext("2d");

 stickman=new Stickman2D(ctx);

 const tex=new THREE.CanvasTexture(c);
 const mat=new THREE.MeshBasicMaterial({map:tex, transparent:true});
 const geom=new THREE.PlaneGeometry(3,3);
 plane=new THREE.Mesh(geom,mat);
 scene.add(plane);
}

async function generateAnimation(){
 let text=document.getElementById("prompt").value;
 let acts=await parsePrompt(text);
 stickman.setAction(acts[0]);
}

function animate(){
 requestAnimationFrame(animate);
 stickman.draw();
 plane.material.map.needsUpdate=true;
 renderer.render(scene,camera);
}

function exportMP4(){
 alert("MP4 exporting will be added in next build.");
}
