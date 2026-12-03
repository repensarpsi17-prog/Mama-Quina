import { useMemo, useState } from "react";
import { ArrowLeft, Bell, Building2, CalendarDays, ChevronRight, CircleDollarSign, ClipboardList, LayoutDashboard, LogOut, Menu, Search, Users, X } from "lucide-react";

type Section = "overview" | "requests" | "clients" | "partners";
type RequestStatus = "Nova" | "Em análise" | "Proposta enviada" | "Confirmada" | "Concluída";

const demoRequests = [
  { id: "MQ-001", client: "Mariana Costa", service: "Viagem & hospedagem", date: "03 dez 2026", status: "Em análise" as RequestStatus },
  { id: "MQ-002", client: "André Martins", service: "Mobilidade executiva", date: "02 dez 2026", status: "Proposta enviada" as RequestStatus },
  { id: "MQ-003", client: "Sofia Almeida", service: "Experiência gastronômica", date: "01 dez 2026", status: "Nova" as RequestStatus },
  { id: "MQ-004", client: "Rafael Nunes", service: "Evento especial", date: "30 nov 2026", status: "Confirmada" as RequestStatus },
];
const demoClients = [
  { name: "Mariana Costa", contact: "Contato a confirmar", requests: 3, since: "Dez 2026" },
  { name: "André Martins", contact: "Contato a confirmar", requests: 1, since: "Dez 2026" },
  { name: "Sofia Almeida", contact: "Contato a confirmar", requests: 2, since: "Dez 2026" },
];
const demoPartners = [
  { name: "Hospedagem & viagens", type: "Categoria de parceiros", status: "A cadastrar" },
  { name: "Mobilidade executiva", type: "Categoria de parceiros", status: "A cadastrar" },
  { name: "Gastronomia & eventos", type: "Categoria de parceiros", status: "A cadastrar" },
];

