const WORDS = ['World', 'Les amis', 'Dolly', 'You'];

function Accueil() {
  return (
    <section className="hero">
      <p className="greeting" aria-label="Hello World">
        <span className="greeting__hello" aria-hidden="true">Hello</span>
        <span className="greeting__bracket" aria-hidden="true">[</span>
        <span className="greeting__window" aria-hidden="true">
          <span className="greeting__list">
            {WORDS.map((word) => (
              <span key={word} className="greeting__word">{word}</span>
            ))}
          </span>
        </span>
        <span className="greeting__bracket" aria-hidden="true">]</span>
      </p>

      <h1 className="hero__title">
        Je m'appelle <span className="accent">Matéo Balthazard</span>
      </h1>
      <p className="hero__subtitle">Bienvenue sur mon portfolio</p>
    </section>
  );
}

export default Accueil;
