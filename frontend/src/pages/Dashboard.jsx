
import { useEffect, useState } from "react";

import {
  buscarEquipamentos,
  buscarColaboradores,
  buscarEmprestimos,
  cadastrarEquipamento,
  atualizarEquipamento,
  excluirEquipamento,
  cadastrarColaborador,
  cadastrarEmprestimo,
  devolverEmprestimo
} from "../services/api";

import {
  LayoutDashboard,
  Monitor,
  Users,
  ArrowLeftRight,
  Bell,
  Search,
  Laptop,
  CheckCircle,
  Clock,
  UserRound,
  Plus,
  ArrowUpRight,
  Package,
  CalendarDays,
  Pencil,
  Trash2,
  X,
  Filter,
  ArrowLeft
} from "lucide-react";

function formatarData(data) {
  if (!data) return "—";

  const dataLocal = new Date(`${data}T00:00:00`);

  return Number.isNaN(dataLocal.getTime())
    ? "—"
    : dataLocal.toLocaleDateString("pt-BR");
}

function obterStatus(emprestimo) {
  if (emprestimo.dataDevolucao) return "Devolvido";

  const hoje = new Date();
  hoje.setHours(0, 0, 0, 0);

  const previsao = emprestimo.dataPrevistaDevolucao
    ? new Date(`${emprestimo.dataPrevistaDevolucao}T00:00:00`)
    : null;

  if (
    emprestimo.atrasado === true ||
    (previsao && previsao < hoje)
  ) {
    return "Atrasado";
  }

  return "Em andamento";
}

