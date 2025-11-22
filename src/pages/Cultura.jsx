import './Cultura.css';

function Cultura() {
  return (
    <div className="cultura">
      <section className="page-header">
        <h1>Cultura Krenak</h1>
        <p>Tradições, saberes e cosmovisão</p>
      </section>

      <section className="content-section">
        <div className="content-container">
          <h2>Língua Krenak</h2>
          <p>
            A língua Krenak pertence ao tronco linguístico Macro-Jê e é fundamental
            para a identidade do povo. Durante décadas de repressão, o uso da língua
            foi proibido e desencorajado, mas os Krenak resistiram mantendo viva sua
            língua materna através da oralidade.
          </p>
          <p>
            Atualmente, há um forte movimento de revitalização linguística, com
            anciãos ensinando as novas gerações. A língua Krenak é rica em expressões
            que revelam a profunda conexão do povo com a natureza e o território.
          </p>
          <div className="vocabulary">
            <h3>Algumas Palavras em Krenak:</h3>
            <ul>
              <li><strong>Borun:</strong> Gente, povo</li>
              <li><strong>Watu:</strong> Rio Doce (avô, ancestral)</li>
              <li><strong>Krenak:</strong> Cabeça redonda</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="content-section alternate">
        <div className="content-container">
          <h2>Cosmovisão e Espiritualidade</h2>
          <p>
            Para os Krenak, não há separação entre o mundo humano e o mundo natural.
            Tudo está interconectado: os rios, as montanhas, os animais, as plantas
            e os seres humanos fazem parte de uma mesma teia de vida.
          </p>
          <p>
            O Rio Doce (Watu) ocupa um lugar central na cosmologia Krenak. Ele não
            é apenas um recurso natural, mas um ser vivo, um ancestral que merece
            respeito e cuidado. Quando o rio sofre, o povo Krenak sofre junto.
          </p>
          <p>
            As montanhas e florestas também são consideradas sagradas, abrigando
            espíritos e energias que devem ser respeitadas. Os rituais e cantos
            Krenak buscam manter a harmonia entre os mundos visível e invisível.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="content-container">
          <h2>Arte e Artesanato</h2>
          <p>
            O artesanato Krenak reflete a relação profunda com a natureza. Cestos,
            redes, arcos, flechas e outros objetos são confeccionados com materiais
            da floresta, seguindo técnicas tradicionais transmitidas de geração em
            geração.
          </p>
          <p>
            A pintura corporal é outra expressão artística importante. Utilizando
            pigmentos naturais como urucum e jenipapo, os Krenak pintam seus corpos
            em rituais e celebrações. Cada padrão e cor possui significados
            específicos, relacionados a clãs, rituais e momentos da vida.
          </p>
          <div className="art-grid">
            <div className="art-item">
              <h3>🎨 Pintura Corporal</h3>
              <p>Urucum, jenipapo e outros pigmentos naturais</p>
            </div>
            <div className="art-item">
              <h3>🧺 Cestaria</h3>
              <p>Cestos e objetos trançados com fibras vegetais</p>
            </div>
            <div className="art-item">
              <h3>🏹 Arco e Flecha</h3>
              <p>Armas tradicionais para caça e rituais</p>
            </div>
            <div className="art-item">
              <h3>🪶 Adornos</h3>
              <p>Colares, cocares e ornamentos com penas e sementes</p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section alternate">
        <div className="content-container">
          <h2>Músicas e Cantos</h2>
          <p>
            A música é parte essencial da cultura Krenak. Os cantos tradicionais
            são entoados em rituais, celebrações e momentos cotidianos. Eles
            contam histórias, invocam espíritos, celebram a natureza e transmitem
            conhecimentos ancestrais.
          </p>
          <p>
            Cada canto possui uma função específica: há cantos de cura, cantos
            de plantio, cantos de caça e cantos de celebração. A transmissão oral
            dessas músicas é fundamental para manter viva a memória cultural do povo.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="content-container">
          <h2>Alimentação Tradicional</h2>
          <p>
            A alimentação Krenak está intimamente ligada ao território e às estações
            do ano. A caça, a pesca e a coleta de frutos, raízes e plantas da floresta
            compõem a dieta tradicional.
          </p>
          <p>
            O peixe do Rio Doce era fundamental na alimentação. Com a poluição do
            rio após o desastre de Mariana (2015), os Krenak perderam não apenas
            uma fonte de alimento, mas também uma parte importante de sua cultura
            e identidade.
          </p>
          <p>
            Além da pesca, cultivam roças de mandioca, milho, feijão e outras
            culturas, seguindo práticas agrícolas tradicionais que respeitam os
            ciclos da natureza.
          </p>
        </div>
      </section>

      <section className="content-section alternate">
        <div className="content-container">
          <h2>Transmissão de Conhecimentos</h2>
          <p>
            Na cultura Krenak, os conhecimentos são transmitidos oralmente, de
            anciãos para jovens. Os mais velhos são respeitados como guardiões
            da sabedoria e da história do povo.
          </p>
          <p>
            As crianças aprendem observando e participando das atividades cotidianas:
            acompanham os adultos na floresta, ouvem histórias ao redor do fogo,
            participam de rituais e absorvem a língua e os costumes desde cedo.
          </p>
          <p>
            Essa forma de educação valoriza a experiência prática, o respeito aos
            mais velhos e a conexão com o território. É uma pedagogia que forma
            não apenas indivíduos, mas membros de uma coletividade.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Cultura;
