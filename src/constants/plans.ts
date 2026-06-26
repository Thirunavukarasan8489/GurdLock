export const PLANS = [
  {
    id: 'monthly',
    name: 'GuardLock Pro',
    price: 149,
    interval: 'month',
    features: ['Remote lock', 'Evidence cloud', 'Recovery messaging'],
    highlighted: true,
  },
  {
    id: 'yearly',
    name: 'GuardLock Pro Annual',
    price: 1499,
    interval: 'year',
    features: ['Two months free', 'Police PDF reports', 'Priority recovery tools'],
  },
] as const;

export const PRO_FEATURES = [
  'Remote wipe',
  'Silent photo capture',
  'Last Breath evidence burst',
  'Two-way finder chat',
  'Recovery portal',
  'Police report PDF',
] as const;
