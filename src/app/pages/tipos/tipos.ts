import { Component, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';
import { TypeResult } from '../../interfaces/type.interface';

interface TypePokemonEntry {
  name: string;
  id: number;
}

@Component({
  selector: 'app-tipos',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tipos.html',
  styleUrl: './tipos.css'
})
export class TiposComponent implements OnInit {
  types = signal<TypeResult[]>([]);
  selectedType = signal('');
  pokemonByType = signal<TypePokemonEntry[]>([]);
  loadingTypes = signal(true);
  loadingPokemons = signal(false);

  constructor(private pokemonService: PokemonService, private router: Router) {}

  ngOnInit(): void {
    this.pokemonService.getTypes().subscribe({
      next: (data) => {
        this.types.set(data.results);
        this.loadingTypes.set(false);
      },
      error: () => this.loadingTypes.set(false)
    });
  }

  onTypeChange(value: string): void {
    this.selectedType.set(value);
    if (!value) {
      this.pokemonByType.set([]);
      return;
    }
    this.loadingPokemons.set(true);
    this.pokemonByType.set([]);
    this.pokemonService.getPokemonsByType(value).subscribe({
      next: (data) => {
        const entries = data.pokemon.slice(0, 50).map(entry => ({
          name: entry.pokemon.name,
          id: this.extractId(entry.pokemon.url)
        }));
        this.pokemonByType.set(entries);
        this.loadingPokemons.set(false);
      },
      error: () => this.loadingPokemons.set(false)
    });
  }

  extractId(url: string): number {
    const parts = url.split('/').filter(p => p);
    return parseInt(parts[parts.length - 1], 10);
  }

  capitalize(name: string): string {
    return name.charAt(0).toUpperCase() + name.slice(1);
  }

  formatId(id: number): string {
    return `#${id.toString().padStart(3, '0')}`;
  }

  goToDetail(name: string): void {
    this.router.navigate(['/pokemon', name]);
  }
}
