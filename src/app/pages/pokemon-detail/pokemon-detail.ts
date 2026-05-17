import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';
import { FavoritosService } from '../../services/favoritos.service';
import { PokemonInterface } from '../../interfaces/pokemon.interface';

@Component({
  selector: 'app-pokemon-detail',
  standalone: true,
  imports: [],
  templateUrl: './pokemon-detail.html',
  styleUrl: './pokemon-detail.css'
})
export class PokemonDetailComponent implements OnInit {
  pokemon = signal<PokemonInterface | null>(null);
  loading = signal(true);
  isFav = signal(false);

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
        this.pokemon.set(data);
        this.loading.set(false);
        const fav = await this.favoritosService.isFavorite(data.name);
        this.isFav.set(fav);
      },
      error: () => this.loading.set(false)
    });
  }

  async toggleFavorite(): Promise<void> {
    const p = this.pokemon();
    if (!p) return;
    if (this.isFav()) {
      await this.favoritosService.removeFavorite(p.name);
      this.isFav.set(false);
    } else {
      await this.favoritosService.addFavorite(p);
      this.isFav.set(true);
    }
  }

  goBack(): void {
    this.router.navigate(['/pokemon']);
  }

  getOfficialArtwork(): string {
    return this.pokemon()?.sprites?.other?.['official-artwork']?.front_default ?? '';
  }

  getHeightM(): string {
    return ((this.pokemon()?.height ?? 0) / 10).toFixed(1);
  }

  getWeightKg(): string {
    return ((this.pokemon()?.weight ?? 0) / 10).toFixed(1);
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
