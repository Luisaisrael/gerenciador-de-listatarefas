interface ITarefa { // Define a interface ITarefa para representar a estrutura de uma tarefa
  id: string;
  nome: string;
  data: string;
  prioridade: string;
  categoria: string;
}

function createITarefa() {
  return {
    id: '',
    nome: '',
    data: '',
    categoria: '',
    prioridade: ''
  };
}

export type { ITarefa }; // Exporta a interface ITarefa para ser usada em outros arquivos
export { createITarefa };// Exporta a função createITarefa para criar um objeto ITarefa vazio, útil para inicialização.