import React from 'react';
import {AbsoluteFill, Audio, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';

type Props = {title:string; subtitle:string; fact:string; scenes:string[]; accent?:string; audioFile?:string; language?:'es'|'en'};

const Background: React.FC<{accent:string}> = ({accent}) => {
  const frame=useCurrentFrame();
  const drift=Math.sin(frame/38)*22;
  return <AbsoluteFill style={{background:'linear-gradient(160deg,#071426 0%,#102C4A 55%,#071426 100%)',overflow:'hidden'}}>
    <div style={{position:'absolute',width:620,height:620,borderRadius:'50%',border:`2px solid ${accent}22`,left:-190+drift,top:250}}/>
    <div style={{position:'absolute',width:440,height:440,borderRadius:'50%',border:`2px solid ${accent}33`,right:-170-drift,top:980}}/>
    {Array.from({length:34},(_,i)=><div key={i} style={{position:'absolute',width:3+(i%3),height:3+(i%3),borderRadius:9,background:'#FFF',opacity:.25+(i%4)*.1,left:`${(i*37)%100}%`,top:`${(i*61)%100}%`}}/>)}
  </AbsoluteFill>;
};

const Intro: React.FC<Props> = ({title,subtitle,accent}) => {
  const frame=useCurrentFrame();
  const opacity=interpolate(frame,[0,18,80,105],[0,1,1,0],{extrapolateRight:'clamp'});
  const y=interpolate(frame,[0,25],[50,0],{extrapolateRight:'clamp'});
  return <AbsoluteFill style={{justifyContent:'center',alignItems:'center',padding:90,opacity}}>
    <div style={{color:accent,fontSize:30,fontWeight:800,letterSpacing:8,marginBottom:34}}>DATOSDIARIOS</div>
    <div style={{color:'white',fontSize:76,fontWeight:900,lineHeight:1.08,textAlign:'center',transform:`translateY(${y}px)`}}>{title}</div>
    <div style={{color:'#B9D3E8',fontSize:32,textAlign:'center',marginTop:34}}>{subtitle}</div>
  </AbsoluteFill>;
};

const Scene: React.FC<{text:string;index:number;accent:string;language:'es'|'en'}> = ({text,index,accent,language}) => {
  const frame=useCurrentFrame();
  const progress=interpolate(frame,[0,18],[0,1],{extrapolateRight:'clamp'});
  const scale=interpolate(frame,[0,90],[.92,1.04],{extrapolateRight:'clamp'});
  const icons=['☀','✦','◉','✧'];
  return <AbsoluteFill style={{justifyContent:'center',alignItems:'center',padding:92}}>
    <div style={{fontSize:150,color:accent,transform:`scale(${scale})`,marginBottom:65,textShadow:`0 0 55px ${accent}66`}}>{icons[index%icons.length]}</div>
    <div style={{color:'#8BCDF1',fontSize:26,fontWeight:800,letterSpacing:5,marginBottom:26}}>{language==='es'?'DATO':'FACT'} {String(index+1).padStart(2,'0')}</div>
    <div style={{color:'white',fontSize:52,fontWeight:750,lineHeight:1.2,textAlign:'center',opacity:progress}}>{text}</div>
    <div style={{position:'absolute',bottom:170,left:100,right:100,height:7,background:'#FFFFFF22',borderRadius:20}}>
      <div style={{height:7,width:`${progress*100}%`,background:accent,borderRadius:20}}/>
    </div>
    <div style={{position:'absolute',bottom:95,color:'#9BB5CC',fontSize:23,letterSpacing:4}}>{language==='es'?'CIENCIA · HISTORIA · CURIOSIDADES':'SCIENCE · HISTORY · CURIOSITIES'}</div>
  </AbsoluteFill>;
};

const Outro: React.FC<{fact:string;accent:string;language:'es'|'en'}> = ({fact,accent,language}) => {
  const opacity=interpolate(useCurrentFrame(),[0,18],[0,1],{extrapolateRight:'clamp'});
  return <AbsoluteFill style={{justifyContent:'center',alignItems:'center',padding:90,opacity}}>
    <div style={{fontSize:28,color:accent,fontWeight:900,letterSpacing:7,marginBottom:40}}>{language==='es'?'QUÉDATE CON ESTE DATO':'REMEMBER THIS FACT'}</div>
    <div style={{fontSize:58,color:'white',fontWeight:850,textAlign:'center',lineHeight:1.18}}>{fact}</div>
    <div style={{fontSize:30,color:'#A9C6DE',marginTop:70}}>{language==='es'?'Síguenos para descubrir más':'Follow for more facts'}</div>
  </AbsoluteFill>;
};

export const DatosDiariosVideo: React.FC<Props> = ({title,subtitle,fact,scenes,accent='#72D6FF',audioFile,language='es'}) => {
  const intro=105, sceneDuration=165, outro=135;
  return <AbsoluteFill style={{fontFamily:'Arial, sans-serif'}}>
    <Background accent={accent}/>
    {audioFile ? <Audio src={staticFile(audioFile)} /> : null}
    <Sequence from={0} durationInFrames={intro}><Intro title={title} subtitle={subtitle} accent={accent}/></Sequence>
    {scenes.slice(0,4).map((scene,index)=><Sequence key={index} from={intro+index*sceneDuration} durationInFrames={sceneDuration}>
      <Scene text={scene} index={index} accent={accent} language={language}/>
    </Sequence>)}
    <Sequence from={intro+4*sceneDuration} durationInFrames={outro}><Outro fact={fact} accent={accent} language={language}/></Sequence>
  </AbsoluteFill>;
};