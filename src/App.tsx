import { useEffect, useState } from "react";
import { ArrowRight, Check, ChevronRight, Clock3, MapPin, Menu, Phone, Refrigerator, ShieldCheck, Snowflake, Sparkles, Star, Truck, Wrench, X } from "lucide-react";

const catalogUrl = import.meta.env.DEV ? "/catalog-api" : import.meta.env.VITE_CATALOG_API_URL || "https://polofriorefrigeracao.online/api/public/catalog/polo-frio";
const whatsapp = `https://wa.me/5548988777182?text=${encodeURIComponent("Olá, vi a empresa de vocês no Google e me interessei pelos serviços.")}`;

type Product = {
  id: string;
  salePrice?: string | number | null;
  category?: string;
  condition?: string;
  catalogDescription?: string | null;
  notes?: string | null;
  photos?: { url: string }[];
  part?: { name?: string | null } | null;
  model?: { name?: string | null; brand?: { name?: string | null } | null } | null;
};

type Catalog = { items?: Product[] };

const services = [
  { icon: Wrench, title: "Assistência técnica", text: "Diagnóstico, manutenção e reparos feitos por técnicos especializados." },
  { icon: Refrigerator, title: "Equipamentos revisados", text: "Geladeiras e equipamentos selecionados, revisados e com garantia." },
  { icon: Truck, title: "Compramos e buscamos", text: "Avaliamos sua geladeira usada e cuidamos da retirada para você." },
];

function productName(product: Product) {
  return product.part?.name || [product.model?.brand?.name, product.model?.name].filter(Boolean).join(" ") || "Produto disponível";
}

function price(value: Product["salePrice"]) {
  const amount = typeof value === "string" ? Number(value) : value;
  return amount && amount > 0 ? new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(amount) : "Consulte";
}

