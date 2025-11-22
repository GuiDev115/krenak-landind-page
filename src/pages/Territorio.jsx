import './Territorio.css';

function Territorio() {
  return (
    <div className="territorio">
      <section className="page-header">
        <h1>Território Krenak</h1>
        <p>Terra, rio e identidade</p>
      </section>

      <section className="content-section">
        <div className="content-container">
          <h2>Terra Indígena Krenak</h2>
          <p>
            A Terra Indígena Krenak está localizada no município de Resplendor,
            no Vale do Rio Doce, leste de Minas Gerais. Com aproximadamente
            4.000 hectares, foi oficialmente demarcada em 1997, após décadas
            de luta e reivindicações do povo Krenak.
          </p>
          <p>
            Embora a demarcação tenha sido uma conquista importante, o território
            atual representa apenas uma fração das terras tradicionalmente ocupadas
            pelos Krenak. Historicamente, eles transitavam por uma vasta região
            que abrangia partes de Minas Gerais e Espírito Santo.
          </p>
          <div className="info-box">
            <h3>Dados da Terra Indígena:</h3>
            <ul>
              <li><strong>Localização:</strong> Resplendor, Minas Gerais</li>
              <li><strong>Área:</strong> Aproximadamente 4.000 hectares</li>
              <li><strong>Demarcação:</strong> 1997</li>
              <li><strong>População:</strong> Cerca de 400 pessoas (estimativa)</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="content-section alternate">
        <div className="content-container">
          <h2>O Rio Doce - Watu</h2>
          <p>
            O Rio Doce, chamado pelos Krenak de Watu (que significa avô ou ancestral),
            é muito mais do que um rio. Ele é um ser vivo, um parente, um guardião
            espiritual do povo Krenak. Toda a cosmologia e a identidade Krenak estão
            entrelaçadas com o rio.
          </p>
          <p>
            O Watu sempre foi fonte de alimento (pesca), de água potável, de rituais
            sagrados e de conexão com o mundo espiritual. As margens do rio são locais
            de memória, onde aconteceram eventos importantes da história Krenak.
          </p>
          <div className="quote-box">
            <p>
              "Quando você vai às beiras do rio, ele está ali, respira, é uma pessoa.
              O rio não é diferente do meu avô ou do meu pai. Quando você mata o rio,
              você está matando um parente."
            </p>
            <cite>- Ailton Krenak</cite>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="content-container">
          <h2>O Desastre de Mariana (2015)</h2>
          <p>
            Em 5 de novembro de 2015, o rompimento da barragem de Fundão, em Mariana
            (MG), foi um dos maiores desastres ambientais da história do Brasil.
            Milhões de metros cúbicos de rejeitos de mineração desceram o Rio Doce,
            devastando tudo pelo caminho.
          </p>
          <p>
            Para os Krenak, o desastre foi muito além de uma tragédia ambiental.
            Foi o assassinato de um parente, a destruição de um ser sagrado. O rio
            morreu, os peixes morreram, a água ficou imprópria para consumo e para
            os rituais.
          </p>
          <p>
            A lama tóxica transformou o rio cristalino em um curso de água marrom
            e contaminado. A pesca, atividade fundamental para a subsistência e
            cultura Krenak, tornou-se impossível. Os rituais de conexão com o Watu
            foram interrompidos.
          </p>
          <p>
            Até hoje, os Krenak sofrem as consequências do desastre. Embora haja
            processos de reparação em andamento, nenhuma indenização pode trazer
            de volta o rio que era. A ferida na alma Krenak permanece aberta.
          </p>
        </div>
      </section>

      <section className="content-section alternate">
        <div className="content-container">
          <h2>Biodiversidade e Meio Ambiente</h2>
          <p>
            O território Krenak abriga uma rica biodiversidade típica da Mata
            Atlântica. Florestas, nascentes, diversidade de fauna e flora compõem
            um ecossistema fundamental para a vida do povo e de toda a região.
          </p>
          <p>
            Os Krenak sempre foram guardiões desse território. Seus conhecimentos
            tradicionais sobre plantas medicinais, ciclos da natureza e manejo
            sustentável são essenciais para a conservação ambiental.
          </p>
          <div className="environment-grid">
            <div className="env-item">
              <h3>🌳 Mata Atlântica</h3>
              <p>Floresta nativa preservada pelos Krenak</p>
            </div>
            <div className="env-item">
              <h3>💧 Nascentes</h3>
              <p>Fontes de água limpa e vida</p>
            </div>
            <div className="env-item">
              <h3>🦜 Fauna</h3>
              <p>Diversidade de animais nativos</p>
            </div>
            <div className="env-item">
              <h3>🌿 Flora</h3>
              <p>Plantas medicinais e alimentícias</p>
            </div>
          </div>
        </div>
      </section>

      <section className="content-section">
        <div className="content-container">
          <h2>Pressões e Ameaças ao Território</h2>
          <p>
            O território Krenak enfrenta diversas ameaças e pressões externas:
          </p>
          <ul className="threat-list">
            <li>
              <strong>Mineração:</strong> A região é rica em minérios, o que atrai
              empresas mineradoras. O desastre de Mariana mostrou os perigos dessa
              atividade.
            </li>
            <li>
              <strong>Desmatamento:</strong> Pressão de fazendeiros e madeireiros
              sobre as áreas florestais.
            </li>
            <li>
              <strong>Poluição:</strong> Além da lama de rejeitos, há poluição por
              agrotóxicos e esgoto.
            </li>
            <li>
              <strong>Invasões:</strong> Tentativas de invasão do território por
              não-indígenas.
            </li>
            <li>
              <strong>Mudanças Climáticas:</strong> Alterações nos ciclos naturais
              afetam a vida tradicional.
            </li>
          </ul>
        </div>
      </section>

      <section className="content-section alternate">
        <div className="content-container">
          <h2>Luta pela Terra e Reparação</h2>
          <p>
            Os Krenak continuam lutando por seus direitos territoriais. Isso inclui:
          </p>
          <ul className="fight-list">
            <li>Ampliação do território demarcado</li>
            <li>Reparação integral pelos danos do desastre de Mariana</li>
            <li>Recuperação do Rio Doce</li>
            <li>Proteção contra invasões e atividades predatórias</li>
            <li>Reconhecimento dos direitos territoriais ancestrais</li>
          </ul>
          <p>
            A luta é árdua, mas os Krenak seguem firmes, como sempre fizeram ao
            longo de sua história. O território não é apenas terra: é identidade,
            é memória, é vida.
          </p>
        </div>
      </section>
    </div>
  );
}

export default Territorio;