export default function Admin() {
  const [section, setSection] = useState<Section>("overview");
  const [search, setSearch] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [statuses, setStatuses] = useState<Record<string, RequestStatus>>(
    Object.fromEntries(demoRequests.map((item) => [item.id, item.status]))
  );
  const requests = useMemo(() => demoRequests.filter((item) =>
    [item.id, item.client, item.service].join(" ").toLowerCase().includes(search.toLowerCase())
  ), [search]);
  const nav = [
    { id: "overview" as Section, label: "Visão geral", icon: LayoutDashboard },
    { id: "requests" as Section, label: "Solicitações", icon: ClipboardList },
    { id: "clients" as Section, label: "Clientes", icon: Users },
    { id: "partners" as Section, label: "Parceiros", icon: Building2 },
  ];
  const title = nav.find((item) => item.id === section)?.label ?? "Visão geral";

  return <div className="admin-shell">
    <aside className={mobileOpen ? "admin-sidebar admin-sidebar-open" : "admin-sidebar"}>
      <div className="admin-brand"><span>MAMA QUINA</span><small>PRIVATE CONCIERGE</small></div>
      <div className="admin-nav-label">GESTÃO</div>
      {nav.map((item) => <button key={item.id} className={section === item.id ? "admin-nav-item active" : "admin-nav-item"} onClick={() => { setSection(item.id); setMobileOpen(false); }}><item.icon size={17}/>{item.label}<ChevronRight size={14}/></button>)}
      <div className="admin-sidebar-bottom"><span>ÁREA ADMINISTRATIVA</span><a href="/"><ArrowLeft size={15}/> Voltar ao site</a></div>
    </aside>
    {mobileOpen && <button className="admin-mobile-scrim" aria-label="Fechar menu" onClick={() => setMobileOpen(false)} />}
    <div className="admin-main">
      <header className="admin-topbar">
        <button className="admin-mobile-menu" aria-label="Abrir menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
        <div><span className="admin-top-kicker">MAMA QUINA / ADMINISTRAÇÃO</span><h1>{title}</h1></div>
        <div className="admin-top-actions"><span className="admin-demo-tag">MODO DEMONSTRAÇÃO</span><button aria-label="Notificações"><Bell size={18}/></button></div>
      </header>
      <main className="admin-content">
        <div className="admin-notice"><strong>Protótipo administrativo</strong><span>Os registros exibidos são fictícios e servem apenas para demonstrar a organização do painel. Nenhum dado é salvo.</span></div>
        {section === "overview" && <>
          <div className="admin-welcome"><div><p className="admin-eyebrow">CENTRAL DE OPERAÇÕES</p><h2>Bem-vindo à Mama Quina.</h2><p>Acompanhe solicitações e organize a experiência de cada cliente.</p></div><CalendarDays size={28}/></div>
          <div className="admin-stat-grid">
            <article><span>Solicitações demonstrativas</span><strong>04</strong><small><ClipboardList size={14}/> Registros de exemplo</small></article>
            <article><span>Clientes demonstrativos</span><strong>03</strong><small><Users size={14}/> Registros de exemplo</small></article>
            <article><span>Em acompanhamento</span><strong>02</strong><small><CalendarDays size={14}/> Aguardando andamento</small></article>
            <article><span>Parceiros cadastrados</span><strong>00</strong><small><Building2 size={14}/> Estrutura inicial</small></article>
          </div>
          <section className="admin-panel"><div className="admin-panel-heading"><div><p className="admin-eyebrow">ACOMPANHAMENTO</p><h3>Solicitações recentes</h3></div><button onClick={() => setSection("requests")}>Ver todas <ChevronRight size={15}/></button></div><RequestTable requests={requests} statuses={statuses} setStatuses={setStatuses}/></section>
        </>}
        {section === "requests" && <section className="admin-panel"><div className="admin-panel-heading"><div><p className="admin-eyebrow">RELACIONAMENTO</p><h3>Solicitações de atendimento</h3><p>Atualize o status para acompanhar cada etapa.</p></div></div><div className="admin-search"><Search size={16}/><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Buscar por cliente, código ou serviço"/></div><RequestTable requests={requests} statuses={statuses} setStatuses={setStatuses}/></section>}
        {section === "clients" && <section className="admin-panel"><div className="admin-panel-heading"><div><p className="admin-eyebrow">RELACIONAMENTO</p><h3>Clientes</h3><p>Área preparada para histórico e preferências de atendimento.</p></div><button className="admin-outline-button" disabled>+ Novo cliente</button></div><div className="admin-table-wrap"><table><thead><tr><th>CLIENTE</th><th>CONTATO</th><th>SOLICITAÇÕES</th><th>DESDE</th></tr></thead><tbody>{demoClients.map((client) => <tr key={client.name}><td><strong>{client.name}</strong></td><td>{client.contact}</td><td>{client.requests}</td><td>{client.since}</td></tr>)}</tbody></table></div><p className="admin-footnote">Cadastro real será ativado após definirmos armazenamento seguro e política de privacidade.</p></section>}
        {section === "partners" && <section className="admin-panel"><div className="admin-panel-heading"><div><p className="admin-eyebrow">REDE DE SERVIÇOS</p><h3>Parceiros</h3><p>Organização inicial das categorias da rede Mama Quina.</p></div><button className="admin-outline-button" disabled>+ Novo parceiro</button></div><div className="admin-table-wrap"><table><thead><tr><th>CATEGORIA</th><th>TIPO</th><th>SITUAÇÃO</th></tr></thead><tbody>{demoPartners.map((partner) => <tr key={partner.name}><td><strong>{partner.name}</strong></td><td>{partner.type}</td><td><span className="admin-status status-new">{partner.status}</span></td></tr>)}</tbody></table></div><p className="admin-footnote">Nenhuma empresa ou profissional está sendo apresentado como parceiro confirmado.</p></section>}
        <footer className="admin-footer"><span>MAMA QUINA · PRIVATE CONCIERGE</span><span>Estrutura inicial do painel administrativo</span></footer>
      </main>
    </div>
  </div>;
}

function RequestTable({ requests, statuses, setStatuses }: {
  requests: typeof demoRequests;
  statuses: Record<string, RequestStatus>;
  setStatuses: React.Dispatch<React.SetStateAction<Record<string, RequestStatus>>>;
}) {
  const options: RequestStatus[] = ["Nova", "Em análise", "Proposta enviada", "Confirmada", "Concluída"];
  return <div className="admin-table-wrap"><table><thead><tr><th>CÓDIGO</th><th>CLIENTE</th><th>SOLICITAÇÃO</th><th>DATA</th><th>STATUS</th></tr></thead><tbody>{requests.map((item) => <tr key={item.id}><td className="admin-code">{item.id}</td><td><strong>{item.client}</strong></td><td>{item.service}</td><td>{item.date}</td><td><select className="admin-status-select" value={statuses[item.id] ?? item.status} onChange={(event) => setStatuses((current) => ({ ...current, [item.id]: event.target.value as RequestStatus }))}>{options.map((option) => <option key={option}>{option}</option>)}</select></td></tr>)}</tbody></table>{requests.length === 0 && <p className="admin-empty">Nenhuma solicitação encontrada.</p>}</div>;
}
