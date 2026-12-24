const PALETTES = [
  { bg: '#DBEAFE', fg: '#1E40AF' },
  { bg: '#CCFBF1', fg: '#0F766E' },
  { bg: '#EDE9FE', fg: '#5B21B6' },
  { bg: '#FCE7F3', fg: '#9D174D' },
  { bg: '#FEF3C7', fg: '#92400E' },
  { bg: '#DCFCE7', fg: '#166534' },
  { bg: '#E0E7FF', fg: '#3730A3' },
  { bg: '#FFE4E6', fg: '#9F1239' },
];

export function getCompanyAvatar(name = '?') {
  const clean = name.trim() || '?';
  const words = clean.split(/\s+/).filter(Boolean);
  const initials =
    words.length >= 2
      ? `${words[0][0]}${words[1][0]}`.toUpperCase()
      : clean.slice(0, 2).toUpperCase();

  let hash = 0;
  for (let i = 0; i < clean.length; i += 1) {
    hash = (hash * 31 + clean.charCodeAt(i)) % 997;
  }
  const palette = PALETTES[hash % PALETTES.length];
  return { initials, bg: palette.bg, fg: palette.fg };
}
