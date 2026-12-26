import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background, Caption, Ruler, SceneLabel, fontMono, fontTitle} from '../components/Primitives';
import {COLORS} from '../theme';

const code = [
  '// SPDX-License-Identifier: MIT',
  'pragma solidity ^0.8.24;',
  '',
  'contract Counter {',
  '    uint256 public count;',
  '',
  '    function increment() public {',
  '        count += 1;',
  '    }',
  '}',
];

const notes = [
  'Licença do contrato (boa prática / compilador)',
  'Trava a versão do compilador (evita surpresas)',
  '',
  'Define o contrato (como uma "classe")',
  'Estado público: uint256 armazenado na blockchain',
  '',
  'Função pública: altera o estado (consome gas)',
  'Incrementa o contador em +1',
  '',
  'Fim do contrato',
];

export const Scene04: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const enter = spring({frame,fps,config:{damping:200}});
  const activeLine = Math.min(code.length-1, Math.floor(interpolate(frame, [30, durationInFrames-40], [0, code.length], {extrapolateLeft:'clamp', extrapolateRight:'clamp'})));
  return (
    <Background>
      <SceneLabel number="04" label="PRIMEIRO CONTRATO" />
      <Ruler />
      <AbsoluteFill style={{padding:'140px 100px 140px 110px', flexDirection:'row', gap:36, alignItems:'flex-start'}}>
        <div style={{width:760, opacity:enter}}>
          <div style={{backgroundColor:'rgba(15,23,42,0.85)', border:`1px solid ${COLORS.cardBorder}`, borderRadius:16, overflow:'hidden', boxShadow:'0 20px 60px rgba(0,0,0,0.35)'}}>
            <div style={{display:'flex', alignItems:'center', gap:8, padding:'14px 18px', borderBottom:`1px solid ${COLORS.cardBorder}`, background:'rgba(30,41,59,0.6)'}}>
              <div style={{fontFamily:fontMono, fontSize:14, color:COLORS.accent}}>| | |</div>
              <div style={{marginLeft:14, fontFamily:fontMono, fontSize:14, color:COLORS.textMuted}}>Counter.sol</div>
            </div>
            <div style={{padding:'24px 0'}}>
              {code.map((line,i)=>{
                const active = i === activeLine;
                return (
                  <div key={i} style={{display:'flex', padding:'6px 22px', background: active ? 'rgba(20,184,166,0.10)' : 'transparent', borderLeft: active ? `3px solid ${COLORS.accent}` : '3px solid transparent'}}>
                    <span style={{width:34, fontFamily:fontMono, fontSize:16, color:'#475569', textAlign:'right', marginRight:18}}>{i+1}</span>
                    <span style={{fontFamily:fontMono, fontSize:22, color: line.startsWith('//') ? '#64748b' : active ? '#f8fafc' : '#cbd5e1', whiteSpace:'pre'}}>{line || ' '}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{flex:1, paddingTop:20}}>
          <div style={{fontFamily:fontTitle, fontWeight:700, fontSize:40, color:COLORS.text, marginBottom:18}}>Counter.sol</div>
          <div style={{fontFamily:fontTitle, fontSize:20, color:COLORS.textMuted, marginBottom:28, lineHeight:1.5}}>Um contrato mínimo para entender a estrutura do Solidity.</div>
          <div style={{padding:'20px 22px', background:COLORS.card, border:`1px solid ${COLORS.accentBorder}`, borderRadius:14, minHeight:110}}>
            <div style={{fontFamily:fontMono, fontSize:14, color:COLORS.accent, marginBottom:10}}>linha {activeLine+1}</div>
            <div style={{fontFamily:fontTitle, fontSize:24, color:COLORS.text, lineHeight:1.5}}>{notes[activeLine] || ' '}</div>
          </div>
          <div style={{marginTop:26, display:'flex', gap:10, flexWrap:'wrap'}}>
            {['SPDX','pragma','contract','uint256','public','function'].map((t,i)=>(
              <span key={i} style={{fontFamily:fontMono, fontSize:14, color:COLORS.textMuted, padding:'8px 12px', background:'rgba(15,23,42,0.6)', border:'1px solid rgba(51,65,85,0.8)', borderRadius:8}}>{t}</span>
            ))}
          </div>
        </div>
      </AbsoluteFill>
      <Caption text="Licença SPDX, pragma, contract, estado uint256 e função increment — o básico do Solidity." highlights={["SPDX","pragma","contract","uint256","increment","Solidity"]} />
    </Background>
  );
};
