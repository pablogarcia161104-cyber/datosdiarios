import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';

type Props = {title:string; subtitle:string; fact:string; scenes:string[]; accent?:string; audioFile?:string; language?:'es'|'en'};

const palettes = [
  {sky:['#72C9F5','#D9F2FF'], ground:'#70A96B', hill:'#4E8B69', glow:'#FFE7A0'},
  {sky:['#F4A96C','#FFE5B8'], ground:'#9B9A62', hill:'#687C68', glow:'#FFE3A0'},
  {sky:['#233C69','#779BC4'], ground:'#315C68', hill:'#274B59', glow:'#A9DFFF'},
  {sky:['#8A9CE2','#E7C7E9'], ground:'#668D88', hill:'#486D72', glow:'#FFE4C8'},
];

const Cloud: React.FC<{x:number;y:number;s:number;speed:number}> = ({x,y,s,speed}) => {
  const f=useCurrentFrame();
  return <g transform={`translate(${x+((f*speed)%1500)-100} ${y}) scale(${s})`} opacity=".9">
    <ellipse cx="0" cy="18" rx="58" ry="22" fill="#fff" opacity=".8"/>
    <circle cx="-28" cy="7" r="27" fill="#fff"/><circle cx="4" cy="-7" r="34" fill="#fff"/><circle cx="35" cy="10" r="25" fill="#fff"/>
  </g>;
};

const Character: React.FC<{frame:number;accent:string; mood:number}> = ({frame,accent,mood}) => {
  const bob=Math.sin(frame/8)*9;
  const swing=Math.sin(frame/7)*18;
  return <svg viewBox="0 0 360 500" width="100%" height="100%" style={{overflow:'visible',filter:'drop-shadow(0 22px 18px #18344A55)'}}>
    <defs>
      <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#FFE0BD"/><stop offset="1" stopColor="#D99A70"/></linearGradient>
      <linearGradient id="shirt" x1="0" y1="0" x2="1" y2="1"><stop stopColor={accent}/><stop offset="1" stopColor="#315D9D"/></linearGradient>
      <linearGradient id="hair" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#4A2A22"/><stop offset="1" stopColor="#1B1822"/></linearGradient>
    </defs>
    <g transform={`translate(0 ${bob})`}>
      <path d={`M142 360 Q115 405 112 466`} stroke="#26364D" strokeWidth="30" strokeLinecap="round" fill="none" transform={`rotate(${swing/3} 142 360)`}/>
      <path d={`M218 360 Q247 410 252 466`} stroke="#26364D" strokeWidth="30" strokeLinecap="round" fill="none" transform={`rotate(${-swing/3} 218 360)`}/>
      <ellipse cx="105" cy="472" rx="39" ry="17" fill="#F4F0E9"/><ellipse cx="258" cy="472" rx="39" ry="17" fill="#F4F0E9"/>
      <path d={`M130 218 Q180 195 230 218 L250 370 Q180 402 110 370 Z`} fill="url(#shirt)" stroke="#FFFFFF" strokeOpacity=".35" strokeWidth="4"/>
      <path d="M126 238 Q76 270 82 330" stroke="url(#skin)" strokeWidth="28" strokeLinecap="round" fill="none" transform={`rotate(${swing} 126 238)`}/>
      <path d="M234 238 Q286 270 278 330" stroke="url(#skin)" strokeWidth="28" strokeLinecap="round" fill="none" transform={`rotate(${-swing} 234 238)`}/>
      <circle cx="80" cy="333" r="15" fill="url(#skin)"/><circle cx="280" cy="333" r="15" fill="url(#skin)"/>
      <rect x="158" y="185" width="44" height="48" rx="18" fill="url(#skin)"/>
      <ellipse cx="180" cy="119" rx="82" ry="91" fill="url(#skin)" stroke="#C88968" strokeWidth="3"/>
      <path d="M99 117 Q88 30 166 24 Q250 10 263 93 Q231 64 207 73 Q164 42 125 99 L112 145 Z" fill="url(#hair)"/>
      <path d="M105 105 Q112 40 170 37 Q218 31 246 69" stroke="#745045" strokeWidth="8" fill="none" opacity=".5"/>
      <ellipse cx="150" cy="126" rx="9" ry="13" fill="#2C3040"/><ellipse cx="211" cy="126" rx="9" ry="13" fill="#2C3040"/>
      <circle cx="153" cy="121" r="3" fill="white"/><circle cx="214" cy="121" r="3" fill="white"/>
      <path d={mood%2===0?"M155 164 Q181 188 208 163":"M155 165 Q181 150 208 165"} stroke="#9D4F4C" strokeWidth="6" strokeLinecap="round" fill="none"/>
      <ellipse cx="126" cy="151" rx="15" ry="8" fill="#E88D83" opacity=".45"/><ellipse cx="232" cy="151" rx="15" ry="8" fill="#E88D83" opacity=".45"/>
    </g>
  </svg>;
};

