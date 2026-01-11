
export enum DateFormat {
  MM_DD = 'MM/DD',
  YYYY_MM_DD = 'YYYY-MM-DD',
  MMM_DD = 'MMM DD',
  CN_SHORT = 'MM月DD日',
  CN_LONG = 'YYYY年MM月DD日',
  STACKED = 'Stacked'
}

export enum Shape {
  SQUARE = 'Square',
  ROUNDED = 'Rounded',
  CIRCLE = 'Circle',
  PILL = 'Pill'
}

export enum FontStyle {
  SANS = 'Inter',
  SERIF = 'Playfair Display',
  MONO = 'JetBrains Mono',
  CN_CALLIGRAPHY = 'Ma Shan Zheng',
  CN_SERIF = 'Noto Serif SC'
}

export interface StylePreset {
  name: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  font: FontStyle;
  shape: Shape;
}
