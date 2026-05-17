import { Component, OnInit, signal, computed } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonListResult } from '../../interfaces/pokemon-list.interface';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css'
})
export class PokemonListComponent implements OnInit {
  private allPokemons = signal<PokemonListResult[]>([]);
  searchTerm = signal('');
  loading = signal(true);

  filteredPokemons = computed(() => {
    const term = this.searchTerm().toLowerCase().trim();
    if (!term) return this.allPokemons();
    return this.allPokemons().filter(p => p.name.includes(term));
  });

  constructor(private pokemonService: PokemonService, private router: Router) {}

  ngOnInit(): void {
    this.pokemonService.getPokemons().subscribe({
      next: (data) => {
        this.allPokemons.set(data.results);
        this.loading.set(false);
      },
      error: () => this.loading.set(false)
    });
  }

  onSearch(value: string): void {
    this.searchTerm.set(value);
  }

  getPokemonId(url: string): number {
    const parts = url.split('/').filter(p => p);
    return parseInt(parts[parts.length - 1], 10);
  }

  getArtworkUrl(url: string): string {
    const id = this.getPokemonId(url);
    return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
  }

  formatId(url: string): string {
    const id = this.getPokemonId(url);
    return `#${id.toString().padStart(3, '0')}`;
  }

  capitalize(name: string): string {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  goToDetail(name: string): void {
    this.router.navigate(['/pokemon', name]);
  }
}
