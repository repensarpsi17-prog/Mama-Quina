import { useState } from "react";
import { ArrowUpRight, Globe2, Menu, X } from "lucide-react";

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
    note: "Atención personalizada. Experiencias sin fronteras."
  }
} satisfies Record<Language, {eyebrow:string;title:string;intro:string;cta:string;services:string;description:string;items:string[];note:string}>;

export default function App() {
  const [language, setLanguage] = useState<Language>("PT");
  const [menuOpen, setMenuOpen] = useState(false);
  const t = content[language];
  return <main>
    <header className="site-header">
      <a className="wordmark" href="#">MAMA QUINA<span>®</span></a>
      <nav className={menuOpen ? "nav nav-open" : "nav"}>
        <a href="#essencia" onClick={() => setMenuOpen(false)}>{language === "PT" ? "A Mama Quina" : language === "EN" ? "About Mama Quina" : "Sobre Mama Quina"}</a>
        <a href="#servicos" onClick={() => setMenuOpen(false)}>{t.services}</a>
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
      <div className="service-list">{t.items.map((item,index)=><div className="service-item" key={item}><span>0{index+1}</span><h3>{item}</h3><ArrowUpRight size={19}/></div>)}</div>
    </section>
    <section className="contact-section" id="contato"><p className="eyebrow">MAMA QUINA · PRIVATE CONCIERGE</p><h2>{language === "PT" ? "Vamos planejar algo extraordinário?" : language === "EN" ? "Shall we plan something extraordinary?" : "¿Planeamos algo extraordinario?"}</h2><p>{language === "PT" ? "Apresente sua ideia. Nossa equipe irá compreender sua necessidade e avaliar as melhores possibilidades com atenção personalizada." : language === "EN" ? "Tell us about your idea. Our team will understand your needs and explore the best possibilities with personal attention." : "Cuéntenos su idea. Nuestro equipo comprenderá sus necesidades y evaluará las mejores posibilidades con atención personalizada."}</p><span>{language === "PT" ? "Canal oficial de atendimento em configuração." : language === "EN" ? "Official contact channel being set up." : "Canal oficial de atención en configuración."}</span></section>
    <footer className="site-footer"><a className="wordmark" href="#">MAMA QUINA<span>®</span></a><p>{t.note}</p><span>© {new Date().getFullYear()} MAMA QUINA</span></footer>
  </main>;
}
