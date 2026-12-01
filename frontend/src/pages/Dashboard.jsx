
import { useEffect, useState } from "react";
import {
  buscarEquipamentos,
  buscarColaboradores,
  buscarEmprestimos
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
  CalendarDays
} from "lucide-react";

function Dashboard() {
    const [equipamentos, setEquipamentos] = useState([]);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState("");
    const [colaboradores, setColaboradores] = useState([]);
    const [carregandoColaboradores, setCarregandoColaboradores] = useState(true);
    const [emprestimos, setEmprestimos] = useState([]);
    const [carregandoEmprestimos, setCarregandoEmprestimos] = useState(true);

useEffect(() => {
  async function carregarEquipamentos() {
    try {
      const dados = await buscarEquipamentos();
      setEquipamentos(dados);
    } catch (error) {
      setErro("Não foi possível carregar os equipamentos.");
      console.error(error);
    } finally {
      setCarregando(false);
    }
  }

  carregarEquipamentos();
}, []);

useEffect(() => {
  async function carregarColaboradores() {
    try {
      const dados = await buscarColaboradores();
      setColaboradores(dados);
    } catch (error) {
      console.error("Erro ao buscar colaboradores:", error);
    } finally {
      setCarregandoColaboradores(false);
    }
  }

  carregarColaboradores();
}, []);

useEffect(() => {
  async function carregarEmprestimos() {
    try {
      const dados = await buscarEmprestimos();
      setEmprestimos(dados);
    } catch (error) {
      console.error("Erro ao buscar empréstimos:", error);
    } finally {
      setCarregandoEmprestimos(false);
    }
  }

  carregarEmprestimos();
}, []);
console.log("Empréstimos recebidos da API:", emprestimos);
console.log("Carregando empréstimos:", carregandoEmprestimos);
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
          <a className="nav-link active">
            <LayoutDashboard size={20} />
            <span>Dashboard</span>
          </a>

          <a className="nav-link">
            <Monitor size={20} />
            <span>Equipamentos</span>
          </a>

          <a className="nav-link">
            <Users size={20} />
            <span>Colaboradores</span>
          </a>

          <a className="nav-link">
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
            <span className="breadcrumb">Página inicial /</span>
            <h1>Dashboard</h1>
            <p>Bem-vinda! Aqui está o resumo do seu sistema.</p>
          </div>

          <div className="topbar-actions">
            <button className="icon-button" aria-label="Pesquisar">
              <Search size={19} />
            </button>

            <button className="icon-button notification" aria-label="Notificações">
              <Bell size={19} />
              <span></span>
            </button>

            <div className="user-avatar">T</div>
          </div>
        </header>

        <section className="welcome-banner">
          <div>
            <span className="welcome-tag">PAINEL DE CONTROLE</span>
            <h2>Visão geral do sistema</h2>
            <p>
              Acompanhe seus equipamentos, colaboradores e empréstimos
              em um só lugar.
            </p>
          </div>

          <div className="banner-decoration">
            <Package size={90} strokeWidth={1} />
          </div>
        </section>

        <section className="section-heading">
          <div>
            <h2>Indicadores</h2>
            <p>Resumo atualizado do seu sistema</p>
          </div>

          <span className="update-label">
            <Clock size={15} />
            Dados da API em breve
          </span>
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
            <span className="stat-footer">Equipamentos cadastrados</span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon green">
                <CheckCircle size={23} />
              </div>
              <span className="stat-description">DISPONÍVEIS</span>
            </div>
            <p>Disponíveis</p>
            <h3>
              {carregando
                ? "..."
                : equipamentos.filter((equipamento) => equipamento.disponivel).length}
            </h3>
                        <span className="stat-footer">Prontos para empréstimo</span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon orange">
                <ArrowLeftRight size={23} />
              </div>
              <span className="stat-description">EM USO</span>
            </div>
            <p>Emprestados</p>
            <h3>
              {carregando
                ? "..."
                : equipamentos.filter((equipamento) => !equipamento.disponivel).length}
            </h3>
            <span className="stat-footer">Com colaboradores</span>
          </div>

          <div className="stat-card">
            <div className="stat-top">
              <div className="stat-icon purple">
                <UserRound size={23} />
              </div>
              <span className="stat-description">PESSOAS</span>
            </div>
            <p>Colaboradores</p>
            <h3>
              {carregandoColaboradores ? "..." : colaboradores.length}
            </h3>
            <span className="stat-footer">Cadastrados no sistema</span>
          </div>
        </section>

        <section className="bottom-grid">
          <div className="panel recent-panel">
            <div className="panel-header">
              <div>
                <h2>Empréstimos recentes</h2>
                <p>Acompanhe as últimas movimentações</p>
              </div>

              <button className="text-button">
                Ver todos <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="empty-state">
              <div className="empty-icon">
                <ArrowLeftRight size={28} />
              </div>
              <h3>Nenhum empréstimo exibido</h3>
              <p>
                Quando houver movimentações, elas aparecerão aqui.
              </p>
            </div>
          </div>

          <div className="panel quick-panel">
            <div className="panel-header">
              <div>
                <h2>Acesso rápido</h2>
                <p>Atalhos do sistema</p>
              </div>
            </div>

            <button className="quick-action">
              <div className="quick-icon blue">
                <Plus size={20} />
              </div>
              <div>
                <strong>Novo equipamento</strong>
                <span>Cadastrar equipamento</span>
              </div>
              <ArrowUpRight size={17} />
            </button>

            <button className="quick-action">
              <div className="quick-icon purple">
                <UserRound size={20} />
              </div>
              <div>
                <strong>Novo colaborador</strong>
                <span>Cadastrar colaborador</span>
              </div>
              <ArrowUpRight size={17} />
            </button>

            <button className="quick-action">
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

        <footer className="footer">
          <span>© 2026 Sistema de Empréstimos</span>
          <span>Desenvolvido para controle de equipamentos</span>
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
