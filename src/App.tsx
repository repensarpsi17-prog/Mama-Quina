import { useState } from "react";
import { ArrowUpRight, Globe2, Menu, X } from "lucide-react";
import Admin from "./Admin";

type Language = "PT" | "EN" | "ES";
const content = {
  PT: {
    eyebrow: "LUXURY CONCIERGE",
    title: "O extraordinário começa nos detalhes.",
    intro: "Acesso, cuidado e experiências cuidadosamente pensadas para você. Um concierge que transforma desejos em momentos memoráveis.",
    cta: "Solicitar atendimento",
    services: "Um mundo de possibilidades",
    description: "Soluções personalizadas, com uma rede de parceiros selecionados e atenção em cada etapa.",
    items: ["Viagens & experiências", "Mobilidade executiva", "Gastronomia & eventos", "Lifestyle & solicitações especiais"],
    serviceDetails: ["Planejamento de viagens, hospedagens especiais e experiências sob medida.", "Apoio na organização de traslados, motoristas e deslocamentos executivos.", "Pesquisa e planejamento de experiências gastronômicas, celebrações e eventos.", "Solicitações personalizadas, conveniências e experiências alinhadas ao seu estilo."],
    processTitle: "Cuidado em cada etapa", processIntro: "Um processo claro, discreto e pensado em torno da sua necessidade.", processSteps: [{title:"Você compartilha",body:"Conte o que deseja, suas preferências e os detalhes importantes."},{title:"Nós avaliamos",body:"Analisamos possibilidades, parceiros e condições para sua solicitação."},{title:"Você decide",body:"Apresentamos a proposta para sua aprovação antes de qualquer confirmação."}], processNote: "Cada solicitação é analisada individualmente. Serviços, disponibilidade, valores e condições dependem de confirmação.",
    note: "Atendimento personalizado. Experiências sem fronteiras."
  },
  EN: {
    eyebrow: "LUXURY CONCIERGE",
    title: "Extraordinary begins with the details.",
    intro: "Access, care and thoughtfully curated experiences. A concierge service that turns wishes into memorable moments.",
    cta: "Request a consultation",
    services: "A world of possibilities",
    description: "Tailored solutions through a carefully selected partner network, with attention at every step.",
    items: ["Travel & experiences", "Executive mobility", "Dining & events", "Lifestyle & special requests"],
    serviceDetails: ["Travel planning, distinctive stays and thoughtfully tailored experiences.", "Assistance arranging transfers, drivers and executive transportation.", "Research and planning for dining, celebrations and special events.", "Personal requests, lifestyle assistance and experiences shaped around you."],
    processTitle: "Care at every step", processIntro: "A clear, discreet process shaped around your needs.", processSteps: [{title:"You share",body:"Tell us what you have in mind, your preferences and key details."},{title:"We explore",body:"We review possibilities, partners and conditions for your request."},{title:"You decide",body:"We present a proposal for your approval before anything is confirmed."}], processNote: "Every request is reviewed individually. Services, availability, prices and terms are subject to confirmation.",
    note: "Personal attention. Experiences without borders."
  },
  ES: {
    eyebrow: "LUXURY CONCIERGE",
    title: "Lo extraordinario comienza en los detalles.",
    intro: "Acceso, atención y experiencias cuidadosamente seleccionadas. Un servicio concierge que convierte deseos en momentos memorables.",
    cta: "Solicitar atención",
    services: "Un mundo de posibilidades",
    description: "Soluciones personalizadas con una red de socios seleccionados y atención en cada etapa.",
    items: ["Viajes & experiencias", "Movilidad ejecutiva", "Gastronomía & eventos", "Lifestyle & solicitudes especiales"],
    serviceDetails: ["Planificación de viajes, alojamientos especiales y experiencias a medida.", "Apoyo para organizar traslados, conductores y movilidad ejecutiva.", "Búsqueda y planificación de experiencias gastronómicas, celebraciones y eventos.", "Solicitudes personalizadas, asistencia lifestyle y experiencias a su estilo."],
    processTitle: "Atención en cada etapa", processIntro: "Un proceso claro y discreto, pensado según sus necesidades.", processSteps: [{title:"Usted nos cuenta",body:"Comparta su idea, preferencias y los detalles importantes."},{title:"Evaluamos",body:"Analizamos posibilidades, socios y condiciones para su solicitud."},{title:"Usted decide",body:"Presentamos una propuesta para su aprobación antes de confirmar."}], processNote: "Cada solicitud se evalúa individualmente. Servicios, disponibilidad, precios y condiciones están sujetos a confirmación.",
    note: "Atención personalizada. Experiencias sin fronteras."
  }
} satisfies Record<Language, {eyebrow:string;title:string;intro:string;cta:string;services:string;description:string;items:string[];serviceDetails:string[];processTitle:string;processIntro:string;processSteps:{title:string;body:string}[];processNote:string;note:string}>;

