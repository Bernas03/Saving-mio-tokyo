export type Product = {
  id: string;
  name: string;
  price: number;
  image: string;
  secondaryImage: string;
};

const base = import.meta.env.BASE_URL;

export const products: Product[] = [
  {
    id: 'バケットバッグ-ブルー', //bucket-bag-blue
    name: 'バケットバッグ — ブルー',
    price: 28000,
    image: `${base}products/blue.avif`,
    secondaryImage: `${base}products/blue2.avif`,
  },
  {
    id: 'バケットバッグ-ブラウン', //bucket-bag-brown
    name: 'バケットバッグ — ブラウン',
    price: 28000,
    image: `${base}products/brown.avif`,
    secondaryImage: `${base}products/brown2.avif`,
  },
  {
    id: 'バケットバッグ-グリーン', //bucket-bag-green
    name: 'バケットバッグ — グリーン',
    price: 28000,
    image: `${base}products/green.avif`,
    secondaryImage: `${base}products/green2.avif`,
  },
  {
    id: 'バケットバッグ-イエロー', //bucket-bag-yellow
    name: 'バケットバッグ — イエロー',
    price: 28000,
    image: `${base}products/yellow.avif`,
    secondaryImage: `${base}products/yellow2.avif`,
  },
];

export function formatPrice(price: number) {
  return new Intl.NumberFormat('ja-JP', {
    style: 'currency',
    currency: 'JPY',
    maximumFractionDigits: 0,
  }).format(price);
}