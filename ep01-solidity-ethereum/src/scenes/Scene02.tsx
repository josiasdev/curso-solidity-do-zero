import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background, Caption, Card, Ruler, SceneLabel, fontMono, fontTitle} from '../components/Primitives';
import {COLORS} from '../theme';

export const Scene02: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config:{damping:200}});
  return (
    <Background>
      <SceneLabel number="02" label="O QUE É SOLIDITY" />
      <Ruler />
      <AbsoluteFill style={{padding:'150px 110px 140px 110px'}}>
        <div style={{opacity:enter, transform:`translateY(${interpolate(enter,[0,1],[20,0])}px)`, marginBottom:34}}>
          <div style={{fontFamily:fontTitle, fontWeight:700, fontSize:52, color:COLORS.text}}>
            A linguagem dos <span style={{color:COLORS.accent}}>smart contracts</span>
          </div>
          <div style={{fontFamily:fontMono, fontSize:20, color:COLORS.textMuted, marginTop:12}}>
            familiar para quem já vem de JavaScript / TypeScript / Java
          </div>
        </div>
        <div style={{display:'flex', gap:34, marginTop:10}}>
          <Card title="Orientada a Objetos" delay={8} width={500} items={['contract','herança','interfaces','modifiers']} />
          <Card title="Fortemente Tipada" delay={18} width={500} items={['uint256','address','bool','string','mapping']} />
          <Card title="Compilada para a EVM" delay={28} width={500} items={['solc','Bytecode','ABI','deploy on-chain']} />
        </div>
        <div style={{marginTop:30, opacity:spring({frame:frame-40,fps,config:{damping:200}}), fontFamily:fontMono, fontSize:18, color:COLORS.textMuted, textAlign:'center'}}>
          Ethereum <span style={{color:COLORS.accent}}>|</span> redes compatíveis com EVM <span style={{color:COLORS.accent}}>|</span> ecossistema maduro
        </div>
      </AbsoluteFill>
      <Caption text="Solidity: orientada a objetos, fortemente tipada e compilada para a EVM." highlights={["Solidity","EVM","tipada","objetos"]} />
    </Background>
  );
};
