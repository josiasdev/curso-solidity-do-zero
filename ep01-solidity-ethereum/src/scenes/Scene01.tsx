import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background, Caption, Ruler, SceneLabel, fontMono, fontTitle} from '../components/Primitives';
import {COLORS} from '../theme';

export const Scene01: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config:{damping:200}});
  const lineW = interpolate(spring({frame: frame-10, fps, config:{damping:200}}), [0,1], [0,620]);
  const term = spring({frame: frame-25, fps, config:{damping:200}});
  return (
    <Background>
      <SceneLabel number="01" label="GANCHO" />
      <Ruler />
      <AbsoluteFill style={{justifyContent:'center', alignItems:'center'}}>
        <div style={{textAlign:'center', marginTop:-60}}>
          <div style={{display:'inline-block', padding:'10px 18px', border:`1px solid ${COLORS.accentBorder}`, background:COLORS.accentGlow, borderRadius:8, fontFamily:fontMono, color:COLORS.accent, fontSize:18, letterSpacing:3, marginBottom:26, opacity:enter}}>
            PLAYLIST SOLIDITY · EP. 01
          </div>
          <div style={{fontFamily:fontTitle, fontWeight:700, fontSize:86, color:COLORS.text, opacity:enter, transform:`translateY(${interpolate(enter,[0,1],[30,0])}px)`, lineHeight:1.1}}>
            Solidity na<br/><span style={{color:COLORS.accent}}>Blockchain Ethereum</span>
          </div>
          <div style={{height:4, width:lineW, backgroundColor:COLORS.accent, margin:'30px auto 0', borderRadius:4, boxShadow:'0 0 24px rgba(20,184,166,0.6)'}} />
          <div style={{marginTop:34, opacity:term, transform:`translateY(${interpolate(term,[0,1],[15,0])}px)`, display:'inline-flex', gap:18, alignItems:'center', padding:'16px 28px', background:'rgba(15,23,42,0.7)', border:`1px solid ${COLORS.cardBorder}`, borderRadius:12, fontFamily:fontMono, fontSize:24}}>
            <span style={{color:COLORS.textMuted}}>Contrato</span>
            <span style={{color:COLORS.accent}}>→</span>
            <span style={{color:COLORS.textMuted}}>Bytecode</span>
            <span style={{color:COLORS.accent}}>→</span>
            <span style={{color:COLORS.accent}}>EVM</span>
          </div>
        </div>
      </AbsoluteFill>
      <Caption text="Tudo começa com Solidity: entenda como funciona e escreva seu primeiro smart contract." highlights={["Solidity","smart","contract"]} />
    </Background>
  );
};
