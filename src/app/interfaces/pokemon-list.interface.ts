export interface PokemonListResult {
  name: string;
  url: string;
}

export interface PokemonListInterface {
  count: number;
  results: PokemonListResult[];
}
