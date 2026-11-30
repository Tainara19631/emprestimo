const API_URL = "https://emprestimo-zxaz.onrender.com";

export async function buscarEquipamentos() {
  const resposta = await fetch(`${API_URL}/equipamentos`);

  if (!resposta.ok) {
    throw new Error("Erro ao buscar equipamentos");
  }

  return resposta.json();
}