function ElfsightReviews() {
  useEffect(() => {
    const selector = "script[data-polo-frio-elfsight]";
    if (document.querySelector(selector)) return;
    const script = document.createElement("script");
    script.src = "https://static.elfsight.com/platform/platform.js";
    script.async = true;
    script.dataset.poloFrioElfsight = "true";
    document.body.appendChild(script);
    return () => script.remove();
  }, []);

  return <div className="elfsight-widget"><div className="elfsight-app-bd221d4f-8230-4340-b51b-3b0dbf77f0cf" data-elfsight-app-lazy /></div>;
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [catalog, setCatalog] = useState<Product[]>([]);
  const [catalogStatus, setCatalogStatus] = useState<"loading" | "ready" | "error">("loading");

  useEffect(() => {
    const controller = new AbortController();
    fetch(catalogUrl, { signal: controller.signal })
      .then(response => response.ok ? response.json() : Promise.reject(new Error("catalog")))
      .then((data: Catalog) => { setCatalog(data.items || []); setCatalogStatus("ready"); })
      .catch(error => { if (error.name !== "AbortError") setCatalogStatus("error"); });
    return () => controller.abort();
  }, []);

  return <div className="site">
    <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
    <header className="header">
      <a className="logo" href="#inicio" aria-label="Polo Frio, início"><span className="logo-mark"><img src={`${import.meta.env.BASE_URL}polo-frio-app-icon-192.png`} alt="" /></span><strong>POLO FRIO<small>REFRIGERAÇÃO</small></strong></a>
      <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Navegação principal">
        {["Início", "Serviços", "Catálogo", "Equipe", "Avaliações", "Contato"].map(label => <a key={label} href={`#${label === "Início" ? "inicio" : label === "Serviços" ? "serviços" : label === "Catálogo" ? "catálogo" : label === "Avaliações" ? "avaliações" : label === "Equipe" ? "equipe" : "contato"}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="header-button" href={whatsapp} target="_blank" rel="noreferrer"><Phone />Falar com técnico</a>
      <button className="menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <main id="conteudo">
      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><Sparkles />ASSISTÊNCIA TÉCNICA ESPECIALIZADA</p>
          <h1>Sua geladeira <em>estragou?</em></h1>
          <p>A Polo Frio Refrigeração oferece eficiência, qualidade e garantia para colocar sua rotina de volta no lugar.</p>
          <div className="hero-benefits"><span><Check />Diagnóstico profissional</span><span><ShieldCheck />Garantia de 3 meses</span></div>
          <div className="actions"><a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">Chamar no WhatsApp <ArrowRight /></a><a className="button outline" href="#serviços">Conhecer serviços <ChevronRight /></a></div>
          <div className="proof"><span className="proof-icon"><ShieldCheck /></span><p><strong>Equipe técnica pronta para atender</strong><br />Palhoça, São José e região.</p></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <video autoPlay className="hero-background-video" loop muted playsInline preload="metadata">
            <source src={`${import.meta.env.BASE_URL}hero-geladeiras.mp4`} type="video/mp4" />
          </video>
          <div className="hero-video-overlay" />
          <div className="cold-card"><Snowflake /><span>Atendimento<br /><strong>especializado</strong></span></div>
          <img className="hero-appliance-image" src={`${import.meta.env.BASE_URL}geladeiras-banner.png`} alt="" />
          <div className="guarantee-badge">
            <svg width="210" height="240" viewBox="0 0 200 230" role="img" aria-label="3 meses de garantia">
              <defs>
                <linearGradient id="guarantee-gold" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#ffe9a3" /><stop offset="0.5" stopColor="#ffc233" /><stop offset="1" stopColor="#d98f08" /></linearGradient>
                <path id="guarantee-arc-top" d="M 37,100 A 63,63 0 1,1 163,100" />
                <path id="guarantee-arc-bottom" d="M 28,100 A 72,72 0 0,0 172,100" />
              </defs>
              <polygon points="62,150 104,160 88,226 66,208 40,218" fill="#d98f08" />
              <polygon points="138,150 96,160 112,226 134,208 160,218" fill="#ffc233" />
              <polygon points="194,100 185.7,107.5 192.6,116.3 183.1,122.3 188.3,132.1 177.9,136.3 181.4,147 170.4,149.3 172,160.4 160.8,160.8 160.4,172 149.3,170.4 147,181.4 136.3,177.9 132.1,188.3 122.3,183.1 116.3,192.6 107.5,185.7 100,194 92.5,185.7 83.7,192.6 77.7,183.1 67.9,188.3 63.7,177.9 53,181.4 50.7,170.4 39.6,172 39.2,160.8 28,160.4 29.6,149.3 18.6,147 22.1,136.3 11.7,132.1 16.9,122.3 7.4,116.3 14.3,107.5 6,100 14.3,92.5 7.4,83.7 16.9,77.7 11.7,67.9 22.1,63.7 18.6,53 29.6,50.7 28,39.6 39.2,39.2 39.6,28 50.7,29.6 53,18.6 63.7,22.1 67.9,11.7 77.7,16.9 83.7,7.4 92.5,14.3 100,6 107.5,14.3 116.3,7.4 122.3,16.9 132.1,11.7 136.3,22.1 147,18.6 149.3,29.6 160.4,28 160.8,39.2 172,39.6 170.4,50.7 181.4,53 177.9,63.7 188.3,67.9 183.1,77.7 192.6,83.7 185.7,92.5" fill="url(#guarantee-gold)" />
              <circle cx="100" cy="100" r="78" fill="none" stroke="#0b2f5e" strokeWidth="2" />
              <circle cx="100" cy="100" r="56" fill="#0b2f5e" />
              <circle cx="100" cy="100" r="52" fill="none" stroke="#ffc233" strokeWidth="1.5" />
              <text fontFamily="Barlow, Arial, sans-serif" fontWeight="700" fontSize="12.5" letterSpacing="1.5" fill="#0b2f5e"><textPath href="#guarantee-arc-top" startOffset="50%" textAnchor="middle">QUALIDADE E EXCELÊNCIA</textPath></text>
              <text fontFamily="Barlow, Arial, sans-serif" fontWeight="700" fontSize="15" letterSpacing="3" fill="#0b2f5e"><textPath href="#guarantee-arc-bottom" startOffset="50%" textAnchor="middle">GARANTIA</textPath></text>
              <text x="100" y="112" textAnchor="middle" fontFamily="Barlow Condensed, Impact, sans-serif" fontStyle="italic" fontWeight="800" fontSize="68" fill="#ffc233">3</text>
              <text x="100" y="136" textAnchor="middle" fontFamily="Barlow, Arial, sans-serif" fontWeight="700" fontSize="17" letterSpacing="2" fill="#ffffff">MESES</text>
            </svg>
          </div>
          <div className="tech-card"><Check /><span><strong>Equipe especializada</strong><small>Para cuidar do seu equipamento</small></span></div>
        </div>
      </section>

      <section className="trust"><p><Check />Atendimento em Palhoça, São José e região</p><p><Check />Equipe técnica especializada</p><p><Check />Garantia e transparência</p><p><Check />Avaliação rápida no WhatsApp</p></section>

      <section className="section" id="serviços">
        <div className="heading"><p className="eyebrow">COMO PODEMOS AJUDAR</p><h2>Soluções completas para sua refrigeração.</h2><p>Da manutenção ao equipamento pronto para uma nova história, cuidamos de cada etapa com atenção.</p></div>
        <div className="services">{services.map(({ icon: Icon, title, text }, index) => <article className="service" key={title}><span className="number">0{index + 1}</span><span className="icon"><Icon /></span><h3>{title}</h3><p>{text}</p><a href={title === "Compramos e buscamos" ? whatsapp : "#contato"} target={title === "Compramos e buscamos" ? "_blank" : undefined} rel="noreferrer">Saiba mais <ArrowRight /></a></article>)}</div>
      </section>

      <section className="catalog" id="catálogo">
        <div className="catalog-top"><div><p className="eyebrow light">VITRINE POLO FRIO</p><h2>Equipamentos prontos para uma nova história.</h2><p>Produtos selecionados, revisados e disponíveis diretamente da nossa vitrine.</p></div><a className="button white" href="https://polofriorefrigeracao.online/catalogo-publico/polo-frio" target="_blank" rel="noreferrer">Abrir vitrine completa <ArrowRight /></a></div>
        <div className="products" aria-live="polite">
          {catalogStatus === "loading" && [1, 2, 3].map(item => <article className="product skeleton" key={item}><div /><i /><i /><i /></article>)}
          {catalogStatus === "ready" && catalog.slice(0, 6).map(product => <article className="product" key={product.id}><div className="product-image">{product.photos?.[0]?.url ? <img src={product.photos[0].url} alt={productName(product)} /> : <Refrigerator />}<span>{product.condition === "NEW" ? "Novo" : "Revisado"}</span></div><div className="product-body"><small>{product.category === "READY_PRODUCT" ? "Equipamento" : "Peça e acessório"}</small><h3>{productName(product)}</h3><p>{product.catalogDescription || product.notes || "Disponível para consulta na Polo Frio."}</p><footer><strong>{price(product.salePrice)}</strong><a href={whatsapp} target="_blank" rel="noreferrer" aria-label={`Consultar ${productName(product)}`}><ArrowRight /></a></footer></div></article>)}
          {catalogStatus === "ready" && !catalog.length && <div className="empty"><Refrigerator /><h3>Novidades em breve</h3><p>Fale com nossa equipe para consultar os equipamentos disponíveis.</p><a href={whatsapp} target="_blank" rel="noreferrer">Consultar no WhatsApp</a></div>}
          {catalogStatus === "error" && <div className="empty"><Refrigerator /><h3>Consulte nossa vitrine</h3><p>Não foi possível carregar os produtos agora.</p><a href="https://polofriorefrigeracao.online/catalogo-publico/polo-frio" target="_blank" rel="noreferrer">Abrir catálogo público</a></div>}
        </div>
      </section>

      <section className="section team-mission" id="equipe">
        <div className="team-photo">
          <img src={`${import.meta.env.BASE_URL}equipe-polo-frio.webp`} alt="Equipe da Polo Frio Refrigeração" />
        </div>
        <div className="mission-copy">
          <p className="eyebrow">NOSSA EQUIPE E PROPÓSITO</p>
          <h2>Refrigeração com excelência, respeito e compromisso.</h2>
          <article><h3>Missão</h3><p>Nossa missão é entregar serviços de refrigeração com um atendimento de excelência e qualidade inigualável, garantindo a plena satisfação de nossos clientes e contribuindo para o bem-estar e conforto de suas famílias.</p></article>
          <article><h3>Visão</h3><p>Buscamos ser reconhecidos como a principal escolha em serviços de refrigeração em Palhoça e região, destacando-nos pelo profissionalismo, confiabilidade e compromisso com a satisfação do cliente.</p></article>
          <div className="mission-values">
            <article><ShieldCheck /><div><h3>Qualidade</h3><p>Comprometemo-nos com a excelência em tudo o que fazemos, desde os serviços prestados até o atendimento ao cliente.</p></div></article>
            <article><Star /><div><h3>Integridade e respeito</h3><p>Agimos com honestidade, transparência e ética. Valorizamos clientes, colaboradores e parceiros em relações de respeito mútuo.</p></div></article>
            <article><Clock3 /><div><h3>Compromisso</h3><p>Mantemos um compromisso inabalável com a satisfação do cliente, buscando sempre superar suas expectativas.</p></div></article>
          </div>
          <p className="priority">Na Polo Frio Refrigeração, sua satisfação é nossa prioridade. Conte conosco para todas as suas necessidades de refrigeração.</p>
        </div>
      </section>

      <section className="reviews" id="avaliações">
        <div className="reviews-heading"><p className="eyebrow">CLIENTES SATISFEITOS</p><h2>A confiança de quem já contou com a Polo Frio.</h2><p>Avaliações atualizadas automaticamente pelo Google Reviews Widget.</p></div>
        <ElfsightReviews />
      </section>

      <section className="location-section" aria-labelledby="location-heading">
        <div className="location-copy">
          <p className="eyebrow">ONDE ESTAMOS</p>
          <h2 id="location-heading">Venha nos visitar.</h2>
          <p>Estamos em Palhoça, com atendimento para São José e toda a região. Use o mapa para traçar sua rota até a Polo Frio.</p>
          <a className="location-address" href="https://www.google.com/maps/search/?api=1&query=Rua%20Jos%C3%A9%20Onofre%20Pereira%2C%20815%2C%20Bela%20Vista%2C%20Palho%C3%A7a%20-%20SC" target="_blank" rel="noreferrer"><MapPin /><span>Rua José Onofre Pereira, 815<br />Bela Vista, Palhoça · SC</span><ArrowRight /></a>
        </div>
        <div className="map-container"><iframe title="Localização da Polo Frio Refrigeração" src="https://www.google.com/maps?q=Rua%20Jos%C3%A9%20Onofre%20Pereira%2C%20815%2C%20Bela%20Vista%2C%20Palho%C3%A7a%20-%20SC&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" /></div>
      </section>

      <section className="contact" id="contato"><div><p className="eyebrow light">FALE COM A POLO FRIO</p><h2>Seu equipamento precisa de atenção?</h2><p>Envie uma mensagem. Nossa equipe retorna para entender sua necessidade e orientar o próximo passo.</p></div><div><a className="button white" href={whatsapp} target="_blank" rel="noreferrer"><Phone />Chamar no WhatsApp</a><a className="phone" href="tel:+5548988777182">(48) 98877-7182</a></div></section>
    </main>

    <footer className="footer"><div><a className="logo" href="#inicio"><span><Snowflake /></span><strong>POLO FRIO<small>REFRIGERAÇÃO</small></strong></a><p>Refrigeração com qualidade, transparência e atendimento próximo.</p></div><div><h3>Atendimento</h3><a href="tel:+5548988777182">(48) 98877-7182</a><a href="mailto:polofriorefrigeracao@gmail.com">polofriorefrigeracao@gmail.com</a><p>Seg. a Sex. · 8h às 18h</p></div><div><h3>Endereço</h3><p><MapPin /> Rua José Onofre Pereira, 815<br />Bela Vista, Palhoça · SC</p></div><small>© {new Date().getFullYear()} Polo Frio Refrigeração.</small></footer>
    <a className="whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><Phone /><span>Falar com técnico</span></a>
  </div>;
}
