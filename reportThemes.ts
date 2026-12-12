import { ReportColorId, ReportDesignId, ReportThemeConfig } from './types';

export interface ReportColorPalette {
  id: ReportColorId;
  label: string;
  headerBg: string;
  headerSubText: string;
  primary: string;
  primaryDark: string;
  primaryLight: string;
  primaryBorder: string;
  accentText: string;
  swatch: string;
}

export interface ReportDesignMeta {
  id: ReportDesignId;
  label: string;
  subtitle: string;
}

export const DEFAULT_REPORT_THEME: ReportThemeConfig = {
  color: 'navy',
  design: 'classic',
};

export const REPORT_COLOR_PALETTES: Record<ReportColorId, ReportColorPalette> = {
  navy: {
    id: 'navy',
    label: 'ネイビー',
    headerBg: '#0f172a',
    headerSubText: '#93c5fd',
    primary: '#4f46e5',
    primaryDark: '#3730a3',
    primaryLight: '#eef2ff',
    primaryBorder: '#c7d2fe',
    accentText: '#4f46e5',
    swatch: '#4f46e5',
  },
  emerald: {
    id: 'emerald',
    label: 'エメラルド',
    headerBg: '#064e3b',
    headerSubText: '#6ee7b7',
    primary: '#059669',
    primaryDark: '#065f46',
    primaryLight: '#ecfdf5',
    primaryBorder: '#a7f3d0',
    accentText: '#047857',
    swatch: '#059669',
  },
  crimson: {
    id: 'crimson',
    label: 'クリムゾン',
    headerBg: '#4c0519',
    headerSubText: '#fda4af',
    primary: '#e11d48',
    primaryDark: '#9f1239',
    primaryLight: '#fff1f2',
    primaryBorder: '#fecdd3',
    accentText: '#be123c',
    swatch: '#e11d48',
  },
  ocean: {
    id: 'ocean',
    label: 'スカイブルー',
    headerBg: '#0c4a6e',
    headerSubText: '#7dd3fc',
    primary: '#0284c7',
    primaryDark: '#0369a1',
    primaryLight: '#f0f9ff',
    primaryBorder: '#bae6fd',
    accentText: '#0369a1',
    swatch: '#0284c7',
  },
  amber: {
    id: 'amber',
    label: 'アンバー',
    headerBg: '#451a03',
    headerSubText: '#fcd34d',
    primary: '#d97706',
    primaryDark: '#b45309',
    primaryLight: '#fffbeb',
    primaryBorder: '#fde68a',
    accentText: '#b45309',
    swatch: '#d97706',
  },
  violet: {
    id: 'violet',
    label: 'バイオレット',
    headerBg: '#2e1065',
    headerSubText: '#c4b5fd',
    primary: '#7c3aed',
    primaryDark: '#5b21b6',
    primaryLight: '#f5f3ff',
    primaryBorder: '#ddd6fe',
    accentText: '#6d28d9',
    swatch: '#7c3aed',
  },
  mono: {
    id: 'mono',
    label: 'モノクロ',
    headerBg: '#18181b',
    headerSubText: '#d4d4d8',
    primary: '#3f3f46',
    primaryDark: '#18181b',
    primaryLight: '#f4f4f5',
    primaryBorder: '#d4d4d8',
    accentText: '#27272a',
    swatch: '#3f3f46',
  },
};

export const REPORT_DESIGNS: ReportDesignMeta[] = [
  {
    id: 'classic',
    label: 'ダーククラシック',
    subtitle: '濃色ヘッダー・標準',
  },
  {
    id: 'clean',
    label: 'ライトフレーム',
    subtitle: '白ベース・上部太帯',
  },
  {
    id: 'ribbon',
    label: 'モダンリボン',
    subtitle: 'グラデ帯・名札枠',
  },
  {
    id: 'academic',
    label: 'アカデミック枠',
    subtitle: '二重枠線・証書風',
  },
];

export const resolveReportTheme = (theme?: Partial<ReportThemeConfig> | null) => {
  const colorId: ReportColorId =
    theme?.color && REPORT_COLOR_PALETTES[theme.color] ? theme.color : DEFAULT_REPORT_THEME.color;
  const designId: ReportDesignId =
    theme?.design && REPORT_DESIGNS.some(d => d.id === theme.design) ? theme.design : DEFAULT_REPORT_THEME.design;

  return {
    config: { color: colorId, design: designId } as ReportThemeConfig,
    palette: REPORT_COLOR_PALETTES[colorId],
    designMeta: REPORT_DESIGNS.find(d => d.id === designId) || REPORT_DESIGNS[0],
  };
};
