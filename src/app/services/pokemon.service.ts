import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { PokemonListInterface } from '../interfaces/pokemon-list.interface';
import { PokemonInterface } from '../interfaces/pokemon.interface';
import { TypeListInterface, TypeDetailInterface } from '../interfaces/type.interface';

@Injectable({ providedIn: 'root' })
export class PokemonService {
  private readonly baseUrl = 'https://pokeapi.co/api/v2';

  private pokemonListCache: PokemonListInterface | null = null;
  private pokemonCache = new Map<string, PokemonInterface>();
  private typeListCache: TypeListInterface | null = null;
  private typeDetailCache = new Map<string, TypeDetailInterface>();

  constructor(private http: HttpClient) {}

  getPokemons(): Observable<PokemonListInterface> {
    if (this.pokemonListCache) {
      return of(this.pokemonListCache);
    }
    return this.http.get<PokemonListInterface>(`${this.baseUrl}/pokemon?limit=151`).pipe(
      tap(data => this.pokemonListCache = data)
    );
  }

  getPokemonByName(name: string): Observable<PokemonInterface> {
    if (this.pokemonCache.has(name)) {
      return of(this.pokemonCache.get(name)!);
    }
    return this.http.get<PokemonInterface>(`${this.baseUrl}/pokemon/${name}`).pipe(
      tap(data => this.pokemonCache.set(name, data))
    );
  }

  getTypes(): Observable<TypeListInterface> {
    if (this.typeListCache) {
      return of(this.typeListCache);
    }
    return this.http.get<TypeListInterface>(`${this.baseUrl}/type`).pipe(
      tap(data => this.typeListCache = data)
    );
  }

  getPokemonsByType(type: string): Observable<TypeDetailInterface> {
    if (this.typeDetailCache.has(type)) {
      return of(this.typeDetailCache.get(type)!);
    }
    return this.http.get<TypeDetailInterface>(`${this.baseUrl}/type/${type}`).pipe(
      tap(data => this.typeDetailCache.set(type, data))
    );
  }
}
