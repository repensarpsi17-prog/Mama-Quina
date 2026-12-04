import { useEffect, useMemo, useState, type FormEvent } from "react";
import { ArrowLeft, Bell, Building2, CalendarDays, ChevronRight, ClipboardList, LayoutDashboard, LogOut, Menu, Search, Users, X } from "lucide-react";
import { supabase, supabaseConfigured } from "./lib/supabase";

type Section = "overview" | "requests" | "clients" | "partners";
type Status = "new" | "reviewing" | "proposal_sent" | "confirmed" | "in_service" | "completed" | "waiting_client" | "declined" | "cancelled";
type RequestRow = { id: string; reference_code: string; client_name: string; client_email: string; category: string; requested_period: string | null; created_at: string; status: Status; details: string };
type ClientRow = { id: string; full_name: string; email: string; country: string; preferred_language: string; created_at: string };
type PartnerRow = { id: string; business_name: string; category: string; service_area: string | null; verification_status: string };

const labels: Record<Status, string> = {
  new: "Nova", reviewing: "Em análise", proposal_sent: "Proposta enviada", confirmed: "Confirmada",
  in_service: "Em atendimento", completed: "Concluída", waiting_client: "Aguardando cliente",
  declined: "Não aceita", cancelled: "Cancelada",
};
const options = Object.keys(labels) as Status[];
const dateLabel = (value: string) => new Date(value).toLocaleDateString("pt-BR", { day: "2-digit", month: "short", year: "numeric" });

