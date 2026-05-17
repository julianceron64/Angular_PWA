import { Injectable } from '@angular/core';
import { openDB, IDBPDatabase } from 'idb';
import { PokemonInterface } from '../interfaces/pokemon.interface';

@Injectable({ providedIn: 'root' })
export class FavoritosService {
  private readonly dbName = 'pokedex-db';
  private readonly storeName = 'favoritos';
  private db!: IDBPDatabase;

  constructor() {
    this.initDB();
  }

  async initDB(): Promise<void> {
    const storeName = this.storeName;
    this.db = await openDB(this.dbName, 1, {
      upgrade(db) {
        if (!db.objectStoreNames.contains(storeName)) {
          db.createObjectStore(storeName, { keyPath: 'name' });
        }
      }
    });
  }

  private async getDB(): Promise<IDBPDatabase> {
    if (!this.db) {
      await this.initDB();
    }
    return this.db;
  }

  async addFavorite(pokemon: PokemonInterface): Promise<void> {
    const db = await this.getDB();
    await db.put(this.storeName, pokemon);
  }

  async getFavorites(): Promise<PokemonInterface[]> {
    const db = await this.getDB();
    return db.getAll(this.storeName);
  }

  async removeFavorite(name: string): Promise<void> {
    const db = await this.getDB();
    await db.delete(this.storeName, name);
  }

  async isFavorite(name: string): Promise<boolean> {
    const db = await this.getDB();
    const result = await db.get(this.storeName, name);
    return !!result;
  }
}
