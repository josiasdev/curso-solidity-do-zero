import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background, Caption, Ruler, SceneLabel, fontMono, fontTitle} from '../components/Primitives';
import {COLORS} from '../theme';

const code = [
  '// SPDX-License-Identifier: MIT',
  'pragma solidity ^0.8.24;',
  '',
  'import {Test} from "forge-std/Test.sol";',
  'import {Counter} from "../src/Counter.sol";',
  '',
  'contract CounterTest is Test {',
  '    Counter public counter;',
  '',
  '    function setUp() public {',
  '        counter = new Counter();',
  '        counter.setNumber(0);',
  '    }',
  '',
  '    function test_Increment() public {',
  '        counter.increment();',
  '        assertEq(counter.number(), 1);',
  '    }',
  '}',
];

export const Scene05: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const enter = spring({frame,fps,config:{damping:200}});
  const activeLine = Math.min(code.length-1, Math.floor(interpolate(frame, [30, durationInFrames-60], [0, code.length], {extrapolateLeft:'clamp', extrapolateRight:'clamp'})));
  const showPass = frame > durationInFrames * 0.72;
  const passEnter = spring({frame: frame - Math.floor(durationInFrames*0.72), fps, config:{damping:200}});
  return (
    <Background>
      <SceneLabel number="05" label="PRIMEIRO TESTE" />
      <Ruler />
      <AbsoluteFill style={{padding:'140px 90px 140px 110px', flexDirection:'row', gap:28, alignItems:'flex-start'}}>
        <div style={{width:900, opacity:enter}}>
          <div style={{backgroundColor:'rgba(15,23,42,0.85)', border:`1px solid ${COLORS.cardBorder}`, borderRadius:16, overflow:'hidden', boxShadow:'0 20px 60px rgba(0,0,0,0.35)'}}>
            <div style={{display:'flex', alignItems:'center', gap:8, padding:'14px 18px', borderBottom:`1px solid ${COLORS.cardBorder}`, background:'rgba(30,41,59,0.6)'}}>
              <div style={{fontFamily:fontMono, fontSize:14, color:COLORS.accent}}>| | |</div>
              <div style={{marginLeft:14, fontFamily:fontMono, fontSize:14, color:COLORS.textMuted}}>test/Counter.t.sol</div>
            </div>
            <div style={{padding:'18px 0'}}>
              {code.map((line,i)=>{
                const active = i === activeLine;
                return (
                  <div key={i} style={{display:'flex', padding:'4px 18px', background: active ? 'rgba(20,184,166,0.10)' : 'transparent', borderLeft: active ? `3px solid ${COLORS.accent}` : '3px solid transparent'}}>
                    <span style={{width:30, fontFamily:fontMono, fontSize:14, color:'#475569', textAlign:'right', marginRight:16}}>{i+1}</span>
                    <span style={{fontFamily:fontMono, fontSize:18, color: line.startsWith('//') ? '#64748b' : active ? '#f8fafc' : '#cbd5e1', whiteSpace:'pre'}}>{line || ' '}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <div style={{flex:1, paddingTop:10}}>
          <div style={{fontFamily:fontTitle, fontWeight:700, fontSize:36, color:COLORS.text, marginBottom:10}}>Teste em Solidity</div>
          <div style={{fontFamily:fontMono, fontSize:16, color:COLORS.textMuted, marginBottom:24}}>setUp() + assertEq() + forge test</div>

          <div style={{background:'rgba(15,23,42,0.85)', border:`1px solid ${COLORS.cardBorder}`, borderRadius:14, overflow:'hidden'}}>
            <div style={{padding:'12px 16px', borderBottom:`1px solid ${COLORS.cardBorder}`, fontFamily:fontMono, fontSize:13, color:COLORS.textMuted}}>Terminal</div>
            <div style={{padding:'20px 18px', fontFamily:fontMono, fontSize:18, lineHeight:1.9}}>
              <div style={{color:'#e2e8f0'}}><span style={{color:COLORS.accent}}>$</span> forge test -vvv</div>
              {showPass && (
                <div style={{opacity:passEnter, marginTop:10}}>
                  <div style={{color:'#94a3b8'}}>Running 1 test for test/Counter.t.sol:CounterTest</div>
                  <div style={{color:'#4ade80'}}>[PASS] test_Increment() (gas: 28412)</div>
                  <div style={{color:'#4ade80', marginTop:6}}>Suite result: ok. 1 passed; 0 failed</div>
                </div>
              )}
            </div>
          </div>

          <div style={{marginTop:20, padding:'16px 18px', background:COLORS.card, border:`1px solid ${COLORS.cardBorder}`, borderRadius:12}}>
            <div style={{fontFamily:fontMono, fontSize:14, color:COLORS.accent, marginBottom:6}}>| dica</div>
            <div style={{fontFamily:fontTitle, fontSize:18, color:COLORS.textMuted, lineHeight:1.5}}>Testes em Solidity = feedback rápido e medição de gas.</div>
          </div>
        </div>
      </AbsoluteFill>
      <Caption text="setUp prepara o estado, assertEq valida o resultado e forge test mostra o gas." highlights={["setUp","assertEq","forge","test","gas"]} />
    </Background>
  );
};
