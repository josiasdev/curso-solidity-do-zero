import React from 'react';
import {AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig} from 'remotion';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadFira} from '@remotion/google-fonts/FiraCode';
import {COLORS} from '../theme';

const {fontFamily: interFont} = loadInter('normal', {weights: ['400', '600', '700'], subsets: ['latin']});
const {fontFamily: firaFont} = loadFira('normal', {weights: ['400', '500', '600'], subsets: ['latin']});

export const fontTitle = interFont;
export const fontMono = firaFont;

export const Background: React.FC<{children: React.ReactNode}> = ({children}) => {
  return (
    <AbsoluteFill style={{backgroundColor: COLORS.bg, color: COLORS.text, fontFamily: fontTitle}}>
      <AbsoluteFill
        style={{
          backgroundImage: `linear-gradient(${COLORS.grid} 1px, transparent 1px), linear-gradient(90deg, ${COLORS.grid} 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />
      <AbsoluteFill
        style={{
          background: 'radial-gradient(ellipse at 70% 20%, rgba(20,184,166,0.10) 0%, transparent 45%), radial-gradient(ellipse at 20% 80%, rgba(20,184,166,0.06) 0%, transparent 40%)',
        }}
      />
      {children}
    </AbsoluteFill>
  );
};

export const SceneLabel: React.FC<{number: string; label: string}> = ({number, label}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 200}});
  const y = interpolate(enter, [0, 1], [20, 0]);
  return (
    <div style={{position: 'absolute', top: 56, left: 80, opacity: enter, transform: `translateY(${y}px)`, display: 'flex', alignItems: 'center', gap: 14}}>
      <div style={{fontFamily: fontMono, color: COLORS.accent, fontSize: 22, letterSpacing: 2}}>{number}.</div>
      <div style={{fontFamily: fontMono, color: COLORS.textMuted, fontSize: 18, letterSpacing: 4}}>{label}</div>
    </div>
  );
};

export const Ruler: React.FC = () => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const grow = spring({frame, fps, config: {damping: 200, stiffness: 120}});
  const fadeOut = interpolate(frame, [durationInFrames - 15, durationInFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 48, top: 120, width: 3, height: 760 * grow, backgroundColor: COLORS.accent, borderRadius: 4, opacity: 0.9 * fadeOut, boxShadow: `0 0 18px rgba(20,184,166,0.5)`}} />
  );
};

export const Badge: React.FC<{text: string; delay?: number}> = ({text, delay}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const d = delay ?? 0;
  const enter = spring({frame: frame - d, fps, config: {damping: 200}});
  return (
    <div style={{
      opacity: enter,
      transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px)`,
      padding: '10px 18px',
      backgroundColor: COLORS.accentGlow,
      border: `1px solid ${COLORS.accentBorder}`,
      color: COLORS.accent,
      fontFamily: fontMono,
      fontSize: 20,
      borderRadius: 8,
      display: 'inline-block',
      whiteSpace: 'nowrap',
    }}>{text}</div>
  );
};

export const Card: React.FC<{title: string; items: string[]; delay?: number; width?: number}> = ({title, items, delay, width}) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  const d = delay ?? 0;
  const w = width ?? 480;
  const enter = spring({frame: frame - d, fps, config: {damping: 200}});
  return (
    <div style={{
      width: w,
      padding: '28px 30px',
      backgroundColor: COLORS.card,
      border: `1px solid ${COLORS.cardBorder}`,
      borderRadius: 16,
      backdropFilter: 'blur(12px)',
      opacity: enter,
      transform: `translateY(${interpolate(enter, [0, 1], [30, 0])}px)`,
    }}>
      <div style={{fontFamily: fontTitle, fontWeight: 700, fontSize: 24, color: COLORS.text, marginBottom: 18}}>{title}</div>
      <div style={{display: 'flex', flexWrap: 'wrap', gap: 10}}>
        {items.map((it, i) => (
          <span key={i} style={{
            fontFamily: fontMono,
            fontSize: 16,
            color: COLORS.textMuted,
            background: 'rgba(15,23,42,0.6)',
            border: '1px solid rgba(51,65,85,0.8)',
            padding: '8px 12px',
            borderRadius: 8,
          }}>{it}</span>
        ))}
      </div>
    </div>
  );
};

export const Caption: React.FC<{text: string; highlights?: string[]}> = ({text, highlights = []}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();
  const enter = spring({frame, fps, config: {damping: 200}});
  const out = interpolate(frame, [durationInFrames - 12, durationInFrames], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const words = text.split(/(\s+)/);
  const hl = highlights.map(h => h.toLowerCase());
  return (
    <div style={{
      position: 'absolute', bottom: 58, left: 120, right: 120,
      textAlign: 'center', fontFamily: fontTitle, fontSize: 30, lineHeight: 1.45,
      color: COLORS.text, opacity: enter * out,
      textShadow: '0 2px 18px rgba(0,0,0,0.75)',
    }}>
      <span style={{backgroundColor: 'rgba(15,23,42,0.55)', padding: '10px 18px', borderRadius: 10, boxDecorationBreak: 'clone', WebkitBoxDecorationBreak: 'clone' as any}}>
        {words.map((w, i) => {
          const clean = w.toLowerCase().replace(/[^a-z0-9áàâãéêíóôõúç\-]/gi,'');
          const isHl = hl.some(h => clean === h.toLowerCase() || clean.includes(h.toLowerCase()));
          return <span key={i} style={{color: isHl ? COLORS.accent : COLORS.text, fontWeight: isHl ? 700 as const : 400 as const}}>{w}</span>;
        })}
      </span>
    </div>
  );
};
