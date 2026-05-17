import { Component, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { FavoritosService } from '../../services/favoritos.service';
import { PokemonInterface } from '../../interfaces/pokemon.interface';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './favoritos.html',
  styleUrl: './favoritos.css'
})
export class FavoritosComponent implements OnInit {
  favorites = signal<PokemonInterface[]>([]);
  loading = signal(true);

  constructor(private favoritosService: FavoritosService, private router: Router) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  async loadFavorites(): Promise<void> {
    const favs = await this.favoritosService.getFavorites();
    this.favorites.set(favs);
    this.loading.set(false);
  }

  async removeFavorite(name: string): Promise<void> {
    await this.favoritosService.removeFavorite(name);
    this.favorites.update(list => list.filter(p => p.name !== name));
  }

  goToDetail(name: string): void {
    this.router.navigate(['/pokemon', name]);
  }

  getOfficialArtwork(pokemon: PokemonInterface): string {
    return pokemon.sprites?.other?.['official-artwork']?.front_default ?? '';
  }

  capitalize(name: string): string {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  formatId(id: number): string {
    return `#${id.toString().padStart(3, '0')}`;
  }
}
