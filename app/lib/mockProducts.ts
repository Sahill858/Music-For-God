// lib/mockProducts.ts
import { Product } from '@/types/product';

export const mockProducts: Product[] = [
  {
    id: 'T001',
    name: 'Worship Pad Vol. 1',
    description: 'Rich, ambient pad tone perfect for filling out worship arrangements.',
    price: 9.99,
    imageUrl: '/images/pad_tone.jpg',
    category: 'Tone',
    instrument: 'Synth',
    previewAudioUrl: '/audio/pad_preview.mp3',
  },
  {
    id: 'R005',
    name: 'Modern 4/4 Rhythm Pack',
    description: 'A collection of 10 dynamic 4/4 rhythms suitable for contemporary gospel.',
    price: 14.50,
    imageUrl: '/images/rhythm_pack.jpg',
    category: 'Rhythm',
    instrument: 'Keyboard',
    previewAudioUrl: '/audio/rhythm_preview.mp3',
  },
  {
    id: 'W101',
    name: 'Complete Worship Toolkit',
    description: 'Includes 5 tones and 5 rhythms. Your one-stop shop for Sunday service.',
    price: 29.99,
    imageUrl: '/images/toolkit.jpg',
    category: 'Worship Pack',
    instrument: 'Keyboard',
  },
  {
    id: 'P003',
    name: 'Neo Soul Piano Tone',
    description: 'Warm, felt piano tone ideal for soft ballads and urban worship.',
    price: 7.99,
    imageUrl: '/images/piano_tone.jpg',
    category: 'Tone',
    instrument: 'Piano',
  },
];