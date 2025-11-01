import React, { useState } from "react";
import "./styles.css";

export default function App() {
  const [showCode, setShowCode] = useState(false);

  const hackCode = `javascript:fetch("https://raw.githubusercontent.com/Niximkk/Khanware/refs/heads/main/Khanware.js").then(t=>t.text()).then(eval);`;

  const handleHackClick = () => {
    setShowCode(!showCode);
  };

  return (
    <div className="container">
      <header>
        <h1>🚀 Hack para Khan Academy</h1>
        <p>
          Eu e minha equipe da <strong>KLB</strong> descobrimos um hack incrível
          para a Khan Academy. Estamos disponibilizando aqui para você!
        </p>
        <a
          href="https://www.youtube.com/@PATIN_OFC1"
          target="_blank"
          rel="noopener noreferrer"
          className="subscribe-button"
        >
          🎥 Inscreva-se no canal PATIN_OFC1
        </a>
      </header>

      <section className="hack-section">
        <h2>💻 Como usar o hack</h2>
        <p>Clique no botão abaixo para visualizar o código do hack:</p>
        <button className="hack-button" onClick={handleHackClick}>
          {showCode ? "Ocultar Código" : "Mostrar Código do Hack"}
        </button>

        {showCode && (
          <div className="code-box">
            <p>📜 Copie e cole no console do navegador:</p>
            <code>{hackCode}</code>
          </div>
        )}

        <p className="disclaimer">
          ⚠️ Use por sua conta e risco. Este conteúdo é apenas para fins
          educacionais.
        </p>
      </section>

      <section className="video-section">
        <h2>📺 Tutorial em vídeo</h2>
        <div className="video-container">
          <iframe
            width="100%"
            height="315"
            src="https://www.youtube.com/embed/5Z9MTnLS99I"
            title="Tutorial do Hack"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      </section>

      <footer>
        <p>© 2025 KLB Team. Todos os direitos reservados.</p>
      </footer>
    </div>
  );
}
