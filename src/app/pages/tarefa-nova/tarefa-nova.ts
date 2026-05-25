import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { TarefaService } from '../../services/tarefa';
import { ITarefa, createITarefa } from '../../models/tarefa.model';

@Component({
  selector: 'app-tarefa-nova',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tarefa-nova.html',
  styleUrl: './tarefa-nova.css'
})
export class TarefaNova {
  tarefa: ITarefa = createITarefa(); //

  constructor(private tarefaService: TarefaService, private router: Router) {}

  selecionarCategoria(categoria: string): void {
    this.tarefa.categoria = categoria;
  }

  salvar(): void {
    this.tarefaService.cadastrar(this.tarefa);
    this.router.navigate(['/home']);
  }
}
