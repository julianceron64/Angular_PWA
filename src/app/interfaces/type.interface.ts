export interface TypeResult {
  name: string;
  url: string;
}

export interface TypeListInterface {
  count: number;
  results: TypeResult[];
}

export interface TypeDetailInterface {
  name: string;
  pokemon: Array<{
    pokemon: {
      name: string;
      url: string;
    };
  }>;
}
