import React from 'react';
import { ReportColorId, ReportDesignId, ReportThemeConfig } from '../types';
import { REPORT_COLOR_PALETTES, REPORT_DESIGNS, resolveReportTheme } from '../reportThemes';

interface ReportThemeSelectorProps {
  value: ReportThemeConfig;
  onChange: (next: ReportThemeConfig) => void;
  compact?: boolean;
}

const DesignThumbnail: React.FC<{ design: ReportDesignId; primary: string; headerBg: string; primaryLight: string; primaryBorder: string }> = ({
  design,
  primary,
  headerBg,
  primaryLight,
  primaryBorder,
}) => {
  if (design === 'classic') {
    return (
      <div className="w-11 h-14 rounded border border-slate-200 bg-white overflow-hidden flex flex-col shrink-0 shadow-xs" style={{ borderBottom: `3px solid ${primary}` }}>
        <div className="h-5 w-full px-1 pt-1 flex flex-col justify-between pb-1" style={{ backgroundColor: headerBg }}>
          <div className="h-1 w-6 rounded-full bg-white/80" />
          <div className="flex items-center gap-0.5">
            <div className="h-1.5 w-2.5 rounded-xs" style={{ backgroundColor: primary }} />
            <div className="h-1 w-4 rounded-full bg-white/90" />
          </div>
        </div>
        <div className="p-1 flex-1 flex flex-col gap-1">
          <div className="grid grid-cols-2 gap-0.5">
            <div className="h-2 bg-slate-100 rounded-xs" style={{ borderLeft: `2px solid ${primary}` }} />
            <div className="h-2 bg-slate-100 rounded-xs" style={{ borderLeft: `2px solid ${primary}` }} />
          </div>
          <div className="h-1 w-full bg-slate-100 rounded-xs" />
          <div className="h-1 w-4/5 bg-slate-100 rounded-xs" />
        </div>
      </div>
    );
  }

  if (design === 'clean') {
    return (
      <div className="w-11 h-14 rounded border border-slate-200 bg-white overflow-hidden flex flex-col shrink-0 shadow-xs" style={{ borderTop: `4px solid ${primary}`, borderBottom: `2px solid ${primary}` }}>
        <div className="h-4 w-full px-1 py-0.5 flex flex-col justify-center gap-0.5" style={{ backgroundColor: primaryLight, borderBottom: `1px solid ${primaryBorder}` }}>
          <div className="h-1 w-6 rounded-full" style={{ backgroundColor: headerBg }} />
          <div className="h-1 w-4 rounded-full bg-slate-400" />
        </div>
        <div className="p-1 flex-1 flex flex-col gap-1">
          <div className="grid grid-cols-2 gap-0.5">
            <div className="h-2 bg-white rounded-xs" style={{ border: `1px solid ${primaryBorder}`, borderTop: `1.5px solid ${primary}` }} />
            <div className="h-2 bg-white rounded-xs" style={{ border: `1px solid ${primaryBorder}`, borderTop: `1.5px solid ${primary}` }} />
          </div>
          <div className="h-1 w-full bg-slate-100 rounded-xs" />
          <div className="h-1 w-4/5 bg-slate-100 rounded-xs" />
        </div>
      </div>
    );
  }

  if (design === 'ribbon') {
    return (
      <div className="w-11 h-14 rounded border border-slate-200 bg-white overflow-hidden flex flex-col shrink-0 shadow-xs" style={{ borderTop: `2px solid ${primary}`, borderBottom: `3px solid ${headerBg}` }}>
        <div className="h-5.5 w-full px-1 py-0.5 flex flex-col justify-between" style={{ background: `linear-gradient(135deg, ${headerBg} 0%, ${primary} 100%)` }}>
          <div className="h-1 w-6 rounded-full bg-white/85" />
          <div className="h-2 w-full rounded-xs bg-white px-0.5 flex items-center gap-0.5">
            <div className="h-1 w-2 rounded-xs" style={{ backgroundColor: primary }} />
            <div className="h-1 w-4 rounded-full bg-slate-700" />
          </div>
        </div>
        <div className="p-1 flex-1 flex flex-col gap-1">
          <div className="grid grid-cols-2 gap-0.5">
            <div className="h-2 rounded-sm" style={{ backgroundColor: primaryLight, borderBottom: `1.5px solid ${primary}` }} />
            <div className="h-2 rounded-sm" style={{ backgroundColor: primaryLight, borderBottom: `1.5px solid ${primary}` }} />
          </div>
          <div className="h-1 w-full rounded-xs" style={{ backgroundColor: primaryLight }} />
          <div className="h-1 w-4/5 bg-slate-100 rounded-xs" />
        </div>
      </div>
    );
  }

  // academic
  return (
    <div className="w-11 h-14 rounded-xs bg-white overflow-hidden flex flex-col shrink-0 shadow-xs p-0.5" style={{ border: `2px double ${headerBg}` }}>
      <div className="h-4.5 w-full px-1 py-0.5 flex flex-col justify-between" style={{ borderBottom: `1.5px solid ${headerBg}` }}>
        <div className="h-1 w-7 rounded-full mx-auto" style={{ backgroundColor: headerBg }} />
        <div className="h-1.5 w-full px-0.5 flex items-center" style={{ backgroundColor: primaryLight, borderLeft: `2px solid ${headerBg}` }}>
          <div className="h-0.5 w-4 bg-slate-700 rounded-full" />
        </div>
      </div>
      <div className="p-1 flex-1 flex flex-col gap-1">
        <div className="grid grid-cols-2 gap-0 border" style={{ borderColor: headerBg }}>
          <div className="h-2 border-r" style={{ borderColor: primaryBorder }} />
          <div className="h-2" />
        </div>
        <div className="h-1 w-full bg-slate-100 rounded-xs" />
        <div className="h-1 w-4/5 bg-slate-100 rounded-xs" />
      </div>
    </div>
  );
};

