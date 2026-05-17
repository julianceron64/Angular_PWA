import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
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
  imports: [CommonModule, FormsModule],
  templateUrl: './tipos.html',
  styleUrl: './tipos.css'
})
export class TiposComponent implements OnInit {
  types: TypeResult[] = [];
  selectedType = '';
  pokemonByType: TypePokemonEntry[] = [];
  loadingTypes = true;
  loadingPokemons = false;

  constructor(private pokemonService: PokemonService, private router: Router) {}

  ngOnInit(): void {
    this.pokemonService.getTypes().subscribe({
      next: (data) => {
        this.types = data.results;
        this.loadingTypes = false;
      },
      error: () => { this.loadingTypes = false; }
    });
  }

  onTypeChange(): void {
    if (!this.selectedType) {
      this.pokemonByType = [];
      return;
    }
    this.loadingPokemons = true;
    this.pokemonByType = [];
    this.pokemonService.getPokemonsByType(this.selectedType).subscribe({
      next: (data) => {
        this.pokemonByType = data.pokemon
          .slice(0, 50)
          .map(entry => ({
            name: entry.pokemon.name,
            id: this.extractId(entry.pokemon.url)
          }));
        this.loadingPokemons = false;
      },
      error: () => { this.loadingPokemons = false; }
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
