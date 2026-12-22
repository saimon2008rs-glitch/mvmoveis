import { useMemo, useState } from "react";
import {
  ArrowDownRight,
  ArrowRight,
  Armchair,
  Check,
  ChevronDown,
  Heart,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";

type Product = {
  id: number;
  name: string;
  category: string;
  price: number;
  previous?: number;
  image: string;
  badge?: string;
  tone: string;
};

const products: Product[] = [
  { id: 1, name: "Sofá Nuvem 3 lugares", category: "Sala de estar", price: 3290, previous: 3890, image: "images/sala-estar.jpg", badge: "-15%", tone: "sage" },
  { id: 2, name: "Mesa Aurora em madeira", category: "Sala de jantar", price: 2190, image: "images/mesa-jantar.jpg", badge: "Feito para durar", tone: "sand" },
  { id: 3, name: "Cadeira Lume", category: "Cadeiras", price: 749, previous: 899, image: "images/cadeira-madeira.jpg", badge: "-17%", tone: "clay" },
  { id: 4, name: "Poltrona Serena", category: "Sala de estar", price: 1590, image: "images/ambiente-sala.jpg", tone: "sage" },
  { id: 5, name: "Conjunto Nativa", category: "Sala de jantar", price: 2790, image: "images/cadeiras-estofadas.jpg", badge: "Novo", tone: "sand" },
  { id: 6, name: "Sofá Raiz modular", category: "Sala de estar", price: 4590, image: "images/sofa-colorido.jpg", tone: "clay" },
];

const categories = ["Todos", "Sala de estar", "Sala de jantar", "Cadeiras"];
const asset = (path: string) => `${import.meta.env.BASE_URL}${path}`;
const formatPrice = (value: number) => value.toLocaleString("pt-BR", { style: "currency", currency: "BRL", maximumFractionDigits: 0 });

type CartLine = { product: Product; quantity: number };

export default function Home() {
  const [category, setCategory] = useState("Todos");
  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [saved, setSaved] = useState<number[]>([]);
  const [notice, setNotice] = useState("");

  const filtered = useMemo(() => products.filter((product) => {
    const matchesCategory = category === "Todos" || product.category === category;
    const matchesSearch = product.name.toLocaleLowerCase("pt-BR").includes(query.toLocaleLowerCase("pt-BR")) || product.category.toLocaleLowerCase("pt-BR").includes(query.toLocaleLowerCase("pt-BR"));
    return matchesCategory && matchesSearch;
  }), [category, query]);
  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  const subtotal = cart.reduce((sum, line) => sum + line.product.price * line.quantity, 0);

  const addToCart = (product: Product) => {
    setCart((current) => current.some((line) => line.product.id === product.id)
      ? current.map((line) => line.product.id === product.id ? { ...line, quantity: line.quantity + 1 } : line)
      : [...current, { product, quantity: 1 }]);
    setNotice(`${product.name} adicionada à sacola`);
    window.setTimeout(() => setNotice(""), 2400);
  };
  const changeQuantity = (id: number, delta: number) => setCart((current) => current.map((line) => line.product.id === id ? { ...line, quantity: line.quantity + delta } : line).filter((line) => line.quantity > 0));
  const toggleSaved = (id: number) => setSaved((current) => current.includes(id) ? current.filter((item) => item !== id) : [...current, id]);

  return (
    <div className="storefront">
      <div className="announcement"><Sparkles size={13} /><span>Design que acolhe. Condições especiais para transformar seu espaço.</span><a href="#colecao">Descubra <ArrowRight size={13} /></a></div>
      <header className="site-header">
        <button className="icon-button mobile-menu-button" aria-label="Abrir menu" onClick={() => setMobileMenu(!mobileMenu)}>{mobileMenu ? <X /> : <Menu />}</button>
        <a className="brand" href="#inicio" aria-label="MV Móveis, início"><span className="brand-mark">mv</span><span className="brand-name">mv<span>móveis</span></span></a>
        <nav className={`main-nav ${mobileMenu ? "nav-open" : ""}`} aria-label="Navegação principal">
          <a href="#colecao" onClick={() => setMobileMenu(false)}>Novidades</a>
          <a href="#colecao" onClick={() => { setCategory("Sala de estar"); setMobileMenu(false); }}>Sala de estar</a>
          <a href="#colecao" onClick={() => { setCategory("Sala de jantar"); setMobileMenu(false); }}>Sala de jantar</a>
          <a href="#manifesto" onClick={() => setMobileMenu(false)}>Nossa essência</a>
        </nav>
        <div className="header-actions">
          <button className="icon-button search-trigger" aria-label="Pesquisar produtos" onClick={() => setSearchOpen(!searchOpen)}><Search /></button>
          <button className="bag-button" aria-label={`Sacola, ${cartCount} itens`} onClick={() => setCartOpen(true)}><ShoppingBag size={19} /><span>Sacola</span><b>{cartCount}</b></button>
        </div>
      </header>
      {searchOpen && <div className="search-panel"><Search size={19} /><input autoFocus value={query} onChange={(event) => { setQuery(event.target.value); document.getElementById("colecao")?.scrollIntoView({ behavior: "smooth" }); }} placeholder="O que você procura?" aria-label="Pesquisar no catálogo" /><button className="icon-button" aria-label="Fechar pesquisa" onClick={() => { setSearchOpen(false); setQuery(""); }}><X /></button></div>}

      <main>
        <section className="hero" id="inicio">
          <div className="hero-copy"><p className="eyebrow"><span /> COLEÇÃO CASA VIVA · 2026</p><h1>Sua casa,<br />do <em>seu jeito.</em></h1><p className="hero-description">Peças que fazem espaço para bons momentos. Descubra móveis pensados para viver junto com você.</p><a className="button button-dark" href="#colecao">Encontre o seu próximo favorito <ArrowRight size={17} /></a><div className="hero-note"><span className="note-line" /> Design acolhedor, todos os dias</div></div>
          <div className="hero-visual"><img src={asset("images/sala-estar.jpg")} alt="Sala de estar luminosa com sofá confortável e decoração natural" /><div className="hero-stamp"><span>FEITO PARA</span><strong>viver<br />bem</strong><ArrowDownRight size={19} /></div><div className="hero-image-caption"><span>01 / 03</span><span>Ambientes com alma</span></div></div>
          <div className="hero-side-label">MÓVEIS QUE CONTAM HISTÓRIAS</div>
        </section>

        <section className="benefits" aria-label="Vantagens MV Móveis"><div><span className="benefit-icon"><Armchair size={18} /></span><p><strong>Design com propósito</strong><small>Escolhas que fazem sentido</small></p></div><div><span className="benefit-icon">↗</span><p><strong>Feito para durar</strong><small>Qualidade em cada detalhe</small></p></div><div><span className="benefit-icon">♡</span><p><strong>Casa com personalidade</strong><small>Seu espaço, sua história</small></p></div><div className="benefit-footnote">BONS MOMENTOS COMEÇAM EM CASA</div></section>

        <section className="collection section-wrap" id="colecao"><div className="section-heading"><div><p className="eyebrow">SELECIONADOS PARA VOCÊ</p><h2>Peças para <em>ficar.</em></h2><p className="section-subtitle">Feitas para acompanhar seu ritmo e deixar a casa ainda mais sua.</p></div><a className="text-link" href="#produtos">Ver coleção completa <ArrowRight size={16} /></a></div>
          <div className="category-row" id="produtos"><div className="category-tabs" role="group" aria-label="Filtrar por categoria">{categories.map((item) => <button key={item} className={category === item ? "category-tab active" : "category-tab"} onClick={() => setCategory(item)}>{item}</button>)}</div><span className="result-count"><SlidersHorizontal size={14} /> {filtered.length} peças</span></div>
          <div className="product-grid">{filtered.map((product, index) => <article className={`product-card ${index === 1 ? "product-card-featured" : ""}`} key={product.id}><div className={`product-image ${product.tone}`}><img src={asset(product.image)} alt={product.name} loading="lazy" />{product.badge && <span className="product-badge">{product.badge}</span>}<button className={`favorite-button ${saved.includes(product.id) ? "is-saved" : ""}`} onClick={() => toggleSaved(product.id)} aria-label={saved.includes(product.id) ? "Remover dos favoritos" : "Adicionar aos favoritos"}><Heart size={17} fill={saved.includes(product.id) ? "currentColor" : "none"} /></button><button className="quick-add" onClick={() => addToCart(product)}><Plus size={16} /> Adicionar à sacola</button></div><div className="product-meta"><span>{product.category}</span><span>MV · {String(product.id).padStart(2, "0")}</span></div><div className="product-title-row"><h3>{product.name}</h3><span className="product-price">{formatPrice(product.price)}</span></div>{product.previous && <p className="old-price">De {formatPrice(product.previous)} <span>· ou 6x sem juros</span></p>}</article>)}</div>
          {filtered.length === 0 && <div className="empty-state"><Search size={22} /><p>Nenhuma peça encontrada. Tente outro nome ou categoria.</p></div>}
        </section>

        <section className="editorial" id="manifesto"><div className="editorial-photo"><img src={asset("images/ambiente-sala.jpg")} alt="Ambiente de estar com tons naturais e móveis de madeira" loading="lazy" /><span>UM RESPIRO NO SEU DIA</span></div><div className="editorial-copy"><p className="eyebrow">MAIS QUE MOBILIAR</p><h2>É sobre como<br />você se <em>sente.</em></h2><p>A gente acredita que a casa não precisa estar pronta. Ela precisa ter a sua cara. Por isso, escolhemos peças que convidam a desacelerar, receber e viver cada cantinho.</p><a href="#colecao" className="text-link">Conheça nossas escolhas <ArrowRight size={16} /></a><div className="editorial-sign">com carinho, <strong>MV.</strong></div></div></section>

        <section className="offer-banner"><div className="offer-icon"><Sparkles size={24} /></div><div><p className="eyebrow">UM BOM COMEÇO PARA A SUA CASA</p><h2>Peças especiais.<br /><em>Novas possibilidades.</em></h2></div><a className="button button-light" href="#colecao">Explorar a coleção <ArrowRight size={16} /></a><span className="offer-deco">MV</span></section>
      </main>

      <footer className="site-footer"><div className="footer-main"><a className="brand footer-brand" href="#inicio"><span className="brand-mark">mv</span><span className="brand-name">mv<span>móveis</span></span></a><div className="footer-message"><h2>Casa boa é casa <em>vivida.</em></h2><p>Escolhas feitas com cuidado para os seus melhores momentos.</p></div><div className="footer-contact"><span>PRECISA DE UMA MÃO?</span><p>Nossa equipe pode ajudar você a escolher.</p><a href="#colecao">Explore as peças <ArrowRight size={15} /></a></div></div><div className="footer-bottom"><span>© 2026 MV Móveis · Feito para viver bem.</span><span>Atendimento personalizado para sua casa</span><a href="#inicio">Voltar ao topo ↑</a></div></footer>

      {cartOpen && <div className="drawer-backdrop" onClick={() => setCartOpen(false)}><aside className="cart-drawer" role="dialog" aria-modal="true" aria-label="Sua sacola" onClick={(event) => event.stopPropagation()}><div className="drawer-heading"><div><span className="eyebrow">ESCOLHAS COM CARINHO</span><h2>Sua sacola <span>({cartCount})</span></h2></div><button className="icon-button" aria-label="Fechar sacola" onClick={() => setCartOpen(false)}><X /></button></div>{cart.length === 0 ? <div className="cart-empty"><ShoppingBag size={32} /><h3>Por enquanto, ela está leve.</h3><p>Adicione uma peça que tenha a sua cara.</p><button className="button button-dark" onClick={() => { setCartOpen(false); document.getElementById("colecao")?.scrollIntoView({ behavior: "smooth" }); }}>Explorar a coleção <ArrowRight size={16} /></button></div> : <><div className="cart-lines">{cart.map(({ product, quantity }) => <div className="cart-line" key={product.id}><img src={asset(product.image)} alt="" /><div className="cart-line-info"><span>{product.category}</span><strong>{product.name}</strong><b>{formatPrice(product.price)}</b><div className="quantity-control"><button aria-label="Diminuir quantidade" onClick={() => changeQuantity(product.id, -1)}><Minus size={13} /></button><span>{quantity}</span><button aria-label="Aumentar quantidade" onClick={() => changeQuantity(product.id, 1)}><Plus size={13} /></button></div></div><button className="remove-line" aria-label="Remover item" onClick={() => setCart((current) => current.filter((line) => line.product.id !== product.id))}><X size={16} /></button></div>)}</div><div className="cart-summary"><div><span>Subtotal</span><strong>{formatPrice(subtotal)}</strong></div><p>Valores demonstrativos. Fale com a equipe para consultar disponibilidade e condições.</p><button className="button button-dark checkout-button" onClick={() => setNotice("Vitrine demonstrativa — consulte a equipe para disponibilidade e compra.")}><Check size={16} /> Consultar disponibilidade</button></div></>}</aside></div>}
      {notice && <div className="toast-message" role="status">{notice}<button aria-label="Fechar aviso" onClick={() => setNotice("")}><X size={14} /></button></div>}
      <button className="floating-chevron" aria-label="Voltar ao início" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}><ChevronDown size={18} /></button>
    </div>
  );
}
