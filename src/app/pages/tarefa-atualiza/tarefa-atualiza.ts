import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TarefaService } from '../../services/tarefa';
import { ITarefa } from '../../models/tarefa.model';

@Component({
  selector: 'app-tarefa-atualiza',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './tarefa-atualiza.html',
  styleUrl: './tarefa-atualiza.css'
})
export class TarefaAtualiza implements OnInit {
  tarefa: ITarefa = {} as ITarefa;

  constructor(
    private tarefaService: TarefaService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id') || '';
    this.tarefa = { ...this.tarefaService.buscarPorId(id) };
  }

  selecionarCategoria(categoria: string): void {
    this.tarefa.categoria = categoria;
  }

  atualizar(): void {
    this.tarefaService.atualizar(this.tarefa);
    this.router.navigate(['/home']);
  }
}