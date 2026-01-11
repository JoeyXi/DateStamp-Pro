
import { FontStyle, Shape, StylePreset } from './types';

export const PRESETS: StylePreset[] = [
  {
    name: 'Minimal Dark',
    bgColor: '#1a1a1a',
    textColor: '#ffffff',
    borderColor: '#333333',
    font: FontStyle.SANS,
    shape: Shape.ROUNDED
  },
  {
    name: 'Royal Gold',
    bgColor: '#fef3c7',
    textColor: '#92400e',
    borderColor: '#f59e0b',
    font: FontStyle.SERIF,
    shape: Shape.SQUARE
  },
  {
    name: 'Sakura Pink',
    bgColor: '#fdf2f8',
    textColor: '#be185d',
    borderColor: '#f472b6',
    font: FontStyle.CN_SERIF,
    shape: Shape.CIRCLE
  },
  {
    name: 'Forest Green',
    bgColor: '#065f46',
    textColor: '#ecfdf5',
    borderColor: '#059669',
    font: FontStyle.MONO,
    shape: Shape.PILL
  },
  {
    name: 'Sky Blue',
    bgColor: '#e0f2fe',
    textColor: '#0369a1',
    borderColor: '#38bdf8',
    font: FontStyle.SANS,
    shape: Shape.ROUNDED
  },
  {
    name: 'Classic Calligraphy',
    bgColor: '#fffaf0',
    textColor: '#000000',
    borderColor: '#8b4513',
    font: FontStyle.CN_CALLIGRAPHY,
    shape: Shape.ROUNDED
  }
];

export const FORMAT_LABELS: Record<string, string> = {
  'MM/DD': '05/20',
  'YYYY-MM-DD': '2024-05-20',
  'MMM DD': 'MAY 20',
  'MM月DD日': '05月20日',
  'YYYY年MM月DD日': '2024年05月20日',
  'Stacked': 'Month Over Day'
};
