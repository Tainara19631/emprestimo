const API_URL = "https://emprestimo-zxaz.onrender.com";

export async function buscarEquipamentos() {
  const resposta = await fetch(`${API_URL}/equipamentos`);

  if (!resposta.ok) {
    throw new Error("Erro ao buscar equipamentos");
  }

  return resposta.json();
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