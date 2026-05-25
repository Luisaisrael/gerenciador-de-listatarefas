import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home} from './pages/home/home';
import { TarefaNova} from './pages/tarefa-nova/tarefa-nova';
import { TarefaAtualiza } from './pages/tarefa-atualiza/tarefa-atualiza';


export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'tarefa-nova', component: TarefaNova},
  { path: 'tarefa-atualiza/:id', component: TarefaAtualiza },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }