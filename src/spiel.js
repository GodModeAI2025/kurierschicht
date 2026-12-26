import * as T from 'three';
import {PI,TAU,sin,cos,abs,min,max,sqrt,pow,floor,round,exp,atan2,hypot,clamp,mix,smooth,damp,wrap,vec,scene,camera,renderer,state,random,run,guide,finish,stats,$,setText,axes,held,flash,impact,moment,view,sound,ambience,load,store,meter,mmss} from './engine.js';
import {group,mesh,mat,loft,unlit,instances,grid,paint,clouds,world,motes,glow,shade,box,rod,disc,label,bake,orb} from './art.js';
import {person} from './people.js';
import {track,roadMap} from './street.js';
import {sedan} from './cars.js';
import {brick,walls,tower,ladder,palette,shop,sign} from './city.js';
import {cockpit} from './cab.js';

const r=random(73),goal=354;
const turns=[[102,148,1.15],[209,266,-1.04],[300,342,.41]];
const heading=d=>turns.reduce((angle,[start,end,delta])=>angle+delta*smooth(start,end,d),0);
const road=track(426,heading);
const width=d=>9.6-4.95*smooth(109,139,d)+2.05*smooth(249,279,d);
const lights=[],cars=[],walkers=[],streetLamps=[];
const colors=[0xf2a42e,0x53789a,0xe4dbd9,0x643952,0x2d3e61,0xaf3228];
const crossings=[51,101,198,287,338];
const signs=['VICO 51','YOKO 07','NIGHT 6','INDIGO 8','LUCE 23','NOVA W','HILDA 9','CORA 27','DAX 80','BOX 06','MOSS 5','HUE 82'];
const names=['NOODLE YD','VEGA PRINT','BAY COFFEE','INK DEPOT','LUCAS FIX','FIVE & PINE','YARD CUTS','CORNER 38','DOT DELI','EAST THREAD','ROAST 58','MILO PIES'];
let light,bike,clock,x,d,speed,side,lean,tilt,extra,hit,nextTick;
function street(){
  const m=roadMap(),old=roadMap({stone:true,lines:false,color:'#342c30',seed:82});
  const asfalt=mat(0xc0cde0,{map:m,emissiveMap:m,emissive:0x9ca5c5,emissiveIntensity:.4,bumpMap:m,bumpScale:.069,roughness:.31});
  const paving=mat(0xe3cebc,{map:old,emissiveMap:old,emissive:0x9f87a9,emissiveIntensity:.48,bumpMap:old,bumpScale:.144,roughness:.83});
  const sidewalk=mat(0x706875),painted=mat(0xddcfba),iron=mat(0x33303c);
  road.strip(scene,-12,128,z=>-width(z),width,asfalt,0,23);
  road.strip(scene,128,426,z=>-width(z),width,paving,0,12.5);
  for(const s of [-1,1]){
    road.strip(scene,-12,420,z=>s*width(z)+min(0,s*7),z=>s*width(z)+max(0,s*7),sidewalk,.13,3);
    const curb=group();
    for(let i=-6;i<395;i+=2){
      road.place(box(curb,sidewalk,.28,.19,2.035),i,s*width(i),.049);
    }
    bake(curb);
  }
  for(const [j,z] of crossings.entries()){
    const post=group(),b=width(z);
    for(let i=-b+.65;i<b-.15;i+=.92)road.place(box(post,painted,.52,.014,3.8,0,0,0,false),z,i,.009);
    for(const s of [-1,1]){
      const g=road.place(group(post),z+2.7,s*(b+.52));
      disc(g,iron,.072,5.55,0,2.775,0,9);
      box(g,iron,2.8,.099,.098,-1.34*s,5.41,0);
      box(g,mat(0x1b1b2c),.46,1.22,.47,-2.62*s,4.78,0);
      for(let i=0;i<3;i++){
        const lens=orb(g,unlit(0x202530,{toneMapped:false}),.15,.15,.062,-2.62*s,5.14-.361*i,.247,10);
        scene.attach(lens);
        const halo=glow(scene,[0xff2514,0xffb016,0x0bff86][i],.92,.92,...lens.position.toArray(),.87);
        lights.push({lens,halo,i,j});
      }
      for(let i=0;i<2;i++){
        const ped=person(scene,{shirt:colors[floor(r(0,colors.length))],skin:r()<.5?0x9a5e3a:0xdfa678,hair:0x2a1812});
        road.place(ped.root,z+r(-2,2),s*(b+.68+i*.87),.14,-s*1.41);
        walkers.push({...ped,t:r(0,TAU),z});
      }
    }
    bake(post);
  }
  const cement=paint(160,160,(c,w,h)=>{
    const dice=random(25);c.fillStyle='#827977';c.fillRect(0,0,w,h);
    c.strokeStyle='#28212d';c.lineWidth=3;c.strokeRect(0,0,w,h);
    for(let i=0;i<4200;i++){c.fillStyle=dice()<.5?'#ffebc728':'#2e203433';c.fillRect(dice(0,w),dice(0,h),dice(1,3),dice(1,4))}
  });
  sidewalk.map=cement;
  const props=group(),bin=mat(0x23514d),valve=mat(0xb33428),enamel=mat(0xe4cfa2);
  for(let i=0;i<38;i++){
    const z=5+i*9.67,s=i%2?1:-1;
    if(crossings.some(v=>abs(v-z)<3.8))continue;
    const corner=road.place(group(props),z,(width(z)+1.2)*s,.14);
    if(i%3===0){
      disc(corner,bin,.336,.93,0,.465,0,10,.39);
      disc(corner,iron,.409,.15,0,.99,0,10);
      for(let j=0;j<10;j++){
        const a=j*PI*.2;
        box(corner,iron,.046,.82,.055,.369*cos(a),.46,.369*sin(a));
      }
    }else{
      disc(corner,valve,.165,.67,0,.338,0,9);
      disc(corner,valve,.21,.165,0,.703,0,10,.08);
      disc(corner,enamel,.177,.04,0,.569,0,10);
      rod(corner,valve,vec(-.274,.41,0),vec(.274,.41,0),.086);
      rod(corner,enamel,vec(0,.39,.17),vec(0,.39,.239),.09);
    }
  }
  bake(props);
  const lamp=unlit(0xffddb4,{toneMapped:false});
  for(const s of [-1,1]){
    const all=group();
    for(let z=8;z<383;z+=21){
      const g=road.place(group(all),z+5*s,s*(width(z+5*s)+.91));
      disc(g,iron,.075,6,0,3,0,8,.05);
      rod(g,iron,vec(0,6,0),vec(-s*1.54,6.45,0),.059);
      box(g,lamp,.74,.116,.28,-1.58*s,6.38,0);
      const bloom=glow(g,0xffb875,2.43,2.43,-s*1.57,6.32,.08,.54);
      streetLamps.push({z,bloom});
    }
    bake(all);
  }
}
function district(){
  const facade=walls(),metal=mat(0x1d1b32);
  for(let j=0,d=-3;d<391;j++,d+=15){
    for(const s of [-1,1]){
      const old=d>117,w=15.7,tall=r(26,55)*(old?.57:1);
      const g=road.place(group(),d,s*(width(d)+4.22),.11,-s*PI/2);
      const k=(j*7+(s>0?1:6))%names.length;
      shop(g,w,names[k],k);
      tower(g,facade[floor(r(0,6))],w,tall,16,0,4.24,-8,j%4===0);
      if(old&&j%3===0)ladder(g,s*3,5,0,4);
      if(!old){
        const name=signs[k];
        const wall=group(g,0,9+r(0,6),.48);wall.rotation.y=s*.36;
        box(wall,metal,12,9.3,.48,0,0,-.28);
        label(wall,sign(name,k,true),11.74,9,0,0,0);
        const beam=glow(wall,palette[k%6],17,10,0,-3,.43,.27);
        streetLamps.push({z:d,bloom:beam});
      }
      bake(g);
    }
  }
  const arrow=paint(650,430,(c,w,h)=>{
    c.fillStyle='#ffae28';c.fillRect(0,0,w,h);
    c.fillStyle='#1f1633';c.font='900 48px Helvetica';c.fillText('EAST     /     BLOCK  08',42,82);
    c.fillRect(40,112,569,7);c.font='900 192px Helvetica';c.fillText('08',31,336);
    c.beginPath();c.moveTo(320,368);c.lineTo(320,209);c.lineTo(466,209);c.lineTo(466,150);
    c.lineTo(603,241);c.lineTo(466,333);c.lineTo(466,274);c.lineTo(387,274);c.lineTo(387,368);c.fill();
    c.fillStyle='#00000027';for(let j=0;j<h;j+=5)c.fillRect(0,j,w,1.3);
  },false);
  const marker=road.place(group(),135,-width(135)-2.13,8.85,1.02);
  box(marker,metal,8.61,5.84,.25);
  label(marker,unlit(0xffffff,{map:arrow,toneMapped:false}),8.39,5.63,0,0,.135);
  glow(marker,0xff9832,13,9,0,0,.81,.41);
  const sky=group();
  for(let i=0;i<90;i++){
    const a=TAU*i/90;
    tower(sky,facade[i%6],r(14,32),r(43,117),20,108+cos(a)*270,0,-128+sin(a)*270,false);
  }
  bake(sky);
  const wet=paint(128,512,(c,w,h)=>{
    for(let j=0;j<610;j++){
      const y=r(0,h),x=r(w*.21,w*.79);
      c.fillStyle='rgba(255,255,255,'+r(.12,.72)+')';
      c.fillRect(x-14,y,(w*.5-abs(x-w*.5))*r(.2,.82),r(1,4));
    }
    c.globalCompositeOperation='destination-in';
    const fade=c.createRadialGradient(64,256,2,64,256,245);fade.addColorStop(0,'#fff');fade.addColorStop(1,'#fff0');c.fillStyle=fade;c.fillRect(0,0,w,h);
  },false);
  for(let i=0;i<52;i++){
    const z=r(4,366),s=i%2?1:-1;
    const sheen=unlit(z>128?0xffbe86:palette[i%6],{map:wet,blending:T.AdditiveBlending,transparent:true,opacity:.55,depthWrite:false,side:T.DoubleSide});
    const o=road.place(label(scene,sheen,r(1.7,5.2),r(4.1,15)),z,r(0,width(z)-1.5)*s,.032);
    o.rotateX(-PI/2);
  }
}
function addCar(start,lane,v,k=0){
  const body=sedan(scene,colors[k],k===0);
  cars.push({body,start,lane,v,d:start,speed:v,passed:false});
}
function traffic(){
  for(const s of [-1,1])for(let z=14+6*s;z<370;z+=r(8,15)){
    if(crossings.some(v=>abs(z-v)<6)||z>97&&z<145||z>225&&z<265)continue;
    addCar(z,s*(width(z)-1.36),0,floor(r(0,6)));
  }
  addCar(18,1.92,4.7);addCar(45,-2.21,4.1,1);addCar(74,2.73,3.7);
  addCar(121,-1.97,4.3,4);addCar(165,1.99,3.2);
  addCar(229,-2.1,3.8,5);addCar(267,2.22,4);addCar(305,-2.37,3.9);
}
function setup(){
  stats(['time','Zeit'],['left','Noch'],['bonus','Nah vorbei']);
  light=world({top:'#27234e',horizon:'#ffae86',ground:'#916d76',light:'#ffc489',ambient:'#acc7ff',fog:'#b3849b',sun:[46,34,-66],power:2.74,hemi:1.91,density:.0066,shadow:28,reflect:.37,exposure:1.08});
  street();district();traffic();
  const lamp=new T.SpotLight(0xffedcc,14,18,.53,.85,1.42);
  lamp.position.set(0,-.17,-.4);lamp.target.position.set(0,-1.7,-6.5);camera.add(lamp,lamp.target);
  const end=road.place(group(),goal,0);
  const brass=unlit(0xffbd3d);
  for(const s of [-1,1])disc(end,brass,.086,6,s*5.5,3,0);
  label(end,sign('PAKET  /  08',4),11,1.66,0,5.6,0);
  for(let i=-5;i<=5;i++)box(end,brass,.5,.015,.42,i,.03,0);
  bike=cockpit();
}
const green=(t,j)=>wrap(t+j*2.35,12);
function reset(){
  d=x=side=tilt=lean=extra=hit=nextTick=0;clock=26;speed=4.8;
  for(const a of cars){a.d=a.start;a.speed=a.v;a.passed=false}
}
function moveCars(dt,t){
  for(const car of cars){
    if(car.v){
      let brake=false;
      for(let j=0;j<crossings.length;j++){
        const gap=crossings[j]-car.d;
        if(gap>3.9&&gap<8.8&&green(t,j)>6.6)brake=true;
      }
      car.speed=damp(car.speed,brake?0:car.v,3.9,dt);
      car.d+=car.speed*dt;
    }
    if(abs(d-car.d)>3)continue;
    const sep=abs(x-car.lane);
    if(abs(d-car.d)<2.24&&sep<1.265){hit=.001;impact(.49,.08);sound(149,29,.46,.54,'sine');sound(1460,80,.53,.74);break}
    if(!car.passed&&d-car.d>2.25){
      car.passed=true;
      if(sep<2.32){
        clock+=1.2;extra++;
        flash('+1,2 s',.82);
        sound(447,754,.21,.115,'sine');sound(676,940,.24,.14,'sine',.083);
      }
    }
  }
}
function tick(dt,t){
  if(hit>0){
    hit+=dt;
    if(hit>.72)finish(false,'Zu eng','Nach '+floor(d)+' Metern hast du ein Auto gestreift. Halte mit dem Lenker etwas mehr Abstand.');
    return;
  }
  clock-=dt;
  const input=axes();
  if(held('Space'))input.y=-1;
  speed=clamp(speed+(input.y>0?input.y*4.44:input.y<0?input.y*8.9:-1.02)*dt,0,15.8);
  const bend=road.curve(d)*speed*speed;
  side=damp(side,input.x*min(5.1,speed*.62)-bend*.149,6,dt);
  x=clamp(x+side*dt,-width(d)+.44,width(d)-.44);
  lean=damp(lean,-.029*bend-input.x*.144,5,dt);
  tilt=damp(tilt,input.x-bend*.045,7.1,dt);
  d+=speed*dt;
  moveCars(dt,t);
  if(hit>0)return;
  if(d>119&&d<140&&speed>4)moment('altstadt',.07);
  ambience(171+speed*81,min(.59,speed*.037),51+speed*4.1,speed*.002);
  if(speed>.4&&(nextTick-=speed*dt)<0){
    const old=d>=128;
    sound(old?312:1400,old?112:720,.094,old?.18:.046);
    nextTick=old?.76:1.64;
  }
  if(d>=goal&&clock>0)finish(true,'Zugestellt','Paket 08 ist da. Noch '+clock.toFixed(1).replace('.',',')+' Sekunden übrig.','Knapp überholt   ·   '+extra+' Mal');
  else if(clock<=0)finish(false,'Zu spät','Noch '+Math.ceil(goal-d)+' Meter bis zur Übergabe. Für jeden knappen Pass gibt es 1,2 Sekunden.');
}
function draw(dt,t){
  for(const car of cars){
    car.body.visible=car.d>d-6&&car.d<d+126;
    if(car.body.visible)road.place(car.body,car.d,car.lane);
  }
  for(const {lens,halo,i,j} of lights){
    const s=green(t,j);const on=s<6.6?2:s<7.7?1:0;
    halo.visible=on===i&&abs(d-crossings[j])<90;
    lens.material.color.set(on===i?[0xff2914,0xffbc22,0x15fe8c][i]:0x282634);
  }
  for(const ped of walkers){
    ped.root.visible=ped.z>d-4&&ped.z<d+69;
    if(!ped.root.visible)continue;
    const a=ped.t+t*1.42;
    ped.pose(vec(.024*sin(a),.932+.012*cos(a),0),.087,.026*sin(a),.14*cos(a*.41),s=>[
      vec(.118*s,.5,.093),vec(.16*s,.068,.054*s),vec(.244*s,1.121,.032),vec(.21*s,.846,.16+.091*cos(a)*s)
    ],.63*sin(a*.64));
  }
  for(const {z,bloom} of streetLamps)bloom.visible=z>d-6&&z<d+66;
  const rough=d>128?.015:.004;
  const bounce=sin(d*3.1)*.008+rough*sin(d*7.9);
  const at=road.point(d,x,1.64+bounce-.41*hit);
  const aim=road.point(d+9+speed*.38,x+side*.29,1.34);
  light.follow(at.x,0,at.z);
  const fov=69+speed*.54+(camera.aspect<1?8:0);
  view(at,aim,fov,dt,14,lean*.47+hit*.39);
  bike.move({turn:tilt,tilt:sin(d*.95)*.014,dy:bounce*.34,t,vibe:rough*.17,z:-speed*.0018,fov});
  bike.show(speed);
  const turn=turns.find(([start,end])=>start-d<max(24,speed*3)&&d<end-6);
  if(d>goal-30)guide('Paket 08 · Übergabe',0);
  else if(turn){
    const [start,,delta]=turn;
    const direction=delta>0?'Rechts':'Links';
    guide(direction+(start-d>max(1,speed*.23)?' in '+Math.ceil(start-d)+' m':''),Math.sign(delta)*1.25);
  }else guide('');
  setText('#time',max(0,clock).toFixed(1).replace('.',',')+' s');setText('#left',max(0,Math.ceil(goal-d))+' m');setText('#bonus',extra);
  $('#time').style.color=clock<6?'#ff8c63':'';
}
import {race} from './rennen.js';
import {bikeGhost} from './zweirad.js';
const duo=race({
  rule:'Die Zustellung mit der meisten Restzeit gewinnt. Geht beiden die Zeit aus oder kracht es, zählt die Strecke.',
  read:()=>[floor(d),d,x,lean,max(0,clock)],rank:(v,won)=>won?1000+v[4]:v[0],
  show:v=>v[0]+' m · '+v[4].toFixed(1)+' s',source:()=>bikeGhost(),size:2,
  locate(o,[m,at,lane,roll]){road.place(o,at,lane,.032);o.rotateZ(roll);return at-d}
});
run({duo,id:'kurierschicht',title:'Kurier\nschicht',over:'NYC   /   Paket 08',text:'354 Meter bis zur Übergabe. Bleib zwischen den Autos. Jeder knappe Pass schenkt dir 1,2 Sekunden.',aside:'Am großen Leuchtschild rechts ins Kopfsteinpflaster.',start:'Losfahren',
  controls:[['↑','Treten'],['← →','Lenken'],['↓ / Leertaste','Bremsen'],['Maus ziehen','Steuern und beschleunigen']],
  phone:'Links nach oben ziehen zum Treten, seitlich zum Lenken. Rechts bremsen.',
  actions:[['Space','Bremse','␣']],mouseAxis:true,victory:'Schicht geschafft',loss:'Lieferung abgebrochen',setup,reset,tick,draw});
