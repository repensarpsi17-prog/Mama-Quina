import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";

type Language = "PT" | "EN" | "ES";
const copy = {
  PT: {
    eyebrow:"SEU PRÓXIMO CAPÍTULO COMEÇA AQUI", title:"Conte-nos o que você imagina.", intro:"Compartilhe os detalhes da sua solicitação. Nossa equipe poderá avaliar as possibilidades e preparar uma proposta personalizada.",
    name:"Nome completo", email:"E-mail", country:"País de residência", category:"Como podemos ajudar?", choose:"Selecione uma categoria",
    options:["Viagens & experiências","Mobilidade executiva","Gastronomia & eventos","Lifestyle & solicitações especiais","Outra solicitação"],
    dates:"Datas ou período desejado", details:"Conte um pouco mais sobre o que procura", detailsHint:"Preferências, destino, número de pessoas e outros detalhes relevantes.",
    consent:"Autorizo o uso destas informações para análise e retorno sobre esta solicitação.", submit:"Enviar solicitação",
    required:"Preencha os campos obrigatórios e confirme a autorização.", demo:"Modo de demonstração: o envio real será ativado após a configuração e validação do canal seguro.",
    success:"Solicitação recebida", successText:"Sua solicitação foi registrada com segurança.", reference:"Código de acompanhamento",
    again:"Enviar outra solicitação", sending:"Enviando…", sendError:"Não foi possível enviar agora. Tente novamente mais tarde ou utilize o canal oficial quando divulgado."
  },
  EN: {
    eyebrow:"YOUR NEXT CHAPTER STARTS HERE", title:"Tell us what you have in mind.", intro:"Share the details of your request. Our team can review the possibilities and prepare a tailored proposal.",
    name:"Full name", email:"Email", country:"Country of residence", category:"How can we help?", choose:"Choose a category",
    options:["Travel & experiences","Executive mobility","Dining & events","Lifestyle & special requests","Other request"],
    dates:"Preferred dates or period", details:"Tell us more about what you are looking for", detailsHint:"Preferences, destination, number of guests and other relevant details.",
    consent:"I authorize the use of this information to review and respond to this request.", submit:"Send request",
    required:"Complete the required fields and confirm your consent.", demo:"Demo mode: live submission will be enabled after the secure channel is configured and validated.",
    success:"Request received", successText:"Your request has been securely registered.", reference:"Reference code",
    again:"Send another request", sending:"Sending…", sendError:"We could not send your request right now. Please try again later or use the official channel once announced."
  },
  ES: {
    eyebrow:"SU PRÓXIMO CAPÍTULO COMIENZA AQUÍ", title:"Cuéntenos qué está imaginando.", intro:"Comparta los detalles de su solicitud. Nuestro equipo podrá evaluar las posibilidades y preparar una propuesta personalizada.",
    name:"Nombre completo", email:"Correo electrónico", country:"País de residencia", category:"¿Cómo podemos ayudar?", choose:"Seleccione una categoría",
    options:["Viajes & experiencias","Movilidad ejecutiva","Gastronomía & eventos","Lifestyle & solicitudes especiales","Otra solicitud"],
    dates:"Fechas o período deseado", details:"Cuéntenos un poco más sobre lo que busca", detailsHint:"Preferencias, destino, número de personas y otros detalles relevantes.",
    consent:"Autorizo el uso de esta información para evaluar y responder a esta solicitud.", submit:"Enviar solicitud",
    required:"Complete los campos obligatorios y confirme la autorización.", demo:"Modo demostración: el envío real se activará después de configurar y validar el canal seguro.",
    success:"Solicitud recibida", successText:"Su solicitud se ha registrado de forma segura.", reference:"Código de seguimiento",
    again:"Enviar otra solicitud", sending:"Enviando…", sendError:"No fue posible enviar su solicitud ahora. Inténtelo más tarde o utilice el canal oficial cuando se anuncie."
  }
};

export default function RequestForm({ language }: { language: Language }) {
  const t = copy[language];
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [reference, setReference] = useState("");
  const env = (import.meta as unknown as { env: Record<string, string | undefined> }).env;
  const liveEnabled = env.VITE_ENABLE_LIVE_REQUESTS === "true";
  const supabaseUrl = env.VITE_SUPABASE_URL?.replace(/\/$/, "");
  const anonKey = env.VITE_SUPABASE_ANON_KEY;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    setError("");

    if (!liveEnabled || !supabaseUrl || !anonKey) {
      setError(t.demo);
      return;
    }

    setSending(true);
    try {
      const response = await fetch(`${supabaseUrl}/functions/v1/submit-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json", apikey: anonKey },
        body: JSON.stringify({
          name: data.get("name"),
          email: data.get("email"),
          country: data.get("country"),
          category: data.get("category"),
          dates: data.get("dates"),
          details: data.get("details"),
          language,
          consent: data.get("consent") === "on",
          website: data.get("website"),
        }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error("Request submission failed");
      setReference(typeof result.reference === "string" ? result.reference : "");
      setDone(true);
    } catch {
      setError(t.sendError);
    } finally {
      setSending(false);
    }
  }

  return <section className="request-section" id="contato">
    <div className="request-intro"><p className="eyebrow">{t.eyebrow}</p><h2>{t.title}</h2><p>{t.intro}</p><span className="request-private">PRIVATE ACCESS · PERSONAL ATTENTION</span></div>
    <div className="request-form-wrap">
      {done ? <div className="request-success"><CheckCircle2 size={30}/><h3>{t.success}</h3><p>{t.successText}</p>{reference && <p className="request-reference">{t.reference}: <strong>{reference}</strong></p>}<button type="button" onClick={() => { setDone(false); setReference(""); }}>{t.again}</button></div> :
      <form className="request-form" onSubmit={submit}>
        <label>{t.name}<input name="name" autoComplete="name" required maxLength={120}/></label>
        <label>{t.email}<input name="email" type="email" autoComplete="email" required maxLength={254}/></label>
        <label>{t.country}<input name="country" autoComplete="country-name" required maxLength={80}/></label>
        <label>{t.category}<select name="category" defaultValue="" required><option value="" disabled>{t.choose}</option>{t.options.map(option => <option key={option}>{option}</option>)}</select></label>
        <label>{t.dates}<input name="dates" maxLength={160}/></label>
        <label className="request-wide">{t.details}<textarea name="details" rows={4} maxLength={3000} placeholder={t.detailsHint} required/></label>
        <label className="request-consent request-wide"><input name="consent" type="checkbox" required/><span>{t.consent}</span></label>
        <input className="request-honeypot" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true"/>
        {error && <p className="request-error" role="alert">{error}</p>}
        <button className="request-submit" type="submit" disabled={sending}>{sending ? t.sending : t.submit}<ArrowUpRight size={16}/></button>
        {!liveEnabled && <p className="request-demo-note">{t.demo}</p>}
      </form>}
    </div>
  </section>;
}