export const ReportThemeSelector: React.FC<ReportThemeSelectorProps> = ({ value, onChange, compact = false }) => {
  const { config, palette } = resolveReportTheme(value);
  const colorList = Object.values(REPORT_COLOR_PALETTES);

  const handleColorSelect = (color: ReportColorId) => {
    onChange({ ...config, color });
  };

  const handleDesignSelect = (design: ReportDesignId) => {
    onChange({ ...config, design });
  };

  return (
    <div className={`space-y-3 ${compact ? '' : 'bg-white rounded-xl border border-slate-200 p-4 shadow-xs'}`}>
      {/* Color Selector */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center">
            <i className="fa-solid fa-palette mr-1.5" style={{ color: palette.primary }}></i>
            カラーテーマ (色分け)
          </span>
          <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-slate-100 text-slate-600">
            現在: {palette.label}
          </span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {colorList.map((c) => {
            const isSelected = config.color === c.id;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => handleColorSelect(c.id)}
                className={`flex items-center space-x-1.5 px-2.5 py-1.5 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                    : 'bg-slate-50 hover:bg-white text-slate-600 border-slate-200'
                }`}
              >
                <span
                  className="w-3 h-3 rounded-full shrink-0 border border-white/40"
                  style={{ backgroundColor: c.swatch }}
                />
                <span>{c.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Design Selector */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="text-[11px] font-bold text-slate-600 uppercase tracking-wider flex items-center">
            <i className="fa-solid fa-layer-group mr-1.5" style={{ color: palette.primary }}></i>
            デザイン様式 (白黒印刷でも識別しやすい枠・帯デザイン)
          </span>
        </div>
        <div className={`grid gap-2 ${compact ? 'grid-cols-2 sm:grid-cols-4' : 'grid-cols-2 lg:grid-cols-4'}`}>
          {REPORT_DESIGNS.map((d) => {
            const isSelected = config.design === d.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => handleDesignSelect(d.id)}
                className={`flex items-center gap-2.5 p-2 rounded-xl border text-left transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-slate-50 shadow-xs'
                    : 'bg-white hover:bg-slate-50/70 border-slate-200'
                }`}
                style={
                  isSelected
                    ? { borderColor: palette.primary, boxShadow: `0 0 0 1px ${palette.primary}` }
                    : undefined
                }
              >
                <DesignThumbnail
                  design={d.id}
                  primary={palette.primary}
                  headerBg={palette.headerBg}
                  primaryLight={palette.primaryLight}
                  primaryBorder={palette.primaryBorder}
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-800 truncate">{d.label}</div>
                  <div className="text-[10px] text-slate-400 truncate mt-0.5">{d.subtitle}</div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