export default function App() {
  const [language, setLanguage] = useState<Language>("PT");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[language];
  if (window.location.pathname.startsWith("/admin")) return <Admin />;
  return <main>
    <header className="site-header">
      <a className="wordmark" href="#">MAMA QUINA<span>®</span></a>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        <a href="#essencia" onClick={() => setMenuOpen(false)}>{language === "PT" ? "A Mama Quina" : language === "EN" ? "About Mama Quina" : "Sobre Mama Quina"}</a>
        <a href="#servicos" onClick={() => setMenuOpen(false)}>{t.services}</a>
        <a href="#como-funciona" onClick={() => setMenuOpen(false)}>{language === "PT" ? "Como funciona" : language === "EN" ? "How it works" : "Cómo funciona"}</a>
        <a className="contact-link" href="#contato" onClick={() => setMenuOpen(false)}>{language === "PT" ? "Contato" : language === "EN" ? "Contact" : "Contacto"} <ArrowUpRight size={15}/></a>
      </nav>
      <div className="header-actions"><Globe2 size={16}/>
        {(["PT","EN","ES"] as Language[]).map(lang => <button key={lang} className={language===lang?"language active":"language"} onClick={()=>setLanguage(lang)}>{lang}</button>)}
        <button className="menu-toggle" aria-label="Abrir menu" onClick={()=>setMenuOpen(!menuOpen)}>{menuOpen?<X/>:<Menu/>}</button>
      </div>
    </header>
    <section className="hero" id="essencia">
      <div className="hero-content">
        <p className="eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p className="hero-intro">{t.intro}</p>
        <a className="primary-link" href="#contato">{t.cta}<ArrowUpRight size={17}/></a>
        <span className="hero-caption">PRIVATE ACCESS · PERSONALIZED EXPERIENCES</span>
      </div>
      <div className="hero-index"><span>01</span><i/> MAMA QUINA</div>
    </section>
    <section className="services" id="servicos">
      <div className="section-heading"><p className="eyebrow">THE ART OF CONCIERGE</p><h2>{t.services}</h2><p>{t.description}</p></div>
      <div className="service-list">{t.items.map((item,index)=><article className="service-item" key={item}><span>0{index+1}</span><div><h3>{item}</h3><p>{t.serviceDetails[index]}</p></div><ArrowUpRight size={19}/></article>)}</div>
    </section>
    <section className="process-section" id="como-funciona"><div className="process-heading"><p className="eyebrow">A MAMA QUINA EXPERIENCE</p><h2>{t.processTitle}</h2><p>{t.processIntro}</p></div><div className="process-grid">{t.processSteps.map((step,index)=><article className="process-card" key={step.title}><span>0{index+1}</span><h3>{step.title}</h3><p>{step.body}</p></article>)}</div><p className="process-note">{t.processNote}</p></section>
    <section className="contact-section" id="contato"><p className="eyebrow">MAMA QUINA · PRIVATE CONCIERGE</p><h2>{language === "PT" ? "Vamos planejar algo extraordinário?" : language === "EN" ? "Shall we plan something extraordinary?" : "¿Planeamos algo extraordinario?"}</h2><p>{language === "PT" ? "Apresente sua ideia. Nossa equipe irá compreender sua necessidade e avaliar as melhores possibilidades com atenção personalizada." : language === "EN" ? "Tell us about your idea. Our team will understand your needs and explore the best possibilities with personal attention." : "Cuéntenos su idea. Nuestro equipo comprenderá sus necesidades y evaluará las mejores posibilidades con atención personalizada."}</p><span>{language === "PT" ? "Canal oficial de atendimento em configuração." : language === "EN" ? "Official contact channel being set up." : "Canal oficial de atención en configuración."}</span></section>
    <footer className="site-footer"><a className="wordmark" href="#">MAMA QUINA<span>®</span></a><p>{t.note}</p><span>© {new Date().getFullYear()} MAMA QUINA</span></footer>
  </main>;
}
