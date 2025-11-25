export type PokemonEncyclopediaEntry = {
  name: string;
  types: string[];
  realWorldInspiration: string;
  summary: string;
};

const encyclopedia: Record<string, PokemonEncyclopediaEntry> = {
  pikachu: {
    name: 'Pikachu',
    types: ['Electric'],
    realWorldInspiration: 'Small rodents such as squirrels and chipmunks',
    summary:
      'Pikachu stores electricity in its cheeks and releases it in bursts. It is friendly and curious, often found near human settlements.',
  },
  bulbasaur: {
    name: 'Bulbasaur',
    types: ['Grass', 'Poison'],
    realWorldInspiration: 'Amphibians paired with bulb plants like onions or tulips',
    summary:
      'Bulbasaur nurtures a seed on its back. As it grows, the plant blooms and provides energy for powerful Grass-type techniques.',
  },
  squirtle: {
    name: 'Squirtle',
    types: ['Water'],
    realWorldInspiration: 'Freshwater turtles and terrapins',
    summary:
      'Squirtle retracts into its shell for protection and sprays foam at high pressure to defend itself and its friends.',
  },
  charmander: {
    name: 'Charmander',
    types: ['Fire'],
    realWorldInspiration: 'Small bipedal lizards combined with mythical salamanders',
    summary:
      'Charmander keeps a flame burning at the tip of its tail. The intensity of the flame reflects Charmander’s mood and vitality.',
  },
};

export function getPokemonEncyclopediaEntry(name: string): PokemonEncyclopediaEntry | undefined {
  return encyclopedia[name.toLowerCase()];
}
