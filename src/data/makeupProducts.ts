import type { MakeupProduct } from '../types';

export const MAKEUP_PRODUCTS: MakeupProduct[] = [
  {
    id: 'primer',
    name: 'Primer',
    hint: 'É usado antes da base para preparar a pele.',
    color: '#f7d7e3',
  },
  {
    id: 'base',
    name: 'Base',
    hint: 'Uniformiza o tom da pele e cobre imperfeições.',
    color: '#f2c9a8',
  },
  {
    id: 'corretivo',
    name: 'Corretivo',
    hint: 'Ajuda a disfarçar olheiras e manchinhas.',
    color: '#f5ddb8',
  },
  {
    id: 'blush',
    name: 'Blush',
    hint: 'Dá um toque de cor às bochechas.',
    color: '#f4a6b8',
  },
  {
    id: 'contorno',
    name: 'Contorno',
    hint: 'Cria sombras para realçar o formato do rosto.',
    color: '#c98b6a',
  },
  {
    id: 'iluminador',
    name: 'Iluminador',
    hint: 'Realça pontos do rosto com brilho suave.',
    color: '#fbe7a1',
  },
  {
    id: 'po',
    name: 'Pó',
    hint: 'Ajuda a selar a maquiagem e controlar o brilho.',
    color: '#f3dfc8',
  },
  {
    id: 'sombra',
    name: 'Sombra',
    hint: 'Colore e destaca as pálpebras.',
    color: '#c4a1d8',
  },
  {
    id: 'rimel',
    name: 'Rímel',
    hint: 'Realça os cílios, deixando-os mais destacados.',
    color: '#4a3a3a',
  },
  {
    id: 'delineador-de-labios',
    name: 'Delineador de lábios',
    hint: 'Contorna os lábios antes do batom.',
    color: '#c45d6f',
  },
  {
    id: 'batom',
    name: 'Batom',
    hint: 'Dá cor e destaque aos lábios.',
    color: '#d94f6a',
  },
  {
    id: 'gloss',
    name: 'Gloss',
    hint: 'Deixa os lábios com brilho e aspecto molhado.',
    color: '#f7a8c4',
  },
  {
    id: 'selador',
    name: 'Selador',
    hint: 'Ajuda a fixar a maquiagem por mais tempo.',
    color: '#d8eef7',
  },
];

export const TOTAL_MAKEUP = MAKEUP_PRODUCTS.length;
