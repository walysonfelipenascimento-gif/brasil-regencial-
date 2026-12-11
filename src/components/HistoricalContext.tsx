import { ArrowRight } from 'lucide-react';

export default function HistoricalContext({ onOpenTimeline }: { onOpenTimeline: () => void }) {
 return <div className="historicalContextPage">
  <section className="regencyStory">
    <div className="sectionHead"><div><span className="sectionKicker">ENTENDA O PERÍODO</span><h2>Como o Brasil chegou à Regência?</h2></div><span className="storyPeriod">1831 — 1840</span></div>
    <div className="storyGrid">
      <article className="storyCard storyCard--start"><span className="storyNumber">01 · O COMEÇO</span><h3>Um trono sem imperador</h3><p>Em 7 de abril de 1831, Dom Pedro I abdicou. Seu filho, Pedro de Alcântara, tinha apenas cinco anos e não podia assumir o governo. O país passou a ser dirigido por regentes.</p></article>
      <article className="storyCard"><span className="storyNumber">02 · QUEM GOVERNOU</span><h3>Da Regência Trina à Una</h3><p>Primeiro, três regentes dividiram o poder. Depois do Ato Adicional de 1834, o país passou a eleger um regente único: Diogo Antônio Feijó e, em seguida, Pedro de Araújo Lima.</p></article>
      <article className="storyCard"><span className="storyNumber">03 · AS TENSÕES</span><h3>Um país em revolta</h3><p>Disputas sobre autonomia, pobreza, escravidão, recrutamento e poder local alimentaram conflitos como Cabanagem, Farroupilha, Sabinada, Revolta dos Malês e Balaiada.</p></article>
      <article className="storyCard storyCard--end"><span className="storyNumber">04 · O ENCERRAMENTO</span><h3>A Maioridade em 1840</h3><p>Em julho de 1840, apoiadores de Pedro de Alcântara conseguiram antecipar sua maioridade. Aos 14 anos, ele foi declarado imperador, encerrando o governo regencial.</p></article>
    </div>
  </section>
  <section className="didYouKnow">
    <div className="sectionHead"><div><span className="sectionKicker">CURIOSIDADES HISTÓRICAS</span><h2>Você sabia?</h2><p className="sectionDescription">Pequenos detalhes que ajudam a enxergar a década por outros ângulos.</p></div><span className="factStamp">VOCÊ SABIA? ✦</span></div>
    <div className="factGrid">
      <article className="factCard"><span>01 / IDADE</span><h3>O futuro imperador era uma criança.</h3><p>Quando Dom Pedro I abdicou, em 1831, seu herdeiro tinha só cinco anos. A Constituição previa um governo regencial até sua maioridade.</p></article>
      <article className="factCard"><span>02 / POLÍTICA</span><h3>O poder mudou de formato.</h3><p>O Ato Adicional de 1834 criou Assembleias Legislativas Provinciais e transformou a Regência Trina em Regência Una eletiva.</p></article>
      <article className="factCard"><span>03 / SOCIEDADE</span><h3>Nem todos tinham voz política.</h3><p>A sociedade era profundamente desigual e a escravidão continuava legal. Grande parte da população não participava das decisões do Estado.</p></article>
      <article className="factCard"><span>04 / REVOLTAS</span><h3>As revoltas tinham motivos diferentes.</h3><p>Não existiu uma única causa: conflitos reuniam disputas locais, questões econômicas, desigualdade, escravidão e projetos políticos distintos.</p></article>
      <article className="factCard"><span>05 / TEMPO</span><h3>Nem toda revolta terminou em 1840.</h3><p>A Farroupilha continuou até 1845 e a Balaiada até 1841. O fim da Regência não encerrou todos os conflitos.</p></article>
      <article className="factCard"><span>06 / DESFECHO</span><h3>A Maioridade foi antecipada.</h3><p>Pedro de Alcântara tinha 14 anos quando foi declarado maior em julho de 1840. A decisão foi uma articulação política para encerrar a Regência.</p></article>
      <article className="factCard"><span>07 / LEGISLAÇÃO</span><h3>Uma lei proibiu o tráfico em 1831.</h3><p>A Lei Feijó proibiu a entrada de africanos escravizados, mas foi amplamente descumprida. O tráfico ilegal continuou por muitos anos.</p></article>
      <article className="factCard"><span>08 / FARROUPILHA</span><h3>O movimento durou dez anos.</h3><p>A Revolução Farroupilha começou na Regência, mas só terminou em 1845. A participação de Lanceiros Negros e a questão da liberdade revelam contradições do movimento.</p></article>
    </div>
  </section>
  <section className="judgementSection">
    <div className="sectionHead"><div><span className="sectionKicker">ANÁLISE HISTÓRICA</span><h2>Acertos, limites e contradições</h2></div></div>
    <p className="judgementIntro">A Regência não foi simplesmente um sucesso ou um fracasso. Suas decisões responderam a problemas reais, mas também produziram disputas e deixaram grupos sociais excluídos.</p>
    <div className="judgementGrid">
      <article><span className="judgementTag judgementTag--positive">AVANÇOS</span><h3>Mais espaço para as províncias</h3><p>O Ato Adicional ampliou a autonomia provincial e criou assembleias legislativas locais, aproximando algumas decisões das províncias.</p></article>
      <article><span className="judgementTag judgementTag--warning">LIMITES</span><h3>Instabilidade e conflitos</h3><p>As disputas entre grupos políticos, a fragilidade do governo central e as tensões regionais dificultaram a construção de consensos.</p></article>
      <article><span className="judgementTag judgementTag--critical">CONTRADIÇÕES</span><h3>Liberdade desigual</h3><p>Enquanto se discutia a organização do Estado, a escravidão permanecia e a participação política era restrita. Muitas reivindicações populares foram reprimidas.</p></article>
    </div>
    <button className="textLink" onClick={onOpenTimeline}>Investigar os acontecimentos na cronologia <ArrowRight size={15}/></button>
  </section>

 </div>;
}
