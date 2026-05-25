import { Injectable } from '@angular/core';
import { ITarefa, createITarefa } from '../models/tarefa.model';

@Injectable({
  providedIn: 'root'
})
export class TarefaService {

  private tarefas: ITarefa[] = [];

  listar(): ITarefa[] {
    return this.tarefas;
  }

  cadastrar(tarefa: ITarefa): void {
    tarefa.id = new Date().getTime().toString(); // gera um id único
    this.tarefas.push(tarefa);
  }

  buscarPorId(id: string): ITarefa {
    return this.tarefas.find(t => t.id === id) || createITarefa();
  }

  atualizar(tarefaAtualizada: ITarefa): void {
    const index = this.tarefas.findIndex(t => t.id === tarefaAtualizada.id);
    if (index !== -1) {
      this.tarefas[index] = tarefaAtualizada;
    }
  }

  deletar(id: string): void {
    this.tarefas = this.tarefas.filter(t => t.id !== id);
  }
}
