import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background, Caption, Ruler, SceneLabel, fontMono, fontTitle} from '../components/Primitives';
import {COLORS} from '../theme';

const items = [
  'Foundry instalado (foundryup)',
  'forge / cast / anvil / chisel',
  'Estrutura: src / test / script',
  'Primeiro teste: forge test -vvv',
];

export const Scene06: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame,fps,config:{damping:200}});
  return (
    <Background>
      <SceneLabel number="06" label="RESUMO & PRÓXIMO VÍDEO" />
      <Ruler />
      <AbsoluteFill style={{padding:'150px 140px 150px 140px', flexDirection:'row', gap:60, alignItems:'center'}}>
        <div style={{flex:1}}>
          <div style={{fontFamily:fontMono, fontSize:18, color:COLORS.accent, marginBottom:14, opacity:enter}}>RESUMO DO EP. 02</div>
          <div style={{fontFamily:fontTitle, fontWeight:700, fontSize:50, color:COLORS.text, marginBottom:28, lineHeight:1.15}}>
            Ambiente pronto.<br/><span style={{color:COLORS.accent}}>Próximo: tipos e funções.</span>
          </div>
          <div style={{display:'flex', flexDirection:'column', gap:14}}>
            {items.map((t,i)=>{
              const e=spring({frame:frame-10-i*6, fps, config:{damping:200}});
              return (
                <div key={i} style={{opacity:e, transform:`translateX(${interpolate(e,[0,1],[20,0])}px)`, display:'flex', gap:14, alignItems:'center'}}>
                  <span style={{fontFamily:fontMono, color:COLORS.accent, fontSize:20}}>|</span>
                  <span style={{fontFamily:fontTitle, fontSize:24, color:COLORS.text}}>{t}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{width:520, padding:'36px', background:COLORS.card, border:`1px solid ${COLORS.cardBorder}`, borderRadius:20, opacity:spring({frame:frame-15,fps,config:{damping:200}})}}>
          <div style={{fontFamily:fontTitle, fontWeight:700, fontSize:44, color:COLORS.text, marginBottom:8}}>
            JosiasDev<span style={{color:COLORS.accent}}>Web3.0</span>
          </div>
          <div style={{fontFamily:fontMono, fontSize:16, color:COLORS.textMuted, marginBottom:24}}>@josiasdevweb3.0</div>
          <div style={{display:'flex', flexDirection:'column', gap:12}}>
            {['github.com/josiasdev','youtube.com/@josiasdevweb3.0'].map((l,i)=>(
              <div key={i} style={{padding:'14px 16px', background:'rgba(15,23,42,0.6)', border:'1px solid rgba(51,65,85,0.8)', borderRadius:10, fontFamily:fontMono, fontSize:16, color:COLORS.textMuted}}>
                <span style={{color:COLORS.accent}}>|</span> {l}
              </div>
            ))}
          </div>
          <div style={{marginTop:24, display:'inline-block', padding:'14px 24px', backgroundColor:COLORS.accent, color:'#042f2e', fontFamily:fontTitle, fontWeight:700, fontSize:20, borderRadius:12}}>
            Inscreva-se
          </div>
        </div>
      </AbsoluteFill>
      <Caption text="Ambiente pronto. Próximo: tipos, visibilidade e funções no Solidity. Bora pro código!" highlights={["Solidity","tipos","funções","código"]} />
    </Background>
  );
};
