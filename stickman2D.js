// Draws 2D stickman on plane texture
class Stickman2D {
 constructor(ctx){
  this.ctx=ctx;
  this.action="idle";
  this.frame=0;
 }
 setAction(a){ this.action=a; this.frame=0; }

 draw(){
  const c=this.ctx;
  c.clearRect(0,0,512,512);
  c.strokeStyle="white";
  c.lineWidth=8;

  // simple idle pose
  c.beginPath();
  c.arc(256,120,40,0,Math.PI*2);
  c.stroke();
  c.beginPath();
  c.moveTo(256,160);
  c.lineTo(256,300);
  c.stroke();
  // arms
  c.beginPath();
  c.moveTo(256,200);
  c.lineTo(200,250);
  c.moveTo(256,200);
  c.lineTo(312,250);
  c.stroke();
  // legs
  c.beginPath();
  c.moveTo(256,300);
  c.lineTo(220,380);
  c.moveTo(256,300);
  c.lineTo(292,380);
  c.stroke();
 }
}
