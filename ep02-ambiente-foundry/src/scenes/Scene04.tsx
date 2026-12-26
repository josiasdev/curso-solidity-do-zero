import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background, Caption, Ruler, SceneLabel, fontMono, fontTitle} from '../components/Primitives';
import {COLORS} from '../theme';

const tree = [
  {name:'meu-primeiro-contrato/', note:'', indent:0, root:true},
  {name:'├── src/', note:'# seus contratos (.sol)', indent:0},
  {name:'├── test/', note:'# testes automatizados (.t.sol)', indent:0},
  {name:'├── script/', note:'# scripts de deploy (.s.sol)', indent:0},
  {name:'├── lib/', note:'# dependências (forge-std)', indent:0},
  {name:'└── foundry.toml', note:'# configurações do projeto', indent:0},
];

export const Scene04: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame,fps,config:{damping:200}});
  const active = Math.min(tree.length-1, Math.floor(interpolate(frame, [20, 260], [0, tree.length], {extrapolateLeft:'clamp', extrapolateRight:'clamp'})));
  return (
    <Background>
      <SceneLabel number="04" label="ESTRUTURA DO PROJETO" />
      <Ruler />
      <AbsoluteFill style={{padding:'150px 130px 140px 130px', flexDirection:'row', gap:50, alignItems:'flex-start'}}>
        <div style={{flex:1, opacity:enter}}>
          <div style={{fontFamily:fontTitle, fontWeight:700, fontSize:48, color:COLORS.text, marginBottom:14}}>
            Organização <span style={{color:COLORS.accent}}>limpa</span> desde o início
          </div>
          <div style={{fontFamily:fontMono, fontSize:18, color:COLORS.textMuted, marginBottom:30}}>estrutura gerada pelo <span style={{color:COLORS.accent}}>forge init</span></div>

          <div style={{background:'rgba(15,23,42,0.85)', border:`1px solid ${COLORS.cardBorder}`, borderRadius:16, padding:'28px 30px'}}>
            {tree.map((row,i)=>{
              const on = i===active;
              return (
                <div key={i} style={{display:'flex', gap:18, padding:'10px 12px', borderRadius:8, background:on?'rgba(20,184,166,0.08)':'transparent', borderLeft:on?`3px solid ${COLORS.accent}`:'3px solid transparent'}}>
                  <span style={{fontFamily:fontMono, fontSize:22, color: row.root? COLORS.accent : (on?COLORS.text:'#cbd5e1'), minWidth:340, whiteSpace:'pre'}}>{row.name}</span>
                  <span style={{fontFamily:fontMono, fontSize:18, color:on?COLORS.accent:'#64748b'}}>{row.note}</span>
                </div>
              );
            })}
          </div>
        </div>

        <div style={{width:420, paddingTop:70}}>
          {[
            {k:'src/', v:'Contratos inteligentes (.sol)'},
            {k:'test/', v:'Testes unitários (.t.sol)'},
            {k:'script/', v:'Roteiros de deploy (.s.sol)'},
          ].map((b,i)=>{
            const e=spring({frame:frame-20-i*10,fps,config:{damping:200}});
            return (
              <div key={i} style={{marginBottom:16, padding:'18px 20px', background:COLORS.card, border:`1px solid ${COLORS.cardBorder}`, borderRadius:12, opacity:e, transform:`translateY(${interpolate(e,[0,1],[16,0])}px)`}}>
                <div style={{fontFamily:fontMono, fontSize:18, color:COLORS.accent, marginBottom:6}}>{b.k}</div>
                <div style={{fontFamily:fontTitle, fontSize:18, color:COLORS.textMuted}}>{b.v}</div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
      <Caption text="src, test, script, lib e foundry.toml: projeto organizado desde o início." highlights={["src","test","script","lib","foundry.toml"]} />
    </Background>
  );
};
