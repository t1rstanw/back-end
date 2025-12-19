/* eslint-disable prettier/prettier */
export interface Anime {
  id: number;
  name: string;
  rating: number;
}

export const ANIMES: Anime[] = [
  {
    id: 1,
    name: 'Naruto',
    rating: 7,
  },
  {
    id: 2,
    name: 'Dragon Ball Z',
    rating: 2,
  },
  {
    id: 3,
    name: 'JuJutsu Kaisen',
    rating: 8,
  },
];
