import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background, Caption, Ruler, SceneLabel, fontMono, fontTitle} from '../components/Primitives';
import {COLORS} from '../theme';

const tools = [
  {name:'forge', desc:'compila, testa e faz deploy'},
  {name:'cast', desc:'interage com contratos via CLI'},
  {name:'anvil', desc:'blockchain local instantânea'},
  {name:'chisel', desc:'REPL interativo de Solidity'},
];

export const Scene02: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config:{damping:200}});
  return (
    <Background>
      <SceneLabel number="02" label="O QUE É FOUNDRY" />
      <Ruler />
      <AbsoluteFill style={{padding:'150px 100px 140px 110px'}}>
        <div style={{opacity:enter, transform:`translateY(${interpolate(enter,[0,1],[20,0])}px)`, marginBottom:34}}>
          <div style={{fontFamily:fontTitle, fontWeight:700, fontSize:52, color:COLORS.text}}>
            Toolkit <span style={{color:COLORS.accent}}>Foundry</span> para smart contracts
          </div>
          <div style={{fontFamily:fontMono, fontSize:20, color:COLORS.textMuted, marginTop:12}}>
            escrito em Rust · rápido · testes em Solidity
          </div>
        </div>

        <div style={{display:'flex', flexDirection:'row', alignItems:'stretch', justifyContent:'center', width:'100%', gap:20, marginTop:10}}>
          {tools.map((t,i)=>{
            const e = spring({frame: frame - 10 - i*8, fps, config:{damping:200}});
            return (
              <div key={t.name} style={{flex:1, minWidth:0, minHeight:240, padding:'30px 22px', background:COLORS.card, border:`1px solid ${COLORS.cardBorder}`, borderRadius:16, opacity:e, transform:`translateY(${interpolate(e,[0,1],[24,0])}px)`, display:'flex', flexDirection:'column', justifyContent:'center', alignItems:'center', textAlign:'center'}}>
                <div style={{fontFamily:fontMono, fontSize:34, color:COLORS.accent, fontWeight:600, marginBottom:16}}>{t.name}</div>
                <div style={{fontFamily:fontTitle, fontSize:20, color:COLORS.textMuted, lineHeight:1.5, maxWidth:260}}>{t.desc}</div>
              </div>
            );
          })}
        </div>

        <div style={{marginTop:30, opacity:spring({frame:frame-50,fps,config:{damping:200}}), fontFamily:fontMono, fontSize:18, color:COLORS.textMuted, textAlign:'center'}}>
          testes em Solidity <span style={{color:COLORS.accent}}>|</span> sem trocar para JavaScript <span style={{color:COLORS.accent}}>|</span> fluxo completo no terminal
        </div>
      </AbsoluteFill>
      <Caption text="Foundry: forge, cast, anvil e chisel — testes rápidos em Solidity." highlights={["Foundry","forge","cast","anvil","chisel","Solidity"]} />
    </Background>
  );
};
