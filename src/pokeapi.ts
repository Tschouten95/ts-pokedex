import { Cache } from "./pokecache.js";

export class PokeAPI {
  private static readonly baseURL = "https://pokeapi.co/api/v2";
  private cache: Cache

  constructor() {
    this.cache = new Cache(60000);
  }

  async fetchLocations(pageURL?: string): Promise<ShallowLocations> {
    const url = pageURL ? pageURL : `${PokeAPI.baseURL}/location-area/`;
    const cached = this.cache.get<ShallowLocations>(url);

    if (cached) {
      return cached
    }

    const response = await fetch(url);
    const data = await response.json() as ShallowLocations

    this.cache.add(url,data);

    return data;
  }

  async fetchLocation(locationName: string): Promise<Location> {
    const url = `${PokeAPI.baseURL}/location-area/${locationName}`;
    const cached = this.cache.get<Location>(url);

    if (cached) {
      return cached;
    }

    const response = await fetch(url);
    const data = await response.json() as Location;

    this.cache.add(url,data)

    return data;
  }

  async fetchPokemon(pokemonName: string): Promise<Pokemon> {
    const url = `${PokeAPI.baseURL}/pokemon/${pokemonName}`;
    const cached = this.cache.get<Pokemon>(url);

    if (cached) {
      return cached;
    }

    const response = await fetch(url);
    const data = await response.json() as Pokemon;

    this.cache.add(url,data)

    return data
  }
}


export type ShallowLocations = {
    count: number;
    next: string | null;
    previous: string | null;
    results: Location[];
};

export type Location = {
    name: string
    url: string,
    pokemon_encounters: PokemonEncounter[]
};

export type PokemonEncounter = {
  pokemon: Pokemon,
};

export type Pokemon = {
  name: string,
  url: string,
  base_experience: number,
  height: number,
  weight: number,
  stats: Stats[],
  types: Types[],
}

export type Stats = {
  base_stat: number,
  effort: number,
  stat: Stat
}

export type Stat = {
  name: string,
  url: string,
}

export type Types = {
  slot: number,
  type: Type,
}

export type Type = {
  name: string,
  url: string
}