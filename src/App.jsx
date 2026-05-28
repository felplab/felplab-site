const WHATSAPP_NUMBER = '5577991148493';
const INSTAGRAM_URL = 'https://www.instagram.com/felplab_/';
const EMAIL = 'faceflp@gmail.com';

const whatsappLink = `https://api.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(
  'Oi, vi seu site e quero um orçamento de design.'
)}&type=phone_number&app_absent=0`;

const services = [
  {
    title: 'Identidade Visual',
    text: 'Logo, paleta, tipografia e direção visual para sua marca parecer mais forte, limpa e profissional.',
    icon: '✦'
  },
  {
    title: 'Social Media',
    text: 'Posts, carrosséis, campanhas e artes para Instagram com visual moderno e pronto para atrair cliente.',
    icon: '▣'
  },
  {
    title: 'Artes Comerciais',
    text: 'Banners, capas, thumbnails, flyers digitais e peças de divulgação com acabamento premium.',
    icon: '↗'
  },
  {
    title: 'Mockups e Apresentações',
    text: 'Apresentações de marca, uniformes, propostas comerciais e materiais com visual de cliente grande.',
    icon: '◈'
  }
];

const steps = [
  ['01', 'Briefing', 'Você me conta o que precisa, público, estilo e objetivo da arte.'],
  ['02', 'Criação', 'Eu transformo a ideia em um visual moderno, organizado e com presença.'],
  ['03', 'Entrega', 'Você recebe o material pronto para postar, apresentar ou mandar para produção.']
];

function ArrowIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <path d="m12 5 7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M20.5 11.8a8.5 8.5 0 0 1-12.6 7.4L3 20.5l1.3-4.7A8.5 8.5 0 1 1 20.5 11.8Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M8.8 8.7c.2-.5.4-.6.8-.6h.6c.2 0 .5.1.6.4l.8 1.9c.1.3.1.6-.1.8l-.4.5c-.2.2-.2.4 0 .7.5.9 1.3 1.7 2.2 2.2.3.2.5.2.7 0l.6-.5c.2-.2.5-.2.8-.1l1.8.8c.3.1.4.4.4.7v.5c0 .4-.2.7-.6.9-.7.3-1.6.4-2.8.1-2.7-.7-5.2-3.2-5.9-5.9-.3-1.1-.1-2 .2-2.4Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2" />
      <path d="M17.5 6.5h.01" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="m3 7 9 6 9-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Header() {
  return (
    <header className="header">
      <a className="brand" href="#inicio" aria-label="Voltar para o início">
        <img src="/logo.webp" alt="FelpLab" />
      </a>
      <nav className="nav" aria-label="Navegação principal">
        <a href="#servicos">Serviços</a>
        <a href="#processo">Processo</a>
        <a href="#contato">Contato</a>
      </nav>
      <a className="navCta" href={whatsappLink} target="_blank" rel="noopener noreferrer">
        WhatsApp
      </a>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="inicio">
      <div className="noise" />
      <div className="orb orbOne" />
      <div className="orb orbTwo" />

      <div className="heroContent reveal">
        <span className="eyebrow">Design • Tecnologia • Crescimento</span>
        <h1>
          Visual premium para sua marca parecer <span>empresa grande.</span>
        </h1>
        <p>
          Identidade visual, social media, artes comerciais e mockups com acabamento profissional, estética tecnológica e impacto direto.
        </p>
        <div className="actions">
          <a className="button primary" href={whatsappLink} target="_blank" rel="noopener noreferrer">
            Pedir orçamento <WhatsAppIcon />
          </a>
          <a className="button ghost" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Ver Instagram <InstagramIcon />
          </a>
        </div>
        <div className="miniStats" aria-label="Destaques">
          <div><strong>10/10</strong><span>acabamento visual</span></div>
          <div><strong>100%</strong><span>feito sob medida</span></div>
          <div><strong>Premium</strong><span>presença digital</span></div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="section" id="servicos">
      <div className="sectionHead reveal">
        <span className="eyebrow">Serviços</span>
        <h2>Design que passa confiança antes da primeira conversa.</h2>
        <p>Peças limpas, modernas e pensadas para posicionar sua marca com mais valor.</p>
      </div>

      <div className="serviceGrid">
        {services.map((service) => (
          <article className="card reveal" key={service.title}>
            <div className="icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Process() {
  return (
    <section className="section compact" id="processo">
      <div className="processBox reveal">
        <div>
          <span className="eyebrow">Processo</span>
          <h2>Simples, direto e com acabamento.</h2>
          <p>Sem enrolação. Você pede, eu organizo a ideia e entrego um visual pronto para usar.</p>
        </div>
        <div className="steps">
          {steps.map(([number, title, text]) => (
            <div className="step" key={number}>
              <strong>{number}</strong>
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact" id="contato">
      <div className="contactBox reveal">
        <span className="eyebrow">Contato</span>
        <h2>Bora deixar sua marca impossível de ignorar?</h2>
        <p>Me chama, conta sua ideia e eu te ajudo a transformar isso em visual profissional.</p>
        <div className="actions center">
          <a className="button primary" href={whatsappLink} target="_blank" rel="noopener noreferrer">
            Falar no WhatsApp <WhatsAppIcon />
          </a>
          <a className="button ghost" href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
            Chamar no Instagram <InstagramIcon />
          </a>
        </div>
        <div className="contactLinks">
          <a href={`mailto:${EMAIL}`}><MailIcon /> {EMAIL}</a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer"><InstagramIcon /> @felplab_</a>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Services />
        <Process />
        <Contact />
      </main>
      <footer className="footer">
        <p>© {new Date().getFullYear()} FelpLab. Design • Tecnologia • Crescimento.</p>
      </footer>
      <a className="floatWhatsapp" href={whatsappLink} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp">
        <WhatsAppIcon />
      </a>
    </>
  );
}
