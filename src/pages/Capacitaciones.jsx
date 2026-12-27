import Page from '../components/Page.jsx';
import PageHero from '../components/PageHero.jsx';
import Button from '../components/Button.jsx';
import FinalCTA from '../sections/FinalCTA.jsx';
import { getWhatsAppLink } from '../lib/contact.js';
import { usePageMeta, SITE_URL } from '../lib/usePageMeta.js';
import { CAP_WHATSAPP_INTRO, CAP_QUOTE_LABEL, programs, modules, steps, modalities, faqs } from '../data/capacitaciones.js';

const META_TITLE = 'Capacitaciones con Claude | LanLabs';
const META_DESCRIPTION = 'Capacitamos a tu equipo en Claude y lo integramos con las herramientas de tu negocio. Talleres, programas aplicados e integración a medida. Agenda un diagnóstico.';
const META_PATH = '/capacitaciones';

const META_JSON_LD = [
  {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: META_TITLE,
    description: META_DESCRIPTION,
    serviceType: 'Capacitación empresarial en inteligencia artificial',
    url: `${SITE_URL}${META_PATH}`,
    provider: { '@type': 'Organization', name: 'LanLabs', url: SITE_URL },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(([question, answer]) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  },
];

const FINAL_MESSAGE = 'Hola LanLabs, quiero agendar un diagnóstico para capacitar a mi equipo en Claude.';

function spotlight(event) {
  const r = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty('--mx', `${event.clientX - r.left}px`);
  event.currentTarget.style.setProperty('--my', `${event.clientY - r.top}px`);
}

function ProgramCard({ program, index, total }) {
  const message = `Hola LanLabs, quiero cotizar el programa "${program.name}" de capacitaciones con Claude.`;
  return (
    <article className={`plan ${program.featured ? 'plan--featured' : ''}`} onPointerMove={spotlight}>
      <div className="plan__top">
        <span>{String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}</span>
        {program.featured && <span className="plan__badge">Más completo</span>}
      </div>
      <h3>{program.name}</h3>
      <p className="plan__for">{program.format}</p>
      <p className="cap-for"><b>Para:</b> {program.for}</p>
      <p className="cap-quote">{CAP_QUOTE_LABEL}</p>
      <ul>{program.features.map((f) => <li key={f}>{f}</li>)}</ul>
      <a className="plan__cta" href={getWhatsAppLink(message)} target="_blank" rel="noopener noreferrer">Cotizar <span aria-hidden="true">↗</span></a>
    </article>
  );
}

export default function Capacitaciones() {
  usePageMeta({ title: META_TITLE, description: META_DESCRIPTION, path: META_PATH, jsonLd: META_JSON_LD });
  return (
    <Page>
      <PageHero number="05 / 06" eyebrow="Capacitaciones" video="chat" title={<>Tu equipo trabajando con <em>Claude</em>, no probando al azar</>} lead="Capacitamos a tu equipo y conectamos Claude a las herramientas de tu negocio para que la IA ahorre tiempo real desde la primera semana.">
        <Button href={getWhatsAppLink(CAP_WHATSAPP_INTRO)} variant="light">Agendar diagnóstico</Button>
      </PageHero>

      <section className="band band--paper plans cap-programs" id="programas">
        <div className="wrap">
          <div className="sect-head">
            <div><p className="eyebrow eyebrow--ink"><i /> Qué ofrecemos</p><h2 data-words>Tres formas de <em>empezar con Claude.</em></h2></div>
            <p data-reveal>Elige el nivel que necesita tu equipo. Cada programa se cotiza según su tamaño y alcance.</p>
          </div>
          <div className="plans__grid cap-grid" data-stagger>
            {programs.map((p, i) => <ProgramCard key={p.name} program={p} index={i} total={programs.length} />)}
          </div>
        </div>
      </section>

      <section className="band band--night cap-syllabus">
        <div className="wrap">
          <div className="sect-head">
            <div><p className="eyebrow"><i /> Temario base</p><h2 data-words>Seis módulos <em>para usar Claude con criterio.</em></h2></div>
            <p data-reveal>El temario se adapta a las áreas y los casos de tu negocio.</p>
          </div>
          <ol className="cap-modules" data-stagger>
            {modules.map((m) => <li key={m.n}><span>{m.n}</span><div><h3>{m.title}</h3><p>{m.body}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section className="band band--paper cap-process">
        <div className="wrap howto__grid">
          <div><p className="eyebrow eyebrow--ink"><i /> Cómo trabajamos</p><h2 data-words>Del diagnóstico <em>al uso diario.</em></h2></div>
          <ol className="howto__steps cap-steps" data-stagger>
            {steps.map((s) => <li key={s.n}><span>{s.n}</span><div><h3>{s.title}</h3><p>{s.body}</p></div></li>)}
          </ol>
        </div>
      </section>

      <section className="band band--night cap-modal">
        <div className="wrap">
          <div className="sect-head">
            <div><p className="eyebrow"><i /> Modalidades</p><h2 data-words>Donde y cuando <em>le sirva a tu equipo.</em></h2></div>
          </div>
          <div className="cap-modal__grid" data-stagger>
            {modalities.map((m) => <article key={m.title}><h3>{m.title}</h3><p>{m.body}</p></article>)}
          </div>
        </div>
      </section>

      <section className="band band--paper faq">
        <div className="wrap faq__grid">
          <h2 data-words>Preguntas <em>frecuentes.</em></h2>
          <div className="faq__list" data-stagger>
            {faqs.map(([q, a]) => <details key={q}><summary>{q}<span aria-hidden="true">+</span></summary><p>{a}</p></details>)}
          </div>
        </div>
      </section>

      <p className="cap-disclaimer wrap">Claude es una marca de Anthropic. LanLabs es un proveedor independiente de capacitación y no está afiliada a Anthropic.</p>

      <FinalCTA title={<>Empecemos por <em>un diagnóstico.</em></>} body="Conversamos 30 minutos, sin costo, sobre tu equipo y tus procesos, y te proponemos un primer paso concreto." message={FINAL_MESSAGE} secondary={{ to: '/servicios', label: 'Ver servicios' }} />
    </Page>
  );
}
