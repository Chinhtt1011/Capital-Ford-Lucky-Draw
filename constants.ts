
import type { Prize } from './types';

export const PRIZES: Omit<Prize, 'id'>[] = [
  // 1 Giải Nhất
  { label: 'Giải Nhất', color: '#ffd700', textColor: '#000000' }, 
  // 2 Giải Nhì
  { label: 'Giải Nhì', color: '#c0c0c0', textColor: '#000000' },
  { label: 'Giải Nhì', color: '#c0c0c0', textColor: '#000000' },
  // 10 Giải Ba
  { label: 'Giải Ba', color: '#cd7f32', textColor: '#ffffff' },
  { label: 'Giải Ba', color: '#cd7f32', textColor: '#ffffff' },
  { label: 'Giải Ba', color: '#cd7f32', textColor: '#ffffff' },
  { label: 'Giải Ba', color: '#cd7f32', textColor: '#ffffff' },
  { label: 'Giải Ba', color: '#cd7f32', textColor: '#ffffff' },
  { label: 'Giải Ba', color: '#cd7f32', textColor: '#ffffff' },
  { label: 'Giải Ba', color: '#cd7f32', textColor: '#ffffff' },
  { label: 'Giải Ba', color: '#cd7f32',textColor: '#ffffff' },
  { label: 'Giải Ba', color: '#cd7f32', textColor: '#ffffff' },
  { label: 'Giải Ba', color: '#cd7f32', textColor: '#ffffff' },
];
