import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';
import { FavoritosService } from '../../services/favoritos.service';
import { PokemonInterface } from '../../interfaces/pokemon.interface';

@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './pokemon-detail.html',
  styleUrl: './pokemon-detail.css'
})
export class PokemonDetailComponent implements OnInit {
  pokemon: PokemonInterface | null = null;
  loading = true;
  isFav = false;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private pokemonService: PokemonService,
    private favoritosService: FavoritosService
  ) {}

  ngOnInit(): void {
    const name = this.route.snapshot.paramMap.get('name') ?? '';
    this.pokemonService.getPokemonByName(name).subscribe({
      next: async (data) => {
        this.pokemon = data;
        this.loading = false;
        this.isFav = await this.favoritosService.isFavorite(data.name);
      },
      error: () => { this.loading = false; }
    });
  }

  async toggleFavorite(): Promise<void> {
    if (!this.pokemon) return;
    if (this.isFav) {
      await this.favoritosService.removeFavorite(this.pokemon.name);
      this.isFav = false;
    } else {
      await this.favoritosService.addFavorite(this.pokemon);
      this.isFav = true;
    }
  }

  goBack(): void {
    this.router.navigate(['/pokemon']);
  }

  getOfficialArtwork(): string {
    return this.pokemon?.sprites?.other?.['official-artwork']?.front_default ?? '';
  }

  getHeightM(): string {
    return ((this.pokemon?.height ?? 0) / 10).toFixed(1);
  }

  getWeightKg(): string {
    return ((this.pokemon?.weight ?? 0) / 10).toFixed(1);
  }

  getStatPercent(value: number): number {
    return Math.round((value / 255) * 100);
  }

  capitalize(name: string): string {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  formatId(id: number): string {
    return `#${id.toString().padStart(3, '0')}`;
  }

  getStatColor(value: number): string {
    if (value >= 100) return 'bg-success';
    if (value >= 60) return 'bg-warning';
    return 'bg-danger';
  }
}
