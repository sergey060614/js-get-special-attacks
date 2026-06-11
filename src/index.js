import { getSpecialAttacks } from './app'; // или "../app"

const character = {
  special: [
    {
      id: 8,
      name: 'Двойный выстрел',
      description: 'Это моя атака'
    },
    {
      id: 9,
      name: 'Тайная способность'
      }
  ]
};

console.log(getSpecialAttacks(character));