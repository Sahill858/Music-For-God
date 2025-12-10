// types/product.ts

export type Product = {
  id: string;
  name: string;
  description: string;
  price: number; // Stored as a number (e.g., 5.99)
  imageUrl: string; // Preview image for the card
  category: 'Tone' | 'Rhythm' | 'Worship Pack' | 'Tutorial';
  instrument: 'Keyboard' | 'Piano' | 'Synth';
  previewAudioUrl?: string; // Optional URL for a short audio clip
};