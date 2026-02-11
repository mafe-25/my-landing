import './App.css'

function App() {
  return (
    <div className="container">
      
      <nav className="navbar">
        <h2 className="logo">🚀 MyBrand</h2>
        <div className="nav-links">
          <a href="#features">Funzionalità</a>
          <a href="#about">Chi siamo</a>
          <a href="#contact">Contatti</a>
        </div>
      </nav>

      <header className="hero">
        <h1>Benvenuto nella tua Landing Page</h1>
        <p>Questa è una pagina di prova creata con React + Vite</p>
        <button className="cta-button">Scopri di più</button>
      </header>

      <section id="features" className="features">
        <h2>Funzionalità</h2>
        <div className="cards">
          <div className="card">
            <h3>⚡ Veloce</h3>
            <p>Creato con Vite, il build tool più veloce</p>
          </div>
          <div className="card">
            <h3>🎨 Moderno</h3>
            <p>Design pulito e responsive</p>
          </div>
          <div className="card">
            <h3>🚀 Facile</h3>
            <p>Deploy su Vercel in un click</p>
          </div>
        </div>
      </section>

      <footer className="footer">
        <p>© 2026 MyBrand - Progetto di prova</p>
      </footer>

    </div>
  )
}

export default App