const World: React.FC<{accent:string;scene:number}> = ({accent,scene}) => {
  const f=useCurrentFrame();
  const p=palettes[scene%palettes.length];
  const drift=Math.sin(f/45)*28;
  return <AbsoluteFill style={{overflow:'hidden',background:`linear-gradient(180deg,${p.sky[0]},${p.sky[1]})`}}>
    <div style={{position:'absolute',width:280,height:280,borderRadius:'50%',right:100+drift,top:170,background:`radial-gradient(circle,${p.glow} 0%,#FFE8A077 48%,transparent 72%)`}}/>
    <div style={{position:'absolute',width:150,height:150,borderRadius:'50%',right:165+drift,top:235,background:p.glow,boxShadow:'0 0 70px #FFF5C9'}}/>
    <svg viewBox="0 0 1080 1920" preserveAspectRatio="xMidYMid slice" style={{position:'absolute',width:'100%',height:'100%'}}>
      <Cloud x={-150} y={430} s={1.2} speed={.28}/><Cloud x={480} y={620} s={.85} speed={.18}/><Cloud x={-220} y={880} s={1.1} speed={.13}/>
      <path d={`M0 1120 Q250 ${900+drift} 520 1110 T1080 1050 L1080 1920 L0 1920Z`} fill={p.hill}/>
      <path d="M0 1310 Q300 1190 560 1300 T1080 1220 L1080 1920 L0 1920Z" fill={p.ground}/>
      <path d="M0 1550 Q320 1450 600 1540 T1080 1480 L1080 1920 L0 1920Z" fill="#244B42" opacity=".18"/>
      {Array.from({length:9},(_,i)=><g key={i} transform={`translate(${i*155-30+Math.sin(f/50+i)*14} ${1160+(i%3)*115})`}>
        <rect x="0" y="0" width="18" height="125" rx="8" fill="#654A39"/><circle cx="9" cy="-24" r="58" fill={i%2?'#3E8060':'#4D916B'}/><circle cx="-20" cy="-2" r="35" fill="#6BA477"/>
      </g>)}
    </svg>
    <div style={{position:'absolute',inset:0,background:'linear-gradient(180deg,transparent 58%,#112B2B33 100%)'}}/>
    <div style={{position:'absolute',top:100,left:55,color:'#FFFFFF',fontSize:24,fontWeight:900,letterSpacing:6,textShadow:'0 3px 12px #16354B66'}}>DATOSDIARIOS</div>
    <div style={{position:'absolute',top:145,left:55,width:90,height:7,borderRadius:8,background:accent}}/>
  </AbsoluteFill>;
};

const Intro: React.FC<Props> = ({title,subtitle,accent}) => {
  const f=useCurrentFrame();
  const opacity=interpolate(f,[0,14,76,105],[0,1,1,0],{extrapolateRight:'clamp'});
  const scale=interpolate(f,[0,25],[.82,1],{extrapolateRight:'clamp'});
  return <AbsoluteFill style={{justifyContent:'flex-start',alignItems:'center',padding:'320px 72px 0',opacity}}>
    <div style={{fontSize:64,fontWeight:950,lineHeight:1.04,textAlign:'center',color:'#17314A',textShadow:'0 3px 0 #FFFFFF88',transform:`scale(${scale})`}}>{title}</div>
    <div style={{fontSize:30,fontWeight:700,color:'#294F68',textAlign:'center',marginTop:28}}>{subtitle}</div>
    <div style={{width:300,height:8,background:accent,borderRadius:20,marginTop:34,boxShadow:`0 5px 20px ${accent}88`}}/>
  </AbsoluteFill>;
};

