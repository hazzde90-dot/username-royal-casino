const games = [
  { name: "Royal Slots", icon: "♛", category: "سلوتس تجريبية", english: "Free slot-style game" },
  { name: "Lucky Wheel", icon: "✦", category: "عجلة الحظ", english: "Spin the virtual wheel" }
];

export default function Home() {
  return <main className="shell">
    <header className="top">
      <a className="logo" href="/">ROYAL CASINO</a>
      <nav className="nav"><a href="#games">الألعاب / Games</a><a href="#about">عن المنصة / About</a></nav>
      <div className="header-actions"><a className="text-link" href="/login">دخول</a><a className="btn" href="/register">إنشاء حساب مجاني</a></div>
    </header>
    <section className="hero home-hero">
      <div className="eyebrow">WELCOME TO ROYAL CASINO</div>
      <h1>أجواء ملكية. <span>لعب مجاني.</span></h1>
      <p>اكتشف ألعاباً ترفيهية بنقاط افتراضية مجانية. لا توجد أموال حقيقية أو إيداعات أو سحوبات أو جوائز نقدية.</p>
      <p className="hero-english">A premium free-play experience using virtual points only. No real-money deposits, withdrawals or cash prizes.</p>
      <div className="hero-actions"><a className="btn" href="/register">ابدأ مجاناً</a><a className="btn btn-dark" href="/login">لدي حساب</a></div>
      <div className="hero-seal">♛<small>ROYAL<br/>CLUB</small></div>
    </section>
    <section id="games">
      <div className="section-title"><div><div className="eyebrow">CHOOSE YOUR GAME</div><h2>الألعاب المتاحة</h2></div><span className="badge">100% FREE PLAY</span></div>
      <div className="grid">{games.map((game, index) => <article className="card game-preview" key={game.name}>
        <div className={`game-art game-art-${index}`}><span>{game.icon}</span></div><h3>{game.name}</h3><p className="muted">{game.category} · {game.english}</p>
        <a className="text-link" href="/games">العب بالنقاط الافتراضية ←</a>
      </article>)}</div>
    </section>
    <section id="about" className="notice home-notice">ROYAL CASINO منصة ترفيهية تجريبية. النقاط مجانية وغير قابلة للبيع أو الشراء أو التحويل أو السحب، ولا يمكن استبدالها بأموال أو جوائز.</section>
    <footer className="footer">© {new Date().getFullYear()} ROYAL CASINO — Free virtual entertainment · ترفيه افتراضي مجاني</footer>
  </main>;
}