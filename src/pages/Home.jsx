import './Home.css';

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-content">
          <h1>Povo Krenak</h1>
          <p className="subtitle">Guardiões do Rio Doce - Watu</p>
          <p className="intro">
            Os Krenak são um povo indígena brasileiro que habita o Vale do Rio Doce,
            em Minas Gerais. Conhecidos como "cabeças redondas" ou Botocudos,
            os Krenak mantêm viva sua cultura, língua e tradições ancestrais.
          </p>
        </div>
      </section>

      <section className="about">
        <div className="content-container">
          <h2>Quem São os Krenak?</h2>
          <p>
            Os Krenak pertencem ao tronco linguístico Macro-Jê e se autodenominam
            "Borun", que significa "gente". Sua história é marcada por intensa
            resistência contra invasões, massacres e tentativas de assimilação
            cultural ao longo dos séculos.
          </p>
          <p>
            Atualmente, o povo Krenak vive principalmente na Terra Indígena Krenak,
            localizada no município de Resplendor, em Minas Gerais, às margens do
            Rio Doce, que eles chamam carinhosamente de Watu (avô ou ancestral).
          </p>
        </div>
      </section>

      <section className="highlights">
        <div className="content-container">
          <h2>Aspectos Importantes</h2>
          <div className="cards">
            <div className="card">
              <h3>🌊 Rio Doce - Watu</h3>
              <p>
                O Rio Doce é sagrado para os Krenak. Considerado um ser vivo,
                um ancestral que nutre e protege o povo. O desastre de Mariana
                em 2015 foi uma ferida profunda na alma Krenak.
              </p>
            </div>
            <div className="card">
              <h3>🗣️ Língua Krenak</h3>
              <p>
                A língua Krenak, do tronco Macro-Jê, é mantida viva através de
                esforços comunitários. Há iniciativas de documentação e ensino
                para as novas gerações.
              </p>
            </div>
            <div className="card">
              <h3>🎭 Cultura e Tradições</h3>
              <p>
                Rituais, cantos, pinturas corporais e artesanato são expressões
                da identidade Krenak. A transmissão oral de conhecimentos é
                fundamental para a preservação cultural.
              </p>
            </div>
            <div className="card">
              <h3>✊ Resistência</h3>
              <p>
                Os Krenak enfrentaram guerras, reformatórios indígenas e tentativas
                de genocídio. Sua resistência é um testemunho de força e dignidade.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="leadership">
        <div className="content-container">
          <h2>Lideranças Importantes</h2>
          <div className="leader-info">
            <h3>Ailton Krenak</h3>
            <p>
              Ailton Krenak é uma das vozes indígenas mais importantes do Brasil.
              Filósofo, ambientalista e escritor, ele é conhecido por seu discurso
              histórico na Assembleia Constituinte de 1987, quando pintou o rosto
              de preto em protesto contra retrocessos nos direitos indígenas.
            </p>
            <p>
              Suas obras, como "Ideias para adiar o fim do mundo" e "A vida não é útil",
              questionam o modelo de desenvolvimento ocidental e propõem outras formas
              de existir e se relacionar com a natureza.
            </p>
          </div>
        </div>
      </section>

      <section className="call-to-action">
        <div className="content-container">
          <h2>Conheça Mais</h2>
          <p>
            Explore as demais seções deste site para conhecer em profundidade
            a história, cultura, território e lutas do povo Krenak.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Home;
