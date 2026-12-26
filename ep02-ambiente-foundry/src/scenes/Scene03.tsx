import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background, Caption, Ruler, SceneLabel, fontMono, fontTitle} from '../components/Primitives';
import {COLORS} from '../theme';

const Cmd: React.FC<{lines:string[]}> = ({lines}) => (
  <div style={{background:'rgba(15,23,42,0.75)', border:`1px solid ${COLORS.cardBorder}`, borderRadius:10, padding:'16px 18px'}}>
    {lines.map((l,i)=>(
      <div key={i} style={{fontFamily:fontMono, fontSize:18, color:'#e2e8f0', lineHeight:1.8}}>
        <span style={{color:COLORS.accent}}>$ </span>{l}
      </div>
    ))}
  </div>
);

export const Scene03: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame,fps,config:{damping:200}});
  const e2 = spring({frame:frame-12,fps,config:{damping:200}});
  const e3 = spring({frame:frame-30,fps,config:{damping:200}});
  return (
    <Background>
      <SceneLabel number="03" label="INSTALAÇÃO E INIT" />
      <Ruler />
      <AbsoluteFill style={{padding:'145px 100px 140px 110px'}}>
        <div style={{opacity:enter, marginBottom:28}}>
          <div style={{fontFamily:fontTitle, fontWeight:700, fontSize:48, color:COLORS.text}}>
            Instalação simples nas <span style={{color:COLORS.accent}}>3 plataformas</span>
          </div>
        </div>

        <div style={{display:'flex', flexDirection:'row', alignItems:'stretch', justifyContent:'center', width:'100%', gap:24}}>
          <div style={{flex:1, minWidth:0, minHeight:260, padding:'26px 26px', background:COLORS.card, border:`1px solid ${COLORS.cardBorder}`, borderRadius:16, opacity:enter, transform:`translateY(${interpolate(enter,[0,1],[20,0])}px)`, display:'flex', flexDirection:'column'}}>
            <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:18}}>
              <span style={{fontFamily:fontMono, fontSize:15, color:COLORS.accent, padding:'6px 10px', background:COLORS.accentGlow, border:`1px solid ${COLORS.accentBorder}`, borderRadius:8}}>Linux & macOS</span>
              <span style={{fontFamily:fontMono, fontSize:14, color:COLORS.textMuted}}>bash / zsh</span>
            </div>
            <Cmd lines={['curl -L https://foundry.paradigm.xyz | bash','foundryup']} />
          </div>

          <div style={{flex:1, minWidth:0, minHeight:260, padding:'26px 26px', background:COLORS.card, border:`1px solid ${COLORS.cardBorder}`, borderRadius:16, opacity:e2, transform:`translateY(${interpolate(e2,[0,1],[20,0])}px)`, display:'flex', flexDirection:'column'}}>
            <div style={{display:'flex', alignItems:'center', gap:12, marginBottom:18}}>
              <span style={{fontFamily:fontMono, fontSize:15, color:COLORS.accent, padding:'6px 10px', background:COLORS.accentGlow, border:`1px solid ${COLORS.accentBorder}`, borderRadius:8}}>Windows</span>
              <span style={{fontFamily:fontMono, fontSize:14, color:COLORS.textMuted}}>PowerShell ou WSL</span>
            </div>
            <Cmd lines={['irm https://foundry.paradigm.xyz | iex','foundryup']} />
            <div style={{marginTop:14, fontFamily:fontMono, fontSize:14, color:COLORS.textMuted}}>
              <span style={{color:COLORS.accent}}>|</span> Ou use WSL (Ubuntu) com os comandos do Linux
            </div>
          </div>
        </div>

        <div style={{marginTop:24, opacity:e3, transform:`translateY(${interpolate(e3,[0,1],[16,0])}px)`}}>
          <div style={{padding:'18px 24px', background:'rgba(15,23,42,0.8)', border:`1px solid ${COLORS.cardBorder}`, borderRadius:14}}>
            <div style={{fontFamily:fontMono, fontSize:14, color:COLORS.textMuted, marginBottom:8}}>Todas as plataformas — criar projeto</div>
            <div style={{fontFamily:fontMono, fontSize:22, color:'#e2e8f0'}}><span style={{color:COLORS.accent}}>$ </span>forge init meu-primeiro-contrato</div>
          </div>
          <div style={{marginTop:16, display:'inline-block', padding:'10px 16px', background:COLORS.accentGlow, border:`1px solid ${COLORS.accentBorder}`, borderRadius:8, fontFamily:fontMono, fontSize:15, color:COLORS.accent}}>
            Funciona no Linux, macOS e Windows
          </div>
        </div>
      </AbsoluteFill>
      <Caption text="Instale com foundryup (Linux/macOS/Windows) e crie o projeto com forge init." highlights={["foundryup","forge","init","Windows","Linux","macOS"]} />
    </Background>
  );
};