const Scene: React.FC<{text:string;index:number;accent:string;language:'es'|'en'}> = ({text,index,accent,language}) => {
  const f=useCurrentFrame();
  const rise=interpolate(f,[0,25],[80,0],{extrapolateRight:'clamp'});
  const fade=interpolate(f,[0,12],[0,1],{extrapolateRight:'clamp'});
  const sway=Math.sin(f/13)*5;
  return <AbsoluteFill>
    <div style={{position:'absolute',left:-30,bottom:330,width:510,height:740,transform:`translateY(${sway}px) rotate(-2deg)`}}>
      <Character frame={f} accent={accent} mood={index}/>
    </div>
    <div style={{position:'absolute',right:52,top:570,width:420,height:520,borderRadius:42,background:'linear-gradient(145deg,#FFFFFFE8,#DCEBF2D9)',boxShadow:'0 25px 65px #18364B44',border:'2px solid #FFFFFFAA',padding:38,display:'flex',flexDirection:'column',justifyContent:'center',opacity:fade,transform:`translateY(${rise}px)`}}>
      <div style={{fontSize:22,fontWeight:900,letterSpacing:4,color:'#477D9A',marginBottom:24}}>{language==='es'?'DATO':'FACT'} 0{index+1}</div>
      <div style={{fontSize:38,fontWeight:850,lineHeight:1.18,color:'#17314A'}}>{text}</div>
      <div style={{width:90,height:8,background:accent,borderRadius:12,marginTop:28}}/>
    </div>
    <div style={{position:'absolute',bottom:205,left:65,right:65,height:9,background:'#FFFFFF77',borderRadius:20,overflow:'hidden'}}>
      <div style={{height:'100%',width:`${interpolate(f,[0,165],[0,100],{extrapolateRight:'clamp'})}%`,background:accent,borderRadius:20}}/>
    </div>
  </AbsoluteFill>;
};

const Outro: React.FC<{fact:string;accent:string;language:'es'|'en'}> = ({fact,accent,language}) => {
  const f=useCurrentFrame();
  const opacity=interpolate(f,[0,15],[0,1],{extrapolateRight:'clamp'});
  return <AbsoluteFill style={{opacity}}>
    <div style={{position:'absolute',left:160,right:70,top:430,bottom:430,borderRadius:54,background:'linear-gradient(145deg,#FFFFFFF0,#DCEBF2E8)',boxShadow:'0 25px 65px #18364B44',padding:54,display:'flex',flexDirection:'column',justifyContent:'center'}}>
      <div style={{fontSize:25,color:'#477D9A',fontWeight:900,letterSpacing:5,marginBottom:32}}>{language==='es'?'¡QUÉ CURIOSO!':'DID YOU KNOW?'}</div>
      <div style={{fontSize:54,color:'#17314A',fontWeight:900,lineHeight:1.14}}>{fact}</div>
      <div style={{fontSize:29,color:'#426A80',fontWeight:700,marginTop:48}}>{language==='es'?'Síguenos para descubrir más':'Follow for more facts'}</div>
      <div style={{height:10,width:160,background:accent,borderRadius:20,marginTop:30}}/>
    </div>
    <div style={{position:'absolute',left:0,bottom:250,width:390,height:560}}><Character frame={f} accent={accent} mood={0}/></div>
  </AbsoluteFill>;
};

export const DatosDiariosVideo: React.FC<Props> = ({title,subtitle,fact,scenes,accent='#72D6FF',audioFile,language='es'}) => {
  const intro=105, sceneDuration=165, outro=135;
  return <AbsoluteFill style={{fontFamily:'Arial, sans-serif'}}>
    <World accent={accent} scene={0}/>
    {audioFile ? <Audio src={staticFile(audioFile)} /> : null}
    <Sequence from={0} durationInFrames={intro}><Intro title={title} subtitle={subtitle} accent={accent}/></Sequence>
    {scenes.slice(0,4).map((scene,index)=><Sequence key={index} from={intro+index*sceneDuration} durationInFrames={sceneDuration}>
      <World accent={accent} scene={index}/>
      <Scene text={scene} index={index} accent={accent} language={language}/>
    </Sequence>)}
    <Sequence from={intro+4*sceneDuration} durationInFrames={outro}>
      <World accent={accent} scene={3}/>
      <Outro fact={fact} accent={accent} language={language}/>
    </Sequence>
  </AbsoluteFill>;
};