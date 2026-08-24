const U = 'https://images.unsplash.com/photo-';
const Q = '?fm=jpg&q=70&w=900&auto=format&fit=crop';
const QL = '?fm=jpg&q=70&w=1400&auto=format&fit=crop';

export const heroImage = U + '1637345158353-40607a208d46' + QL;

export const productImages: Record<string, string> = {
  'qgs-5': U + '1504328345606-18bbc8c9d7d1' + Q,
  'qgs-10': U + '1581092918056-0c4c3acd3789' + Q,
  'qgs-15': U + '1565688534245-05d6b5be184a' + Q,
  'qgs-20': U + '1581093450021-4a7360e9a6b5' + Q,
  'qgs-30': U + '1518709268805-4e9042af9f23' + Q,
};

export const productImageFallback = U + '1581092918056-0c4c3acd3789' + Q;

export const categoryImages = [
  U + '1581092918056-0c4c3acd3789' + Q,
  U + '1504328345606-18bbc8c9d7d1' + Q,
  U + '1565688534245-05d6b5be184a' + Q,
];

export const partsImages = [
  U + '1615906655593-ad0386982a0f' + Q,
  U + '1581092160562-40aa08e78837' + Q,
  U + '1567789884554-0b844b597180' + Q,
];

export const serviceImages = [
  U + '1581092918056-0c4c3acd3789' + Q,
  U + '1518709268805-4e9042af9f23' + Q,
  U + '1504328345606-18bbc8c9d7d1' + Q,
];

export const industryImages = [
  U + '1579165466741-7f35e4755660' + Q,
  U + '1565043666747-69f6646db940' + Q,
  U + '1486262715619-67b85e0b08d3' + Q,
  U + '1556910103-1c02745aae4d' + Q,
];
