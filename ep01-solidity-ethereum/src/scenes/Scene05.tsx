import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background, Caption, Ruler, SceneLabel, fontMono, fontTitle} from '../components/Primitives';
import {COLORS} from '../theme';

export const Scene05: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e1 = spring({frame, fps, config:{damping:200}});
  const e2 = spring({frame: frame-12, fps, config:{damping:200}});
  const e3 = spring({frame: frame-30, fps, config:{damping:200}});
  return (
    <Background>
      <SceneLabel number="05" label="GAS E IMUTABILIDADE" />
      <Ruler />
      <AbsoluteFill style={{padding:'150px 130px 150px 130px'}}>
        <div style={{opacity:e1, marginBottom:36}}>
          <div style={{fontFamily:fontTitle, fontWeight:700, fontSize:50, color:COLORS.text}}>Ler é grátis. <span style={{color:COLORS.accent}}>Escrever custa gas.</span></div>
          <div style={{fontFamily:fontMono, fontSize:18, color:COLORS.textMuted, marginTop:10}}>e depois do deploy, não tem "ctrl+z"</div>
        </div>

        <div style={{display:'flex', gap:36}}>
          <div style={{flex:1, padding:'32px', background:COLORS.card, border:`1px solid ${COLORS.cardBorder}`, borderRadius:16, opacity:e1, transform:`translateY(${interpolate(e1,[0,1],[20,0])}px)`}}>
            <div style={{display:'inline-block', padding:'8px 14px', background:'rgba(20,184,166,0.10)', border:`1px solid ${COLORS.accentBorder}`, borderRadius:8, fontFamily:fontMono, color:COLORS.accent, fontSize:14, marginBottom:18}}>LEITURA (view)</div>
            <div style={{fontFamily:fontMono, fontSize:28, color:COLORS.text, marginBottom:12}}>count()</div>
            <div style={{fontFamily:fontTitle, fontSize:20, color:COLORS.textMuted, lineHeight:1.6}}>Consulta o estado do contrato. Não altera nada na blockchain.</div>
            <div style={{marginTop:22, fontFamily:fontMono, fontSize:18, color:'#4ade80'}}>Custo: 0 gas (call)</div>
          </div>

          <div style={{flex:1, padding:'32px', background:COLORS.card, border:`1px solid ${COLORS.cardBorder}`, borderRadius:16, opacity:e2, transform:`translateY(${interpolate(e2,[0,1],[20,0])}px)`}}>
            <div style={{display:'inline-block', padding:'8px 14px', background:'rgba(251,191,36,0.10)', border:'1px solid rgba(251,191,36,0.25)', borderRadius:8, fontFamily:fontMono, color:'#fbbf24', fontSize:14, marginBottom:18}}>ESCRITA (transação)</div>
            <div style={{fontFamily:fontMono, fontSize:28, color:COLORS.text, marginBottom:12}}>increment()</div>
            <div style={{fontFamily:fontTitle, fontSize:20, color:COLORS.textMuted, lineHeight:1.6}}>Altera o estado on-chain. Validadores executam e cobram pela computação.</div>
            <div style={{marginTop:22, fontFamily:fontMono, fontSize:18, color:'#fbbf24'}}>Custo: gas (taxa de rede)</div>
          </div>
        </div>

        <div style={{marginTop:28, padding:'20px 24px', background:'rgba(20,184,166,0.06)', border:`1px solid ${COLORS.accentBorder}`, borderRadius:12, opacity:e3, display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <div style={{fontFamily:fontTitle, fontSize:20, color:COLORS.text}}>
            <span style={{color:COLORS.accent, fontFamily:fontMono}}>|</span> Depois do deploy, o código é imutável — teste sempre antes.
          </div>
          <div style={{display:'flex', gap:10}}>
            {['Foundry','Hardhat'].map(t => (
              <span key={t} style={{fontFamily:fontMono, fontSize:14, color:COLORS.accent, padding:'8px 12px', background:COLORS.accentGlow, border:`1px solid ${COLORS.accentBorder}`, borderRadius:8}}>{t}</span>
            ))}
          </div>
        </div>
      </AbsoluteFill>
      <Caption text="Leitura é grátis; escrita consome gas. Depois do deploy, o código é imutável — teste antes." highlights={["gas","imutável","deploy","Foundry"]} />
    </Background>
  );
};
