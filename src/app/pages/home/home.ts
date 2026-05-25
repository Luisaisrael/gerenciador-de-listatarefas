import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; //para usar *ngFor e outras diretivas comuns
import { Router } from '@angular/router';
import { TarefaService } from '../../services/tarefa';
import { ITarefa } from '../../models/tarefa.model';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home implements OnInit {
  tarefas: ITarefa[] = [];

  constructor(private tarefaService: TarefaService, private router: Router) {}

  ngOnInit(): void {
    this.tarefas = this.tarefaService.listar();
  }

  deletar(id: string): void {
    this.tarefaService.deletar(id);
    this.tarefas = this.tarefaService.listar();
  }

  editar(id: string): void {
    this.router.navigate(['/tarefa-atualiza', id]);
  }

  adicionar(): void {
    this.router.navigate(['/tarefa-nova']);
  }
}