import './Historia.css';

function Historia() {
  return (
    <div className="historia">
      <section className="page-header">
        <h1>História do Povo Krenak</h1>
        <p>Uma trajetória de resistência e sobrevivência</p>
      </section>

      <section className="content-section">
        <div className="content-container">
          <h2>Origens e Território Ancestral</h2>
          <p>
            Os Krenak, também conhecidos como Botocudos pelos colonizadores, habitam
            há milênios a região do Vale do Rio Doce. O termo "Botocudo" faz referência
            aos adornos labiais e auriculares que usavam tradicionalmente, mas os Krenak
            se autodenominam "Borun", que significa simplesmente "gente" ou "povo".
          </p>
          <p>
            Seu território ancestral se estendia por vastas áreas de Minas Gerais e
            Espírito Santo, acompanhando o curso do Rio Doce, rio sagrado que chamam
            de Watu (avô). Esta relação profunda com o rio é fundamental para entender
            a cosmologia e a identidade Krenak.
          </p>
        </div>
      </section>

      <section className="content-section alternate">
        <div className="content-container">
          <h2>A Colonização e os Conflitos</h2>
          <p>
            Com a chegada dos colonizadores portugueses, teve início um período trágico
            para os Krenak. No século XIX, foram declaradas "Guerras Justas" contra os
            povos considerados "hostis" na região do Rio Doce. Os Krenak resistiram
            bravamente, mas sofreram massacres e perseguições sistemáticas.
          </p>
          <p>
            Em 1808, Dom João VI autorizou oficialmente a guerra contra os "índios
            botocudos", considerados obstáculos ao desenvolvimento econômico da região.
            Essa declaração legitimou a violência e levou à morte de milhares de
            indígenas e à destruição de inúmeras aldeias.
          </p>
          <div className="timeline">
            <div className="timeline-item">
              <h3>Século XIX</h3>
              <p>Guerras contra os colonizadores e resistência armada</p>
            </div>
            <div className="timeline-item">
              <h3>1920-1940</h3>
              <p>Criação do Serviço de Proteção aos Índios (SPI)</p>
            </div>
            <div className="timeline-item">
              <h3>1950-1970</h3>
              <p>Período de aldeamentos forçados e tentativas de assimilação</p>
            </div>
            <div className="timeline-item">
              <h3>1972</h3>
              <p>Criação do reformatório Krenak - prisão indígena</p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="content-container">
          <h2>O Reformatório Krenak: Prisão Indígena</h2>
          <p>
            Um dos capítulos mais sombrios da história Krenak foi a criação do
            "Reformatório Krenak" durante a ditadura militar brasileira (1964-1985).
            Entre 1969 e 1979, a Terra Indígena Krenak foi transformada em um centro
            de detenção para indígenas considerados "problemáticos" de todo o Brasil.
          </p>
          <p>
            No reformatório, indígenas eram submetidos a trabalhos forçados, torturas,
            privação de alimentos e violências diversas. O objetivo era "civilizar"
            e punir aqueles que resistiam às políticas assimilacionistas. Muitos
            morreram neste período, e as marcas dessa violência persistem na memória
            coletiva do povo Krenak.
          </p>
          <p>
            Em 2015, a Comissão Nacional da Verdade reconheceu oficialmente as
            violações de direitos humanos cometidas contra os povos indígenas durante
            a ditadura militar, incluindo as atrocidades do Reformatório Krenak.
          </p>
        </div>
      </section>

      <section className="content-section alternate">
        <div className="content-container">
          <h2>Demarcação Territorial</h2>
          <p>
            A luta pela demarcação da Terra Indígena Krenak foi longa e difícil.
            Somente em 1997, após décadas de reivindicações, a terra foi oficialmente
            demarcada, garantindo aos Krenak o direito ao território ancestral.
          </p>
          <p>
            A Terra Indígena Krenak possui aproximadamente 4.000 hectares, localizada
            no município de Resplendor, Minas Gerais. Embora seja uma conquista
            importante, o território demarcado é significativamente menor do que a
            extensão das terras tradicionalmente ocupadas pelo povo Krenak.
          </p>
        </div>
      </section>

      <section className="content-section">
        <div className="content-container">
          <h2>Recuperação e Resistência Contemporânea</h2>
          <p>
            Apesar de todas as adversidades, o povo Krenak nunca deixou de resistir.
            Nas últimas décadas, houve um fortalecimento da identidade cultural,
            com esforços de revitalização da língua, resgate de tradições e
            fortalecimento da organização política.
          </p>
          <p>
            Lideranças Krenak, como Ailton Krenak, têm sido fundamentais para levar
            as questões indígenas ao debate nacional e internacional. Suas vozes
            ecoam em defesa dos direitos territoriais, da preservação ambiental e
            de um modo de vida que respeita a natureza.
          </p>
          <p>
            Hoje, os Krenak continuam lutando por justiça, reparação histórica e
            pelo direito de viver segundo suas tradições ancestrais. Sua história
            é um testemunho de resiliência e dignidade diante da opressão.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Historia;