export default function Admin() {
  const [section, setSection] = useState<Section>("overview");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [profileName, setProfileName] = useState("Administrador");
  const [requests, setRequests] = useState<RequestRow[]>([]);
  const [clients, setClients] = useState<ClientRow[]>([]);
  const [partners, setPartners] = useState<PartnerRow[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [authenticated, setAuthenticated] = useState(false);
  const [error, setError] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  async function loadData() {
    if (!supabase) return;
    setLoading(true);
    setError("");
    const [requestResult, clientResult, partnerResult] = await Promise.all([
      supabase.from("concierge_requests").select("id,reference_code,client_name,client_email,category,requested_period,created_at,status,details").order("created_at", { ascending: false }).limit(200),
      supabase.from("clients").select("id,full_name,email,country,preferred_language,created_at").order("created_at", { ascending: false }).limit(200),
      supabase.from("partners").select("id,business_name,category,service_area,verification_status").order("created_at", { ascending: false }).limit(200),
    ]);
    const failure = requestResult.error || clientResult.error || partnerResult.error;
    if (failure) setError("Não foi possível carregar os dados. Confirme as permissões e a conexão do Supabase.");
    setRequests((requestResult.data ?? []) as RequestRow[]);
    setClients((clientResult.data ?? []) as ClientRow[]);
    setPartners((partnerResult.data ?? []) as PartnerRow[]);
    setLoading(false);
  }

  async function verifySession() {
    if (!supabase) return;
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) return;
    const { data: profile, error: profileError } = await supabase.from("staff_profiles")
      .select("display_name,role,active").eq("user_id", session.user.id).maybeSingle();
    if (profileError || !profile || profile.active !== true || !["admin", "concierge"].includes(profile.role)) {
      await supabase.auth.signOut();
      setError("Este usuário não possui um perfil administrativo ativo.");
      return;
    }
    setUserEmail(session.user.email ?? "");
    setProfileName(profile.display_name || "Equipe Mama Quina");
    setAuthenticated(true);
    await loadData();
  }

  useEffect(() => { void verifySession(); }, []);

  async function signIn(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!supabase) return;
    setLoading(true);
    setError("");
    const { data, error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
    if (authError || !data.user) {
      setError("E-mail ou senha inválidos. Verifique os dados e tente novamente.");
      setLoading(false);
      return;
    }
    const { data: profile, error: profileError } = await supabase.from("staff_profiles")
      .select("display_name,role,active").eq("user_id", data.user.id).maybeSingle();
    if (profileError || !profile || profile.active !== true || !["admin", "concierge"].includes(profile.role)) {
      await supabase.auth.signOut();
      setError("O acesso foi recusado: não encontramos um perfil administrativo ativo para este usuário.");
      setLoading(false);
      return;
    }
    setUserEmail(data.user.email ?? "");
    setProfileName(profile.display_name || "Equipe Mama Quina");
    setAuthenticated(true);
    setPassword("");
    await loadData();
  }

  async function signOut() {
    await supabase?.auth.signOut();
    setAuthenticated(false);
    setRequests([]);
    setClients([]);
    setPartners([]);
  }

  async function changeStatus(id: string, status: Status) {
    if (!supabase) return;
    const { error: updateError } = await supabase.from("concierge_requests").update({ status, updated_at: new Date().toISOString() }).eq("id", id);
    if (updateError) setError("Não foi possível atualizar o status. Tente novamente.");
    else setRequests(current => current.map(item => item.id === id ? { ...item, status } : item));
  }

  const filteredRequests = useMemo(() => requests.filter(item =>
    [item.reference_code, item.client_name, item.client_email, item.category].join(" ").toLowerCase().includes(search.toLowerCase())
  ), [requests, search]);

  const nav = [
    { id: "overview" as Section, label: "Visão geral", icon: LayoutDashboard },
    { id: "requests" as Section, label: "Solicitações", icon: ClipboardList },
    { id: "clients" as Section, label: "Clientes", icon: Users },
    { id: "partners" as Section, label: "Parceiros", icon: Building2 },
  ];
  const title = nav.find(item => item.id === section)?.label ?? "Visão geral";

  if (!supabaseConfigured || !supabase) return <div className="admin-login-shell"><div className="admin-login-card"><div className="admin-brand"><span>MAMA QUINA</span><small>PRIVATE CONCIERGE</small></div><h1>Configuração necessária</h1><p>O painel administrativo precisa do endereço e da chave pública do projeto Supabase nas variáveis de ambiente da hospedagem.</p><a href="/">Voltar ao site</a></div></div>;

  if (!authenticated) return <div className="admin-login-shell"><form className="admin-login-card" onSubmit={signIn}>
    <div className="admin-brand"><span>MAMA QUINA</span><small>PRIVATE CONCIERGE</small></div>
    <p className="admin-eyebrow">ACESSO RESTRITO</p><h1>Área administrativa</h1><p>Entre com o e-mail e a senha do usuário autorizado no Supabase.</p>
    <label>E-mail<input type="email" autoComplete="username" value={email} onChange={e => setEmail(e.target.value)} required /></label>
    <label>Senha<input type="password" autoComplete="current-password" value={password} onChange={e => setPassword(e.target.value)} required /></label>
    {error && <p className="admin-login-error" role="alert">{error}</p>}
    <button className="admin-login-submit" type="submit" disabled={loading}>{loading ? "Verificando…" : "Entrar"}</button>
    <a href="/">Voltar ao site</a>
  </form></div>;

  return <div className="admin-shell">
    <aside className={mobileOpen ? "admin-sidebar admin-sidebar-open" : "admin-sidebar"}>
      <div className="admin-brand"><span>MAMA QUINA</span><small>PRIVATE CONCIERGE</small></div>
      <div className="admin-nav-label">GESTÃO</div>
      {nav.map(item => <button key={item.id} className={section === item.id ? "admin-nav-item active" : "admin-nav-item"} onClick={() => { setSection(item.id); setMobileOpen(false); }}><item.icon size={17}/>{item.label}<ChevronRight size={14}/></button>)}
      <div className="admin-sidebar-bottom"><span>ÁREA ADMINISTRATIVA</span><a href="/"><ArrowLeft size={15}/> Voltar ao site</a><button onClick={signOut}><LogOut size={15}/> Sair da conta</button></div>
    </aside>
    {mobileOpen && <button className="admin-mobile-scrim" aria-label="Fechar menu" onClick={() => setMobileOpen(false)} />}
    <div className="admin-main">
      <header className="admin-topbar">
        <button className="admin-mobile-menu" aria-label="Abrir menu" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X/> : <Menu/>}</button>
        <div><span className="admin-top-kicker">MAMA QUINA / ADMINISTRAÇÃO</span><h1>{title}</h1></div>
        <div className="admin-top-actions"><span className="admin-demo-tag">CONECTADO</span><button aria-label="Atualizar dados" onClick={() => void loadData()}><Bell size={18}/></button></div>
      </header>
      <main className="admin-content">
        <div className="admin-notice"><strong>{profileName}</strong><span>Sessão autenticada · {userEmail}</span></div>
        {error && <p className="admin-login-error" role="alert">{error}</p>}
        {loading && <p className="admin-footnote">Carregando informações seguras…</p>}
        {section === "overview" && <>
          <div className="admin-welcome"><div><p className="admin-eyebrow">CENTRAL DE OPERAÇÕES</p><h2>Bem-vindo à Mama Quina.</h2><p>Acompanhe as solicitações e organize a experiência de cada cliente.</p></div><CalendarDays size={28}/></div>
          <div className="admin-stat-grid">
            <article><span>Solicitações recebidas</span><strong>{requests.length.toString().padStart(2,"0")}</strong><small><ClipboardList size={14}/> Registros reais</small></article>
            <article><span>Clientes cadastrados</span><strong>{clients.length.toString().padStart(2,"0")}</strong><small><Users size={14}/> Registros reais</small></article>
            <article><span>Em acompanhamento</span><strong>{requests.filter(r => !["completed","declined","cancelled"].includes(r.status)).length.toString().padStart(2,"0")}</strong><small><CalendarDays size={14}/> Solicitações abertas</small></article>
            <article><span>Parceiros cadastrados</span><strong>{partners.length.toString().padStart(2,"0")}</strong><small><Building2 size={14}/> Rede cadastrada</small></article>
          </div>
          <section className="admin-panel"><div className="admin-panel-heading"><div><p className="admin-eyebrow">ACOMPANHAMENTO</p><h3>Solicitações recentes</h3></div><button onClick={() => setSection("requests")}>Ver todas <ChevronRight size={15}/></button></div><RequestTable requests={filteredRequests.slice(0,8)} onStatus={changeStatus}/></section>
        </>}
        {section === "requests" && <section className="admin-panel"><div className="admin-panel-heading"><div><p className="admin-eyebrow">RELACIONAMENTO</p><h3>Solicitações de atendimento</h3><p>Atualize o status para acompanhar cada etapa.</p></div></div><div className="admin-search"><Search size={16}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Buscar por cliente, código ou serviço"/></div><RequestTable requests={filteredRequests} onStatus={changeStatus}/></section>}
        {section === "clients" && <section className="admin-panel"><div className="admin-panel-heading"><div><p className="admin-eyebrow">RELACIONAMENTO</p><h3>Clientes</h3><p>Clientes cadastrados diretamente no banco.</p></div></div><div className="admin-table-wrap"><table><thead><tr><th>CLIENTE</th><th>E-MAIL</th><th>PAÍS</th><th>IDIOMA</th><th>DESDE</th></tr></thead><tbody>{clients.map(c => <tr key={c.id}><td><strong>{c.full_name}</strong></td><td>{c.email}</td><td>{c.country}</td><td>{c.preferred_language}</td><td>{dateLabel(c.created_at)}</td></tr>)}</tbody></table>{!clients.length && <p className="admin-empty">Nenhum cliente cadastrado ainda.</p>}</div></section>}
        {section === "partners" && <section className="admin-panel"><div className="admin-panel-heading"><div><p className="admin-eyebrow">REDE DE SERVIÇOS</p><h3>Parceiros</h3><p>Cadastro e situação da rede de parceiros.</p></div></div><div className="admin-table-wrap"><table><thead><tr><th>EMPRESA</th><th>CATEGORIA</th><th>ÁREA DE ATUAÇÃO</th><th>SITUAÇÃO</th></tr></thead><tbody>{partners.map(p => <tr key={p.id}><td><strong>{p.business_name}</strong></td><td>{p.category}</td><td>{p.service_area || "—"}</td><td>{p.verification_status}</td></tr>)}</tbody></table>{!partners.length && <p className="admin-empty">Nenhum parceiro cadastrado ainda.</p>}</div></section>}
        <footer className="admin-footer"><span>MAMA QUINA · PRIVATE CONCIERGE</span><span>Painel administrativo conectado</span></footer>
      </main>
    </div>
  </div>;
}

function RequestTable({ requests, onStatus }: { requests: RequestRow[]; onStatus: (id: string, status: Status) => Promise<void> }) {
  return <div className="admin-table-wrap"><table><thead><tr><th>CÓDIGO</th><th>CLIENTE</th><th>SOLICITAÇÃO</th><th>DATA</th><th>STATUS</th></tr></thead><tbody>{requests.map(item => <tr key={item.id}><td className="admin-code">{item.reference_code}</td><td><strong>{item.client_name}</strong><small className="admin-cell-sub">{item.client_email}</small></td><td>{item.category}</td><td>{dateLabel(item.created_at)}</td><td><select className="admin-status-select" value={item.status} onChange={e => void onStatus(item.id, e.target.value as Status)}>{options.map(option => <option key={option} value={option}>{labels[option]}</option>)}</select></td></tr>)}</tbody></table>{requests.length === 0 && <p className="admin-empty">Nenhuma solicitação encontrada.</p>}</div>;
}
