import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { FavoritosService } from '../../services/favoritos.service';
import { PokemonInterface } from '../../interfaces/pokemon.interface';

@Component({
  selector: 'app-favoritos',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './favoritos.html',
  styleUrl: './favoritos.css'
})
export class FavoritosComponent implements OnInit {
  favorites: PokemonInterface[] = [];
  loading = true;

  constructor(private favoritosService: FavoritosService, private router: Router) {}

  ngOnInit(): void {
    this.loadFavorites();
  }

  async loadFavorites(): Promise<void> {
    this.favorites = await this.favoritosService.getFavorites();
    this.loading = false;
  }

  async removeFavorite(name: string): Promise<void> {
    await this.favoritosService.removeFavorite(name);
    this.favorites = this.favorites.filter(p => p.name !== name);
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
