import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background, Caption, Ruler, SceneLabel, fontMono, fontTitle} from '../components/Primitives';
import {COLORS} from '../theme';

type BoxProps = {title: string; sub: string; accent?: boolean; delay: number};

const Box: React.FC<BoxProps> = ({title, sub, accent, delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const e = spring({frame: frame - delay, fps, config: {damping: 200}});
  return (
    <div
      style={{
        flex: 1,
        minWidth: 0,
        minHeight: 210,
        padding: '28px 22px',
        background: accent ? 'rgba(20,184,166,0.10)' : 'rgba(30,41,59,0.35)',
        border: `1px solid ${accent ? COLORS.accentBorder : COLORS.cardBorder}`,
        borderRadius: 16,
        opacity: e,
        transform: `translateY(${interpolate(e, [0, 1], [20, 0])}px)`,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div style={{fontFamily: fontMono, fontSize: 24, color: accent ? COLORS.accent : COLORS.text, fontWeight: 600, marginBottom: 12, lineHeight: 1.25}}>
        {title}
      </div>
      <div style={{fontFamily: fontTitle, fontSize: 17, color: COLORS.textMuted, lineHeight: 1.55, maxWidth: 260}}>
        {sub}
      </div>
    </div>
  );
};

const Arrow: React.FC<{delay: number}> = ({delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const p = spring({frame: frame - delay, fps, config: {damping: 200}});
  return (
    <div
      style={{
        flexShrink: 0,
        width: 56,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        alignSelf: 'stretch',
        opacity: p,
        transform: `scaleX(${interpolate(p, [0, 1], [0.6, 1])})`,
        transformOrigin: 'left center',
      }}
    >
      <svg width="44" height="24" viewBox="0 0 44 24" fill="none">
        <line x1="2" y1="12" x2="34" y2="12" stroke={COLORS.accent} strokeWidth="3" strokeLinecap="round" />
        <polygon points="34,6 44,12 34,18" fill={COLORS.accent} />
      </svg>
    </div>
  );
};

export const Scene03: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 200}});
  return (
    <Background>
      <SceneLabel number="03" label="COMO FUNCIONA NA EVM" />
      <Ruler />
      <AbsoluteFill style={{padding: '150px 90px 140px 110px'}}>
        <div style={{opacity: enter}}>
          <div style={{fontFamily: fontTitle, fontWeight: 700, fontSize: 50, color: COLORS.text}}>
            Do código ao <span style={{color: COLORS.accent}}>deploy</span> na Ethereum
          </div>
          <div style={{fontFamily: fontMono, fontSize: 18, color: COLORS.textMuted, marginTop: 10}}>
            o que acontece quando você compila um contrato Solidity
          </div>
        </div>

        <div style={{marginTop: 56, display: 'flex', flexDirection: 'row', alignItems: 'stretch', justifyContent: 'center', width: '100%', gap: 16}}>
          <Box title="Contrato.sol" sub="Código-fonte Solidity que você escreve" delay={5} />
          <Arrow delay={14} />
          <Box title="Compilador (solc)" sub="Valida, otimiza e compila" delay={15} />
          <Arrow delay={24} />
          <Box title="Bytecode" sub="Gravado na blockchain e executado pela EVM" accent delay={25} />
          <Arrow delay={34} />
          <Box title="ABI" sub="Interface para front/back (viem, wagmi, ethers.js)" accent delay={35} />
        </div>

        <div style={{marginTop: 44, display: 'flex', gap: 24}}>
          <div style={{flex: 1, padding: '18px 22px', background: 'rgba(20,184,166,0.08)', border: `1px solid ${COLORS.accentBorder}`, borderRadius: 12, opacity: spring({frame: frame - 50, fps, config: {damping: 200}})}}>
            <span style={{fontFamily: fontMono, color: COLORS.accent, fontSize: 16}}>EVM = </span>
            <span style={{fontFamily: fontTitle, color: COLORS.text, fontSize: 18}}>Ethereum Virtual Machine — onde o bytecode roda de forma determinística.</span>
          </div>
        </div>
      </AbsoluteFill>
      <Caption text="solc gera Bytecode (roda na EVM) e ABI (usada por viem, wagmi e ethers.js)." highlights={["Bytecode","EVM","ABI","viem","wagmi","ethers.js"]} />
    </Background>
  );
};
