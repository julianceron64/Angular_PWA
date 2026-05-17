import { Routes } from '@angular/router';
import { PokemonListComponent } from './pages/pokemon-list/pokemon-list';
import { PokemonDetailComponent } from './pages/pokemon-detail/pokemon-detail';
import { FavoritosComponent } from './pages/favoritos/favoritos';
import { TiposComponent } from './pages/tipos/tipos';

export const routes: Routes = [
  { path: 'pokemon', component: PokemonListComponent },
  { path: 'pokemon/:name', component: PokemonDetailComponent },
  { path: 'favoritos', component: FavoritosComponent },
  { path: 'tipos', component: TiposComponent },
  { path: '**', redirectTo: 'pokemon' }
];
