import { useEffect, useState } from "react";
import { ArrowRight, Check, ChevronRight, Clock3, MapPin, Menu, Phone, Refrigerator, ShieldCheck, Snowflake, Sparkles, Star, Truck, Wrench, X } from "lucide-react";

const catalogUrl = import.meta.env.DEV ? "/catalog-api" : import.meta.env.VITE_CATALOG_API_URL || "https://polofriorefrigeracao.online/api/public/catalog/polo-frio";
const whatsapp = "https://wa.me/5548988777182?text=Olá!%20Gostaria%20de%20falar%20com%20a%20Polo%20Frio.";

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
      <a className="logo" href="#inicio" aria-label="Polo Frio, início"><span><Snowflake /></span><strong>POLO FRIO<small>REFRIGERAÇÃO</small></strong></a>
      <nav className={menuOpen ? "nav nav-open" : "nav"} aria-label="Navegação principal">
        {["Início", "Serviços", "Catálogo", "Sobre", "Contato"].map(label => <a key={label} href={`#${label === "Início" ? "inicio" : label.toLowerCase()}`} onClick={() => setMenuOpen(false)}>{label}</a>)}
      </nav>
      <a className="header-button" href={whatsapp} target="_blank" rel="noreferrer"><Phone />Falar com técnico</a>
      <button className="menu" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-label="Abrir menu">{menuOpen ? <X /> : <Menu />}</button>
    </header>

    <main id="conteudo">
      <section className="hero" id="inicio">
        <div className="hero-copy">
          <p className="eyebrow"><Sparkles />REFRIGERAÇÃO QUE RESOLVE</p>
          <h1>Cuidamos do frio que move a sua <em>rotina.</em></h1>
          <p>Assistência técnica, equipamentos revisados e atendimento próximo para deixar tudo funcionando do jeito certo.</p>
          <div className="actions"><a className="button primary" href={whatsapp} target="_blank" rel="noreferrer">Solicitar atendimento <ArrowRight /></a><a className="button outline" href="#catalogo">Ver catálogo <ChevronRight /></a></div>
          <div className="proof"><span className="proof-icon"><ShieldCheck /></span><p><strong>Atendimento humano e especializado</strong><br />Palhoça, São José e região.</p></div>
        </div>
        <div className="hero-art" aria-hidden="true"><div className="orb one" /><div className="orb two" /><div className="cold-card"><Snowflake /><span>Temperatura<br /><strong>sob controle</strong></span></div><div className="fridge"><i /><b><Snowflake /></b></div><div className="tech-card"><Check /><span><strong>Equipe especializada</strong><small>Para cuidar do seu equipamento</small></span></div></div>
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

      <section className="section about" id="sobre"><div className="about-art"><Snowflake /><div><strong>Refrigeração com responsabilidade.</strong><span>Palhoça · SC</span></div></div><div className="about-copy"><p className="eyebrow">SOBRE A POLO FRIO</p><h2>Mais tranquilidade para quem depende de refrigeração.</h2><p>Somos uma empresa de Palhoça focada em atendimento confiável, técnica bem executada e comunicação clara em cada serviço.</p><div className="values"><article><ShieldCheck /><span><strong>Qualidade</strong>Serviços bem-feitos, com atenção aos detalhes.</span></article><article><Star /><span><strong>Transparência</strong>Você entende o que precisa antes de decidir.</span></article><article><Clock3 /><span><strong>Compromisso</strong>Respeito ao seu tempo e à sua rotina.</span></article></div></div></section>

      <section className="contact" id="contato"><div><p className="eyebrow light">FALE COM A POLO FRIO</p><h2>Seu equipamento precisa de atenção?</h2><p>Envie uma mensagem. Nossa equipe retorna para entender sua necessidade e orientar o próximo passo.</p></div><div><a className="button white" href={whatsapp} target="_blank" rel="noreferrer"><Phone />Chamar no WhatsApp</a><a className="phone" href="tel:+5548988777182">(48) 98877-7182</a></div></section>
    </main>

    <footer className="footer"><div><a className="logo" href="#inicio"><span><Snowflake /></span><strong>POLO FRIO<small>REFRIGERAÇÃO</small></strong></a><p>Refrigeração com qualidade, transparência e atendimento próximo.</p></div><div><h3>Atendimento</h3><a href="tel:+5548988777182">(48) 98877-7182</a><a href="mailto:polofriorefrigeracao@gmail.com">polofriorefrigeracao@gmail.com</a><p>Seg. a Sex. · 8h às 18h</p></div><div><h3>Endereço</h3><p><MapPin /> Rua José Onofre Pereira, 815<br />Bela Vista, Palhoça · SC</p></div><small>© {new Date().getFullYear()} Polo Frio Refrigeração.</small></footer>
    <a className="whatsapp" href={whatsapp} target="_blank" rel="noreferrer"><Phone /><span>Falar com técnico</span></a>
  </div>;
}
