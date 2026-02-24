export const theme = {
  colors: {
    primary: {
      dark: '#E65100',
      main: '#FF6F00',
      light: '#F57C00',
      accent: '#FB8C00',
    },
    gradient: 'linear-gradient(135deg, #E65100 0%, #FF6F00 50%, #FB8C00 100%)',
  }
};

export const currencies: Record<string, { symbol: string, rate: number, code: string }> = {
  en: { symbol: '$', rate: 1, code: 'USD' },
  rn: { symbol: 'FBu', rate: 2850, code: 'BIF' },
  rw: { symbol: 'RF', rate: 1280, code: 'RWF' },
  fr: { symbol: '€', rate: 0.92, code: 'EUR' },
  zh: { symbol: '¥', rate: 7.2, code: 'CNY' },
  sw: { symbol: 'TSh', rate: 2500, code: 'TZS' },
};
