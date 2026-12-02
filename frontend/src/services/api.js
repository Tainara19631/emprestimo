
const API_URL = "https://emprestimo-zxaz.onrender.com";

export async function buscarEquipamentos() {
  const resposta = await fetch(`${API_URL}/equipamentos`);

  if (!resposta.ok) {
    throw new Error("Erro ao buscar equipamentos");
  }

  return resposta.json();
}

export async function cadastrarEquipamento(equipamento) {
  const resposta = await fetch(`${API_URL}/equipamentos`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(equipamento)
  });

  if (!resposta.ok) {
    throw new Error("Erro ao cadastrar equipamento");
  }

  return resposta.json();
}

export async function atualizarEquipamento(id, equipamento) {
  const resposta = await fetch(`${API_URL}/equipamentos/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(equipamento)
  });

  if (!resposta.ok) {
    throw new Error("Erro ao atualizar equipamento");
  }

  return resposta.json();
}

export async function excluirEquipamento(id) {
  const resposta = await fetch(`${API_URL}/equipamentos/${id}`, {
    method: "DELETE"
  });

  if (!resposta.ok) {
    throw new Error("Erro ao excluir equipamento");
  }
}

export async function buscarColaboradores() {
  const resposta = await fetch(`${API_URL}/colaboradores`);

  if (!resposta.ok) {
    throw new Error("Erro ao buscar colaboradores");
  }

  return resposta.json();
}

export async function buscarEmprestimos() {
  const resposta = await fetch(`${API_URL}/emprestimos`);

  if (!resposta.ok) {
    throw new Error("Erro ao buscar empréstimos");
  }

  return resposta.json();
}

export async function cadastrarColaborador(colaborador) {
  const resposta = await fetch(`${API_URL}/colaboradores`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(colaborador)
  });

  if (!resposta.ok) {
    throw new Error("Erro ao cadastrar colaborador");
  }

  return resposta.json();
}

export async function cadastrarEmprestimo(equipamentoId, colaboradorId) {
  const resposta = await fetch(
    `${API_URL}/emprestimos?equipamentoId=${equipamentoId}&colaboradorId=${colaboradorId}`,
    {
      method: "POST"
    }
  );

  if (!resposta.ok) {
    throw new Error("Erro ao cadastrar empréstimo");
  }

  return resposta.json();
}

export async function devolverEmprestimo(id) {
  const resposta = await fetch(
    `${API_URL}/emprestimos/${id}/devolucao`,
    {
      method: "PUT"
    }
  );

  if (!resposta.ok) {
    throw new Error("Erro ao registrar devolução");
  }

  return resposta.json();
}