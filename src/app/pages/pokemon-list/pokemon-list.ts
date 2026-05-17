import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { PokemonService } from '../../services/pokemon.service';
import { PokemonListResult } from '../../interfaces/pokemon-list.interface';

@Component({
  selector: 'app-pokemon-list',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pokemon-list.html',
  styleUrl: './pokemon-list.css'
})
export class PokemonListComponent implements OnInit {
  allPokemons: PokemonListResult[] = [];
  filteredPokemons: PokemonListResult[] = [];
  searchTerm = '';
  loading = true;

  constructor(private pokemonService: PokemonService, private router: Router) {}

  ngOnInit(): void {
    this.pokemonService.getPokemons().subscribe({
      next: (data) => {
        this.allPokemons = data.results;
        this.filteredPokemons = data.results;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  onSearch(): void {
    const term = this.searchTerm.toLowerCase().trim();
    this.filteredPokemons = this.allPokemons.filter(p => p.name.includes(term));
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