function Dashboard() {
  const [equipamentos, setEquipamentos] = useState([]);
  const [colaboradores, setColaboradores] = useState([]);
  const [emprestimos, setEmprestimos] = useState([]);

  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState("");
  const [pagina, setPagina] = useState("dashboard");

  const [pesquisa, setPesquisa] = useState("");
  const [filtroTipo, setFiltroTipo] = useState("");
  const [filtroDisponibilidade, setFiltroDisponibilidade] = useState("");

  const [modalAberto, setModalAberto] = useState(false);
  const [editando, setEditando] = useState(false);
  const [equipamentoId, setEquipamentoId] = useState(null);
  const [salvando, setSalvando] = useState(false);
  const [mensagem, setMensagem] = useState("");
  const [erroFormulario, setErroFormulario] = useState("");

  const [modalColaboradorAberto, setModalColaboradorAberto] = useState(false);
  const [salvandoColaborador, setSalvandoColaborador] = useState(false);
  const [erroColaborador, setErroColaborador] = useState("");

  const [modalEmprestimoAberto, setModalEmprestimoAberto] = useState(false);
  const [salvandoEmprestimo, setSalvandoEmprestimo] = useState(false);
  const [erroEmprestimo, setErroEmprestimo] = useState("");

  const [equipamentoSelecionado, setEquipamentoSelecionado] = useState("");
  const [colaboradorSelecionado, setColaboradorSelecionado] = useState("");
  const [filtroEmprestimo, setFiltroEmprestimo] = useState("todos");

  const formularioInicial = {
    nome: "",
    patrimonio: "",
    tipo: "NOTEBOOK",
    disponivel: true
  };

  const formularioColaboradorInicial = {
    nome: "",
    email: "",
    cargo: ""
  };

  const [formularioColaborador, setFormularioColaborador] = useState(
    formularioColaboradorInicial
  );

  const [formulario, setFormulario] = useState(formularioInicial);

  async function carregarDados() {
    setCarregando(true);
    setErro("");

    const resultados = await Promise.allSettled([
      buscarEquipamentos(),
      buscarColaboradores(),
      buscarEmprestimos()
    ]);

    const mensagensErro = [];

    if (resultados[0].status === "fulfilled") {
      setEquipamentos(resultados[0].value);
    } else {
      mensagensErro.push("equipamentos");
    }

    if (resultados[1].status === "fulfilled") {
      setColaboradores(resultados[1].value);
    } else {
      mensagensErro.push("colaboradores");
    }

    if (resultados[2].status === "fulfilled") {
      setEmprestimos(resultados[2].value);
    } else {
      mensagensErro.push("empréstimos");
    }

    if (mensagensErro.length) {
      setErro(`Não foi possível carregar: ${mensagensErro.join(", ")}.`);
    }

    setCarregando(false);
  }

  useEffect(() => {
    carregarDados();
  }, []);

  const disponiveis = equipamentos.filter(
    (equipamento) => equipamento.disponivel
  ).length;

  const emprestados = equipamentos.filter(
    (equipamento) => !equipamento.disponivel
  ).length;

  const emprestimosRecentes = [...emprestimos]
    .sort((a, b) => {
      return new Date(b.dataEmprestimo) - new Date(a.dataEmprestimo);
    })
    .slice(0, 5);

  const equipamentosFiltrados = equipamentos.filter((equipamento) => {
    const termo = pesquisa.toLowerCase();

    const correspondePesquisa =
      (equipamento.nome || "").toLowerCase().includes(termo) ||
      (equipamento.patrimonio || "").toLowerCase().includes(termo);

    const correspondeTipo =
      !filtroTipo || equipamento.tipo === filtroTipo;

    const correspondeDisponibilidade =
      filtroDisponibilidade === "" ||
      String(equipamento.disponivel) === filtroDisponibilidade;

    return (
      correspondePesquisa &&
      correspondeTipo &&
      correspondeDisponibilidade
    );
  });

  function abrirCadastro() {
    setFormulario(formularioInicial);
    setEquipamentoId(null);
    setEditando(false);
    setErroFormulario("");
    setModalAberto(true);
  }

  function abrirEdicao(equipamento) {
    setFormulario({
      nome: equipamento.nome || "",
      patrimonio: equipamento.patrimonio || "",
      tipo: equipamento.tipo || "NOTEBOOK",
      disponivel: equipamento.disponivel
    });

    setEquipamentoId(equipamento.id);
    setEditando(true);
    setErroFormulario("");
    setModalAberto(true);
  }

  function fecharModal() {
    if (salvando) return;

    setModalAberto(false);
    setErroFormulario("");
  }

  function atualizarCampo(evento) {
    const { name, value, type, checked } = evento.target;

    setFormulario((anterior) => ({
      ...anterior,
      [name]: type === "checkbox" ? checked : value
    }));
  }

  async function salvarEquipamento(evento) {
    evento.preventDefault();
    setErroFormulario("");
    setSalvando(true);

    const dados = {
      nome: formulario.nome.trim(),
      patrimonio: formulario.patrimonio.trim(),
      tipo: formulario.tipo,
      disponivel: formulario.disponivel
    };

    try {
      if (editando) {
        await atualizarEquipamento(equipamentoId, dados);
        setMensagem("Equipamento atualizado com sucesso!");
      } else {
        await cadastrarEquipamento(dados);
        setMensagem("Equipamento cadastrado com sucesso!");
      }

      setModalAberto(false);
      await carregarDados();
    } catch (error) {
      console.error(error);
      setErroFormulario(
        error.message || "Não foi possível salvar o equipamento."
      );
    } finally {
      setSalvando(false);
    }
  }

  async function removerEquipamento(equipamento) {
    const confirmar = window.confirm(
      `Deseja realmente excluir o equipamento "${equipamento.nome}"?`
    );

    if (!confirmar) return;

    setMensagem("");
    setErro("");

    try {
      await excluirEquipamento(equipamento.id);
      setMensagem("Equipamento excluído com sucesso!");
      await carregarDados();
    } catch (error) {
      console.error(error);
      setErro(
        "Não foi possível excluir. Verifique se o equipamento está vinculado a um empréstimo."
      );
    }
  }

  function navegar(destino) {
    setPagina(destino);
    setMensagem("");
    setErro("");
  }

  function abrirCadastroColaborador() {
    setFormularioColaborador(formularioColaboradorInicial);
    setErroColaborador("");
    setModalColaboradorAberto(true);
}

function fecharModalColaborador() {
  if (salvandoColaborador) return;

  setModalColaboradorAberto(false);
  setErroColaborador("");
}

function atualizarCampoColaborador(event) {
  const { name, value } = event.target;

  setFormularioColaborador((anterior) => ({
    ...anterior,
    [name]: value
  }));
}

async function salvarColaborador(event) {
    event.preventDefault();

    setErroColaborador("");

    if (!formularioColaborador.nome.trim() || !formularioColaborador.email.trim()) {
      setErroColaborador("Preencha o nome e o e-mail.");
      return;
    }

    try {
      setSalvandoColaborador(true);

      await cadastrarColaborador({
        nome: formularioColaborador.nome.trim(),
        email: formularioColaborador.email.trim(),
        cargo: formularioColaborador.cargo.trim()
      });

      setModalColaboradorAberto(false);
      setFormularioColaborador(formularioColaboradorInicial);

      await carregarDados();
    } catch (error) {
      console.error("Erro ao cadastrar colaborador:", error);
      setErroColaborador(
        "Não foi possível cadastrar. Verifique se esse e-mail já está cadastrado."
      );
    } finally {
      setSalvandoColaborador(false);
    }
  }

    function abrirCadastroEmprestimo() {
      setEquipamentoSelecionado("");
      setColaboradorSelecionado("");
      setErroEmprestimo("");
      setModalEmprestimoAberto(true);
  }

  function fecharModalEmprestimo() {
    if (salvandoEmprestimo) return;

    setModalEmprestimoAberto(false);
    setErroEmprestimo("");
  }

  async function salvarEmprestimo(event) {
    event.preventDefault();
    setErroEmprestimo("");

    if (!equipamentoSelecionado || !colaboradorSelecionado) {
      setErroEmprestimo("Selecione um equipamento e um colaborador.");
      return;
    }

    try {
      setSalvandoEmprestimo(true);

      await cadastrarEmprestimo(
        equipamentoSelecionado,
        colaboradorSelecionado
      );

      setModalEmprestimoAberto(false);
      setEquipamentoSelecionado("");
      setColaboradorSelecionado("");

      await carregarDados();
    } catch (error) {
      console.error("Erro ao cadastrar empréstimo:", error);
      setErroEmprestimo(
        "Não foi possível registrar o empréstimo. Verifique a disponibilidade do equipamento."
      );
    } finally {
      setSalvandoEmprestimo(false);
    }
  }

  async function registrarDevolucao(id) {
    const confirmar = window.confirm(
      "Deseja realmente registrar a devolução deste equipamento?"
    );

    if (!confirmar) return;

    try {
      await devolverEmprestimo(id);
      await carregarDados();
    } catch (error) {
      console.error("Erro ao registrar devolução:", error);
      alert("Não foi possível registrar a devolução.");
    }
  }

  return (
    <div className="dashboard">

      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">
            <Package size={23} />
          </div>
          <h2>Emprestimo<span>.</span></h2>
        </div>

        <p className="menu-label">MENU PRINCIPAL</p>

        <nav className="sidebar-nav">
          <a
            className={`nav-link ${pagina === "dashboard" ? "active" : ""}`}
            onClick={() => navegar("dashboard")}
          >
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </a>

          <a
            className={`nav-link ${pagina === "equipamentos" ? "active" : ""}`}
            onClick={() => navegar("equipamentos")}
          >
            <Monitor size={20} />
            <span>Equipamentos</span>
          </a>

          <a
            className="nav-link"
            onClick={() => navegar("colaboradores")}
          >
            <Users size={20} />
            <span>Colaboradores</span>
          </a>

          <a
            className="nav-link"
            onClick={() => navegar("emprestimos")}
          >
            <ArrowLeftRight size={20} />
            <span>Empréstimos</span>
          </a>
        </nav>

        <div className="sidebar-bottom">
          <div className="sidebar-profile">
            <div className="profile-avatar">T</div>
            <div>
              <strong>Administradora</strong>
              <span>Gestão do sistema</span>
            </div>
          </div>

          <p>Sistema de Controle v1.0</p>
        </div>
      </aside>

      <main className="main-content">

        <header className="topbar">
          <div className="page-heading">
            <span className="breadcrumb">
              Página inicial / {pagina === "dashboard" ? "" : pagina}
            </span>

            <h1>
              {pagina === "dashboard"
                ? "Dashboard"
                : pagina === "equipamentos"
                ? "Equipamentos"
                : pagina === "colaboradores"
                ? "Colaboradores"
                : "Empréstimos"}
            </h1>

            <p>
              {pagina === "dashboard"
                ? "Visão geral do sistema"
                : "Gerencie os registros do sistema"}
            </p>
          </div>

          <div className="topbar-actions">
            <button className="icon-button" aria-label="Pesquisar">
              <Search size={19} />
            </button>

            <button
              className="icon-button notification"
              aria-label="Notificações"
            >
              <Bell size={19} />
            </button>

            <div className="user-avatar">T</div>
          </div>
        </header>

        {mensagem && (
          <div className="success-message">
            {mensagem}
            <button onClick={() => setMensagem("")} aria-label="Fechar">
              <X size={16} />
            </button>
          </div>
        )}

        {erro && (
          <div className="error-message">
            {erro}
          </div>
        )}

        {pagina === "dashboard" && (
          <>
            <section className="welcome-banner">
              <div>
                <span className="welcome-tag">PAINEL DE CONTROLE</span>
                <h2>Visão geral do sistema</h2>
                <p>Gerencie equipamentos, colaboradores e empréstimos.</p>
              </div>

              <div className="banner-decoration">
                <Package size={85} strokeWidth={1} />
              </div>
            </section>

            <section className="section-heading">
              <div>
                <h2>Indicadores</h2>
                <p>Resumo do sistema</p>
              </div>
            </section>

            <section className="stats-grid">
              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon blue">
                    <Laptop size={23} />
                  </div>
                  <span className="stat-description">GERAL</span>
                </div>
                <p>Total de equipamentos</p>
                <h3>{carregando ? "..." : equipamentos.length}</h3>
                <span className="stat-footer">Cadastrados</span>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon green">
                    <CheckCircle size={23} />
                  </div>
                  <span className="stat-description">DISPONÍVEIS</span>
                </div>
                <p>Disponíveis</p>
                <h3>{carregando ? "..." : disponiveis}</h3>
                <span className="stat-footer">Prontos para uso</span>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon orange">
                    <ArrowLeftRight size={23} />
                  </div>
                  <span className="stat-description">EM USO</span>
                </div>
                <p>Emprestados</p>
                <h3>{carregando ? "..." : emprestados}</h3>
                <span className="stat-footer">Em utilização</span>
              </div>

              <div className="stat-card">
                <div className="stat-top">
                  <div className="stat-icon purple">
                    <UserRound size={23} />
                  </div>
                  <span className="stat-description">PESSOAS</span>
                </div>
                <p>Colaboradores</p>
                <h3>{carregando ? "..." : colaboradores.length}</h3>
                <span className="stat-footer">Cadastrados</span>
              </div>
            </section>

            <section className="bottom-grid">
              <div className="panel recent-panel">
                <div className="panel-header">
                  <div>
                    <h2>Empréstimos recentes</h2>
                    <p>Últimas movimentações</p>
                  </div>

                  <button
                    className="text-button"
                    onClick={() => navegar("emprestimos")}
                  >
                    Ver todos <ArrowUpRight size={16} />
                  </button>
                </div>

                {carregando ? (
                  <div className="empty-state">
                    <Clock size={25} />
                    <p>Carregando empréstimos...</p>
                  </div>
                ) : emprestimosRecentes.length === 0 ? (
                  <div className="empty-state">
                    <div className="empty-icon">
                      <ArrowLeftRight size={26} />
                    </div>
                    <h3>Nenhum empréstimo cadastrado</h3>
                    <p>Os empréstimos aparecerão aqui.</p>
                  </div>
                ) : (
                  <div className="table-container">
                    <table className="loans-table">
                      <thead>
                        <tr>
                          <th>Equipamento</th>
                          <th>Colaborador</th>
                          <th>Data</th>
                          <th>Devolução</th>
                          <th>Status</th>
                        </tr>
                      </thead>

                      <tbody>
                        {emprestimosRecentes.map((emprestimo) => {
                          const equipamento = equipamentos.find(
                            (item) => item.id == emprestimo.equipamentoId
                          );

                          const colaborador = colaboradores.find(
                            (item) => item.id == emprestimo.colaboradorId
                          );

                          const status = obterStatus(emprestimo);

                          return (
                            <tr key={emprestimo.id}>
                              <td>
                                <strong>
                                  {equipamento?.nome ||
                                    `Equipamento #${emprestimo.equipamentoId}`}
                                </strong>
                                <span className="table-subtext">
                                  {equipamento?.patrimonio || ""}
                                </span>
                              </td>

                              <td>
                                {colaborador?.nome ||
                                  `Colaborador #${emprestimo.colaboradorId}`}
                              </td>

                              <td>{formatarData(emprestimo.dataEmprestimo)}</td>

                              <td>
                                {formatarData(
                                  emprestimo.dataPrevistaDevolucao
                                )}
                              </td>

                              <td>
                                <span
                                  className={`status-badge ${
                                    status === "Devolvido"
                                      ? "status-returned"
                                      : status === "Atrasado"
                                      ? "status-late"
                                      : "status-active"
                                  }`}
                                >
                                  {status}
                                </span>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="panel quick-panel">
                <div className="panel-header">
                  <div>
                    <h2>Acesso rápido</h2>
                    <p>Atalhos do sistema</p>
                  </div>
                </div>

                <button
                  className="quick-action"
                  onClick={() => {
                    navegar("equipamentos");
                    abrirCadastro();
                  }}
                >
                  <div className="quick-icon blue">
                    <Plus size={20} />
                  </div>
                  <div>
                    <strong>Novo equipamento</strong>
                    <span>Cadastrar equipamento</span>
                  </div>
                  <ArrowUpRight size={17} />
                </button>

                <button
                  className="quick-action"
                  onClick={() => navegar("colaboradores")}
                >
                  <div className="quick-icon purple">
                    <UserRound size={20} />
                  </div>
                  <div>
                    <strong>Novo colaborador</strong>
                    <span>Cadastrar colaborador</span>
                  </div>
                  <ArrowUpRight size={17} />
                </button>

                <button
                  className="quick-action"
                  onClick={() => navegar("emprestimos")}
                >
                  <div className="quick-icon orange">
                    <CalendarDays size={20} />
                  </div>
                  <div>
                    <strong>Novo empréstimo</strong>
                    <span>Registrar movimentação</span>
                  </div>
                  <ArrowUpRight size={17} />
                </button>
              </div>
            </section>
          </>
        )}

        {pagina === "equipamentos" && (
          <section className="equipment-page">
            <div className="equipment-toolbar">
              <div>
                <h2>Todos os equipamentos</h2>
                <p>
                  {equipamentos.length} equipamento(s) cadastrado(s)
                </p>
              </div>

              <button
                className="primary-button"
                onClick={abrirCadastro}
              >
                <Plus size={18} />
                Novo equipamento
              </button>
            </div>

            <div className="equipment-filters">
              <div className="search-field">
                <Search size={18} />
                <input
                  type="text"
                  placeholder="Pesquisar por nome ou patrimônio..."
                  value={pesquisa}
                  onChange={(evento) => setPesquisa(evento.target.value)}
                />
              </div>

              <div className="filter-field">
                <Filter size={17} />
                <select
                  value={filtroTipo}
                  onChange={(evento) => setFiltroTipo(evento.target.value)}
                >
                  <option value="">Todos os tipos</option>
                  <option value="NOTEBOOK">Notebook</option>
                  <option value="MONITOR">Monitor</option>
                  <option value="HEADSET">Headset</option>
                </select>
              </div>

              <select
                className="availability-filter"
                value={filtroDisponibilidade}
                onChange={(evento) =>
                  setFiltroDisponibilidade(evento.target.value)
                }
              >
                <option value="">Todas as situações</option>
                <option value="true">Disponíveis</option>
                <option value="false">Emprestados</option>
              </select>
            </div>

            <div className="panel equipment-panel">
              {carregando ? (
                <div className="empty-state">
                  <Clock size={25} />
                  <p>Carregando equipamentos...</p>
                </div>
              ) : equipamentosFiltrados.length === 0 ? (
                <div className="empty-state">
                  <div className="empty-icon">
                    <Monitor size={26} />
                  </div>
                  <h3>Nenhum equipamento encontrado</h3>
                  <p>
                    Tente alterar os filtros ou cadastre um equipamento.
                  </p>
                </div>
              ) : (
                <div className="table-container">
                  <table className="loans-table equipment-table">
                    <thead>
                      <tr>
                        <th>Equipamento</th>
                        <th>Patrimônio</th>
                        <th>Tipo</th>
                        <th>Disponibilidade</th>
                        <th>Ações</th>
                      </tr>
                    </thead>

                    <tbody>
                      {equipamentosFiltrados.map((equipamento) => (
                        <tr key={equipamento.id}>
                          <td>
                            <strong>{equipamento.nome}</strong>
                          </td>

                          <td>{equipamento.patrimonio}</td>

                          <td>
                            {equipamento.tipo === "NOTEBOOK"
                              ? "Notebook"
                              : equipamento.tipo === "MONITOR"
                              ? "Monitor"
                              : "Headset"}
                          </td>

                          <td>
                            <span
                              className={`status-badge ${
                                equipamento.disponivel
                                  ? "status-returned"
                                  : "status-late"
                              }`}
                            >
                              {equipamento.disponivel
                                ? "Disponível"
                                : "Emprestado"}
                            </span>
                          </td>

                          <td>
                            <div className="equipment-actions">
                              <button
                                className="action-button edit-button"
                                title="Editar"
                                onClick={() => abrirEdicao(equipamento)}
                              >
                                <Pencil size={16} />
                              </button>

                              <button
                                className="action-button delete-button"
                                title="Excluir"
                                onClick={() => removerEquipamento(equipamento)}
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </section>
        )}

        {pagina === "colaboradores" && (
            <section className="equipment-page">
              <div className="equipment-toolbar">
                <div>
                  <h2>Todos os Colaboradores</h2>
                  <p>Gerencie os colaboradores cadastrados no sistema.</p>
                </div>

                <button
                  className="primary-button"
                  onClick={abrirCadastroColaborador}
                >
                  <Plus size={18} />
                  Novo colaborador
                </button>
              </div>

              <div className="equipment-filters">
                <div className="search-field">
                  <Search size={18} />
                  <input
                    type="text"
                    placeholder="Pesquisar por nome ou e-mail..."
                    value={pesquisa}
                    onChange={(event) => setPesquisa(event.target.value)}
                  />
                </div>
              </div>

              <div className="panel equipment-panel">
                <div className="equipment-table-wrapper">
                  <table className="equipment-table">
                    <thead>
                      <tr>
                        <th>Nome</th>
                        <th>E-mail</th>
                        <th>Cargo</th>
                      </tr>
                    </thead>

                    <tbody>
                      {colaboradores
                        .filter((colaborador) => {
                          const termo = pesquisa.toLowerCase();

                          return (
                            colaborador.nome?.toLowerCase().includes(termo) ||
                            colaborador.email?.toLowerCase().includes(termo)
                          );
                        })
                        .map((colaborador) => (
                          <tr key={colaborador.id}>
                            <td>{colaborador.nome}</td>
                            <td>{colaborador.email}</td>
                            <td>{colaborador.cargo || "—"}</td>
                          </tr>
                        ))}
                    </tbody>
                  </table>

                  {colaboradores.length === 0 && (
                    <p className="empty-message">
                      Nenhum colaborador cadastrado.
                    </p>
                  )}
                </div>
              </div>
            </section>
        )}


        {pagina === "emprestimos" && (
          <section className="equipment-page">
            <div className="equipment-toolbar">
              <div>
                <h2>Todos os Empréstimos</h2>
                <p>Gerencie os empréstimos e as devoluções de equipamentos.</p>
              </div>

              <button
                className="primary-button"
                onClick={abrirCadastroEmprestimo}
              >
                <Plus size={18} />
                Novo empréstimo
              </button>
            </div>

            <div className="equipment-filters">
              <div className="filter-field">
                <Filter size={18} />
                <select
                  value={filtroEmprestimo}
                  onChange={(event) => setFiltroEmprestimo(event.target.value)}
                >
                  <option value="todos">Todos os empréstimos</option>
                  <option value="andamento">Em andamento</option>
                  <option value="atrasado">Atrasados</option>
                  <option value="devolvido">Devolvidos</option>
                </select>
              </div>
            </div>

            <div className="panel equipment-panel">
              <div className="equipment-table-wrapper">
                <table className="equipment-table">
                  <thead>
                    <tr>
                      <th>Equipamento</th>
                      <th>Colaborador</th>
                      <th>Data do empréstimo</th>
                      <th>Previsão de devolução</th>
                      <th>Status</th>
                      <th>Ação</th>
                    </tr>
                  </thead>

                  <tbody>
                    {emprestimos
                      .filter((emprestimo) => {
                        const status = obterStatus(emprestimo);

                        if (filtroEmprestimo === "andamento") {
                          return status === "Em andamento";
                        }

                        if (filtroEmprestimo === "atrasado") {
                          return status === "Atrasado";
                        }

                        if (filtroEmprestimo === "devolvido") {
                          return status === "Devolvido";
                        }

                        return true;
                      })
                      .map((emprestimo) => {
                        const equipamento = equipamentos.find(
                          (item) => item.id === emprestimo.equipamentoId
                        );

                        const colaborador = colaboradores.find(
                          (item) => item.id === emprestimo.colaboradorId
                        );

                        const status = obterStatus(emprestimo);

                        return (
                          <tr key={emprestimo.id}>
                            <td>{equipamento?.nome || "Equipamento não encontrado"}</td>
                            <td>{colaborador?.nome || "Colaborador não encontrado"}</td>
                            <td>{formatarData(emprestimo.dataEmprestimo)}</td>
                            <td>{formatarData(emprestimo.dataPrevistaDevolucao)}</td>
                            <td>
                              <span
                                className={`status-badge ${
                                  status === "Atrasado"
                                    ? "status-late"
                                    : status === "Devolvido"
                                    ? "status-returned"
                                    : "status-active"
                                }`}
                              >
                                {status}
                              </span>
                            </td>
                            <td>
                              {status !== "Devolvido" ? (
                                <button
                                  className="primary-button"
                                  onClick={() => registrarDevolucao(emprestimo.id)}
                                >
                                  Devolver
                                </button>
                              ) : (
                                <span>—</span>
                              )}
                            </td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>

                {emprestimos.length === 0 && (
                  <p className="empty-message">
                    Nenhum empréstimo cadastrado.
                  </p>
                )}
              </div>
            </div>
          </section>
        )}

        <footer className="footer">
          <span>© 2026 Sistema de Empréstimos</span>
          <span>Controle de equipamentos</span>
        </footer>
      </main>

      {modalAberto && (
        <div className="modal-overlay" onClick={fecharModal}>
          <div
            className="equipment-modal"
            onClick={(evento) => evento.stopPropagation()}
          >
            <div className="modal-header">
              <div>
                <h2>
                  {editando ? "Editar equipamento" : "Novo equipamento"}
                </h2>
                <p>Preencha as informações abaixo</p>
              </div>

              <button
                className="modal-close"
                onClick={fecharModal}
                aria-label="Fechar"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={salvarEquipamento}>
              <label htmlFor="nome">Nome do equipamento</label>
              <input
                id="nome"
                name="nome"
                type="text"
                placeholder="Ex.: Notebook Dell"
                value={formulario.nome}
                onChange={atualizarCampo}
                required
              />

              <label htmlFor="patrimonio">Número do patrimônio</label>
              <input
                id="patrimonio"
                name="patrimonio"
                type="text"
                placeholder="Ex.: PAT-001"
                value={formulario.patrimonio}
                onChange={atualizarCampo}
                required
              />

              <label htmlFor="tipo">Tipo de equipamento</label>
              <select
                id="tipo"
                name="tipo"
                value={formulario.tipo}
                onChange={atualizarCampo}
                required
              >
                <option value="NOTEBOOK">Notebook</option>
                <option value="MONITOR">Monitor</option>
                <option value="HEADSET">Headset</option>
              </select>

              <label className="availability-checkbox">
                <input
                  type="checkbox"
                  name="disponivel"
                  checked={formulario.disponivel}
                  onChange={atualizarCampo}
                />
                Equipamento disponível para empréstimo
              </label>

              {erroFormulario && (
                <div className="error-message">
                  {erroFormulario}
                </div>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={fecharModal}
                  disabled={salvando}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={salvando}
                >
                  {salvando
                    ? "Salvando..."
                    : editando
                    ? "Salvar alterações"
                    : "Cadastrar equipamento"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {modalColaboradorAberto && (
        <div className="modal-overlay">
          <div className="equipment-modal">
            <div className="modal-header">
              <div>
                <h2>Novo colaborador</h2>
                <p>Preencha os dados do colaborador.</p>
              </div>

              <button
                className="modal-close"
                onClick={fecharModalColaborador}
                disabled={salvandoColaborador}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={salvarColaborador}>
              <div className="form-field">
                <label>Nome *</label>
                <input
                  type="text"
                  name="nome"
                  placeholder="Nome completo"
                  value={formularioColaborador.nome}
                  onChange={atualizarCampoColaborador}
                  required
                />
              </div>

              <div className="form-field">
                <label>E-mail *</label>
                <input
                  type="email"
                  name="email"
                  placeholder="email@empresa.com"
                  value={formularioColaborador.email}
                  onChange={atualizarCampoColaborador}
                  required
                />
              </div>

              <div className="form-field">
                <label>Cargo</label>
                <input
                  type="text"
                  name="cargo"
                  placeholder="Ex.: Desenvolvedor"
                  value={formularioColaborador.cargo}
                  onChange={atualizarCampoColaborador}
                />
              </div>

              {erroColaborador && (
                <p className="form-error">{erroColaborador}</p>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={fecharModalColaborador}
                  disabled={salvandoColaborador}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={salvandoColaborador}
                >
                  {salvandoColaborador ? "Salvando..." : "Cadastrar"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {modalEmprestimoAberto && (
        <div className="modal-overlay">
          <div className="equipment-modal">
            <div className="modal-header">
              <div>
                <h2>Novo empréstimo</h2>
                <p>Selecione o equipamento e o colaborador.</p>
              </div>

              <button
                className="modal-close"
                onClick={fecharModalEmprestimo}
                disabled={salvandoEmprestimo}
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={salvarEmprestimo}>
              <div className="form-field">
                <label>Equipamento *</label>

                <select
                  value={equipamentoSelecionado}
                  onChange={(event) =>
                    setEquipamentoSelecionado(event.target.value)
                  }
                  required
                >
                  <option value="">Selecione um equipamento</option>

                  {equipamentos
                    .filter((equipamento) => equipamento.disponivel)
                    .map((equipamento) => (
                      <option key={equipamento.id} value={equipamento.id}>
                        {equipamento.nome} - {equipamento.patrimonio}
                      </option>
                    ))}
                </select>
              </div>

              <div className="form-field">
                <label>Colaborador *</label>

                <select
                  value={colaboradorSelecionado}
                  onChange={(event) =>
                    setColaboradorSelecionado(event.target.value)
                  }
                  required
                >
                  <option value="">Selecione um colaborador</option>

                  {colaboradores.map((colaborador) => (
                    <option key={colaborador.id} value={colaborador.id}>
                      {colaborador.nome}
                    </option>
                  ))}
                </select>
              </div>

              <p className="form-hint">
                O prazo de devolução será calculado automaticamente em 14 dias.
              </p>

              {erroEmprestimo && (
                <p className="form-error">{erroEmprestimo}</p>
              )}

              <div className="modal-actions">
                <button
                  type="button"
                  className="secondary-button"
                  onClick={fecharModalEmprestimo}
                  disabled={salvandoEmprestimo}
                >
                  Cancelar
                </button>

                <button
                  type="submit"
                  className="primary-button"
                  disabled={salvandoEmprestimo}
                >
                  {salvandoEmprestimo ? "Salvando..." : "Registrar empréstimo"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
