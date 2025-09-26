import React, { useState, useEffect } from 'react';
import './App.css';

function ContadorCurtidas() {
  const [curtidas, setCurtidas] = useState(0);

  useEffect(() => {
    if (curtidas >= 5) {
      alert('Curtidas em alta!');
      console.log('Curtidas em alta! Contador atual:', curtidas);
    }
  }, [curtidas]); 

  const incrementarCurtidas = () => {
    setCurtidas(prevCurtidas => prevCurtidas + 1);
  };

  return (
    <div className="contador-container">
      <div className="postagem">
        <h2>Postagem Exemplo</h2>
        <p>Este é um exemplo de postagem nas redes sociais!</p>
        
        <div className="curtidas-section">
          <div className="contador-display">
            <span className="numero-curtidas">{curtidas}</span>
            <span className="label-curtidas">
              {curtidas === 1 ? 'curtida' : 'curtidas'}
            </span>
          </div>
          
          <button 
            className="btn-curtir" 
            onClick={incrementarCurtidas}
            aria-label="Curtir postagem"
          >
            👍 Curtir
          </button>
        </div>

        {curtidas >= 5 && (
          <div className="mensagem-alta">
            🔥 Curtidas em alta!
          </div>
        )}
      </div>
    </div>
  );
}

export default ContadorCurtidas;