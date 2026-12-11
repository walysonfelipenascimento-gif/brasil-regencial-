'use client';

import { useState } from 'react';
import { ExternalLink, Satellite, BookOpen, MapPin, Info } from 'lucide-react';

const places = [
  { id:'belem', city:'Belém', state:'Pará', event:'Cabanagem (1835–1840)', coordinates:'Belém, Pará, Brasil', note:'Observe a relação da cidade com a Baía do Guajará, os rios, as ilhas e a expansão da mancha urbana. A paisagem atual não deve ser confundida com a cidade do século XIX.', focus:'Urbanização, rios, áreas alagáveis e transformação da paisagem amazônica.', earth:'https://earth.google.com/web/search/Bel%C3%A9m,+PA,+Brasil' },
  { id:'salvador', city:'Salvador', state:'Bahia', event:'Revolta dos Malês (1835) e Sabinada (1837–1838)', coordinates:'Salvador, Bahia, Brasil', note:'Compare a área histórica da cidade alta e baixa, a Baía de Todos-os-Santos e a expansão urbana. O Centro Histórico é patrimônio protegido; a conservação convive com pressões urbanas e desafios de manutenção.', focus:'Patrimônio histórico, ocupação costeira, encostas e expansão urbana.', earth:'https://earth.google.com/web/search/Salvador,+BA,+Brasil' },
  { id:'caxias', city:'Caxias e região', state:'Maranhão', event:'Balaiada (1838–1841)', coordinates:'Caxias, Maranhão, Brasil', note:'A região de Caxias foi um dos espaços centrais da Balaiada. A imagem atual permite observar a cidade e a paisagem rural do entorno, mas não revela sozinha os caminhos ou limites do conflito.', focus:'Crescimento urbano, paisagem rural e mudanças no uso da terra.', earth:'https://earth.google.com/web/search/Caxias,+Maranh%C3%A3o,+Brasil' },
  { id:'porto-alegre', city:'Porto Alegre', state:'Rio Grande do Sul', event:'Revolução Farroupilha (iniciada em 1835)', coordinates:'Porto Alegre, Rio Grande do Sul, Brasil', note:'A cidade foi cenário importante no início da Revolução Farroupilha. Observe o Guaíba, a orla e a extensa urbanização; imagens recentes também ajudam a discutir vulnerabilidade a cheias, sem atribuir um evento isolado apenas à imagem.', focus:'Relação cidade–Guaíba, ocupação de várzeas, drenagem e risco de inundação.', earth:'https://earth.google.com/web/search/Porto+Alegre,+RS,+Brasil' },
  { id:'piratini', city:'Piratini', state:'Rio Grande do Sul', event:'Capital da República Rio-Grandense (1836)', coordinates:'Piratini, Rio Grande do Sul, Brasil', note:'Piratini foi sede da República Rio-Grandense proclamada em 1836. Observe a escala urbana atual e o conjunto histórico, lembrando que a paisagem contemporânea não é uma reconstituição da cidade farroupilha.', focus:'Patrimônio histórico, pequena cidade interiorana e memória da Revolução Farroupilha.', earth:'https://earth.google.com/web/search/Piratini,+RS,+Brasil' },
  { id:'laguna', city:'Laguna', state:'Santa Catarina', event:'República Juliana (1839), ligada à Revolução Farroupilha', coordinates:'Laguna, Santa Catarina, Brasil', note:'Laguna foi proclamada República Juliana em 1839. O centro histórico, a lagoa e o litoral permitem discutir patrimônio, paisagem costeira e mudanças na ocupação do território.', focus:'Patrimônio cultural, lagoas, litoral e transformação da ocupação urbana.', earth:'https://earth.google.com/web/search/Laguna,+SC,+Brasil' }
];

const revoltProfiles = [
  { name:'Cabanagem', years:'1835–1840', place:'Grão-Pará', people:'Grupos populares diversos, incluindo indígenas, mestiços, negros livres e escravizados; lideranças como Félix Malcher, Francisco Vinagre e Eduardo Angelim.', causes:'Desigualdade, pobreza, disputas pelo poder provincial e insatisfação com a ordem política após a Independência.', outcome:'Os cabanos chegaram ao poder em Belém; a repressão imperial foi violenta e a província sofreu enorme perda populacional.' },
  { name:'Revolta dos Malês', years:'1835', place:'Salvador, Bahia', people:'Africanos muçulmanos, em sua maioria nagôs/iorubás, escravizados e libertos; não representavam todos os africanos da cidade.', causes:'Resistência à escravidão, à violência e às restrições impostas à vida religiosa e social.', outcome:'O levante foi reprimido; seguiram-se punições, deportações e maior vigilância sobre a população africana.' },
  { name:'Revolução Farroupilha', years:'1835–1845', place:'São Pedro do Rio Grande do Sul', people:'Estancieiros, militares e outros setores; Bento Gonçalves foi uma liderança central. A participação e os interesses não eram iguais para todos.', causes:'Disputas fiscais e políticas, insatisfação de setores ligados à produção do charque e tensões com o governo imperial.', outcome:'Proclamou-se a República Rio-Grandense em 1836. O movimento foi liderado sobretudo por elites provinciais; pessoas escravizadas também combateram sob promessas de liberdade. O episódio dos Lanceiros Negros em Porongos revela contradições profundas. O conflito terminou em 1845, por acordo.' },
  { name:'Sabinada', years:'1837–1838', place:'Salvador, Bahia', people:'Setores militares, profissionais liberais e grupos urbanos; Francisco Sabino foi uma das principais lideranças.', causes:'Oposição ao governo regencial e defesa de uma república baiana provisória até a maioridade de Pedro II.', outcome:'A experiência republicana foi derrotada por forças imperiais em 1838; a repressão atingiu também a população da cidade.' },
  { name:'Balaiada', years:'1838–1841', place:'Maranhão e áreas do Piauí', people:'Vaqueiros, artesãos, pessoas pobres, escravizados e quilombolas; entre as lideranças estavam Raimundo Gomes, Manuel Francisco dos Anjos Ferreira e Cosme Bento.', causes:'Conflitos entre facções locais, pobreza, recrutamento forçado e tensões sociais e raciais.', outcome:'Foi reprimida em 1841 por forças comandadas por Luís Alves de Lima e Silva; o movimento revela a diversidade das reivindicações populares.' }
];

const references = [
  { label:'MapBiomas — Relatório Anual do Desmatamento 2025', detail:'Dados publicados em maio de 2026: 984.794 hectares desmatados em 2025; redução de 20,6% frente a 2024. É um dado nacional contemporâneo, não uma consequência direta atribuível à Regência.', url:'https://brasil.mapbiomas.org/desmatamento-no-brasil-fica-abaixo-de-1-milhao-de-hectares-em-2025/', kind:'Impacto ambiental atual' },

  { label:'Senado Federal — Abdicação de Dom Pedro I e início da Regência', detail:'Contexto político e formação do governo provisório em 1831.', url:'https://senado.leg.br/senado/hotsites/HistSF/Abdicacao-de-DPedro-I.html', kind:'Fonte institucional' },
  { label:'Senado Federal — O fim do Primeiro Reinado e o período regencial', detail:'Episódio histórico sobre a abdicação, o Ato Adicional e a Regência Una.', url:'https://senado.leg.br/radio/1/senado-200-anos-a-historia-passa-por-aqui/2024/03/25/episodio-5-o-fim-do-primeiro-reinado-e-o-periodo-regencial', kind:'Pesquisa histórica' },
  { label:'Senado Federal — Lei de 12 de agosto de 1834 (Ato Adicional)', detail:'Texto legal original que reformou a Constituição do Império.', url:'https://legis.senado.leg.br/norma/540832/publicacao/15633035', kind:'Documento primário' },
  { label:'Presidência da República — Lei nº 105, de 12 de maio de 1840', detail:'Registro oficial da lei que interpretou artigos da reforma constitucional de 1834.', url:'https://legislacao.presidencia.gov.br/ficha/?/legisla/legislacao.nsf/Viw_Identificacao/lim%20105-1840&OpenDocument', kind:'Documento primário' },
  { label:'Senado Federal — Lei Feijó e o tráfico de africanos escravizados', detail:'Contexto da lei de 7 de novembro de 1831 e seus limites de aplicação.', url:'https://www12.senado.leg.br/noticias/especiais/arquivo-s/marinha-britanica-forcou-brasil-a-acabar-com-trafico-negreiro', kind:'História legislativa' },
  { label:'Arquivo Nacional — Cabanagem: a revolução das classes ínfimas', detail:'Texto de divulgação histórica sobre a participação popular na Cabanagem.', url:'https://www.gov.br/arquivonacional/pt-br/sites_eventos/sites-tematicos-1/brasil-oitocentista/temas-oitocentistas/cabanagem-a-revolucao-das-201cclasses-infimas201d', kind:'Arquivo público' },
  { label:'Universidade Federal Fluminense — Revolta dos Malês', detail:'Base de pesquisa histórica sobre o levante de 1835 em Salvador.', url:'https://www.historia.uff.br/impressoesrebeldes/revolta/revolta-dos-males/', kind:'Pesquisa universitária' },
  { label:'Universidade de São Paulo — Identidades políticas e raciais na Sabinada', detail:'Pesquisa acadêmica sobre a revolta baiana de 1837–1838.', url:'https://teses.usp.br/teses/disponiveis/8/8138/tde-01122009-092549/publico/JULIANA_SERZEDELLO_CRESPIM_LOPES.pdf', kind:'Tese acadêmica' },
  { label:'Universidade de São Paulo — Revolução Farroupilha', detail:'Contextualização acadêmica do início do conflito em 1835.', url:'https://www.fflch.usp.br/38089', kind:'Pesquisa universitária' },
  { label:'Histórias e memórias da Balaiada — pesquisa acadêmica', detail:'Estudo sobre a Balaiada e a resistência camponesa no Maranhão.', url:'https://repository.essex.ac.uk/34310/1/517%20-%20Historias%20e%20memorias%20da%20Balaiada.pdf', kind:'Pesquisa acadêmica' },
  { label:'Fundação Biblioteca Nacional — História do Brazil de 1831 a 1840', detail:'Obra de época catalogada em acervo público; deve ser lida criticamente como fonte do século XIX.', url:'https://cpbn.bn.gov.br/planor/handle/20.500.12156.6/54870?show=full', kind:'Fonte histórica' },
  { label:'Instituto Moreira Salles — cartas de Martius e Eschwege', detail:'Cartografia histórica de 1831 para comparar a representação do território.', url:'https://acervos.ims.com.br/', kind:'Acervo cartográfico' },
  { label:'Stanford University Libraries — cartas provinciais de Schlieben', detail:'Mapas impressos de 1826; úteis como referência anterior à Regência, com limitações de escala e georreferenciamento.', url:'https://purl.stanford.edu/jp189rv3526', kind:'Acervo cartográfico' },
  { label:'IBGE — Áreas Urbanizadas do Brasil', detail:'Base para contextualizar a expansão das áreas urbanas em períodos recentes.', url:'https://www.ibge.gov.br/geociencias/organizacao-do-territorio/tipologias-do-territorio/15789-areas-urbanizadas.html', kind:'Dados territoriais' },
  { label:'MapBiomas — mapas e estatísticas de cobertura e uso da terra', detail:'Séries de satélite para investigar mudanças na cobertura do solo; observar ano, escala e metodologia de cada coleção.', url:'https://brasil.mapbiomas.org/downloads/', kind:'Dados de satélite' },
  { label:'MapBiomas — áreas urbanas em regiões de risco (1985–2024)', detail:'Estudo recente sobre crescimento de áreas urbanas em zonas suscetíveis a riscos.', url:'https://mapbiomas.org/en/blog/2026/03/04/brasil-areas-urbanas-em-regioes-de-risco-crescem-mais-rapido-que-urbanizacao-total-entre-1985-e-2024-3', kind:'Impactos atuais' },
  { label:'IPHAN — Centro Histórico de Salvador', detail:'Informações sobre tombamento e reconhecimento patrimonial do conjunto histórico.', url:'https://www.gov.br/iphan/pt-br/superintendencias/bahia/patrimonio-mundial', kind:'Patrimônio cultural' },
  { label:'IPHAN — Centro Histórico de Laguna', detail:'Contexto de preservação do conjunto histórico e paisagístico de Laguna.', url:'http://portal.iphan.gov.br/pagina/detalhes/268', kind:'Patrimônio cultural' }
];

export default function TodayAndSources() {
  const [selected,setSelected] = useState(places[0]);
  const [showSatellite,setShowSatellite] = useState(false);
  const satelliteUrl = 'https://maps.google.com/maps?q=' + encodeURIComponent(selected.coordinates) + '&t=k&z=12&output=embed';
  return <section className="todayResearch" id="territorio-hoje">
    <div className="sectionHead"><div><span className="sectionKicker">ONTEM E HOJE · LEITURA DO TERRITÓRIO</span><h2>Os lugares da Regência vistos do presente</h2><p className="sectionDescription">Explore cidades ligadas aos acontecimentos e observe como o território se apresenta atualmente.</p></div><span className="researchStamp"><Satellite size={14}/> SATÉLITE</span></div>
    <div className="presentMetrics">
      <div className="metricIntro"><span className="sectionKicker">BRASIL CONTEMPORÂNEO · DADOS PUBLICADOS EM 2026</span><h3>O território continua mudando</h3><p>Indicadores recentes ajudam a discutir desafios atuais. Eles não devem ser confundidos com efeitos diretos dos acontecimentos de 1831–1840.</p></div>
      <article><strong>984.794 ha</strong><span>de vegetação nativa desmatados no Brasil em 2025, segundo o RAD2025 do MapBiomas.</span></article>
      <article><strong>−20,6%</strong><span>de área desmatada em 2025 em comparação com 2024, embora a perda continue expressiva.</span></article>
      <article><strong>+145%</strong><span>de aumento, entre 1985 e 2024, da urbanização em áreas próximas à drenagem natural, indicador de possível vulnerabilidade a enchentes.</span></article>
      <article><strong>2,5 vezes</strong><span>de crescimento das áreas urbanizadas brasileiras entre 1985 e 2024, de acordo com o MapBiomas.</span></article>
      <small className="metricSource">Fontes: MapBiomas RAD2025 (publicado em 27/05/2026) e mapeamento de áreas urbanizadas (1985–2024). Consulte os relatórios na biblioteca abaixo.</small>
    </div>
    <div className="societyContext">
      <div><span className="sectionKicker">ALÉM DA POLÍTICA</span><h3>Sociedade, economia e vida cotidiana</h3><p>O Brasil regencial era uma sociedade escravista e profundamente desigual. A economia variava entre regiões: açúcar e algodão no Nordeste, charque e pecuária no Sul, mineração em áreas de Minas Gerais e expansão cafeeira no Sudeste. Essas atividades envolviam relações de trabalho muito diferentes, mas a escravidão continuava estruturando grande parte da economia.</p></div>
      <div className="societyFacts"><article><b>Lei de 7 de novembro de 1831</b><p>Proibiu a entrada de africanos escravizados pelo tráfico transatlântico, mas foi amplamente descumprida. O tráfico ilegal continuou por muitos anos.</p></article><article><b>Quem tinha direitos políticos?</b><p>A participação eleitoral era restrita por critérios constitucionais, censitários e de gênero. Pessoas escravizadas não tinham cidadania política; mulheres também não votavam.</p></article></div>
    </div>
    <div className="revoltResearch">
      <div className="sectionHead"><div><span className="sectionKicker">CONFLITOS E PROJETOS EM DISPUTA</span><h2>As revoltas não foram todas iguais</h2><p className="sectionDescription">Compare participantes, reivindicações e desfechos — sem reduzir cada movimento a uma única causa.</p></div></div>
      <div className="revoltGrid">{revoltProfiles.map((revolt,index)=><article className="revoltCard" key={revolt.name}><span>{String(index+1).padStart(2,'0')} · {revolt.years}</span><h3>{revolt.name}</h3><small>{revolt.place}</small><p><b>Quem participou:</b> {revolt.people}</p><p><b>Contexto e causas:</b> {revolt.causes}</p><p><b>Desfecho:</b> {revolt.outcome}</p></article>)}</div>
    </div>
    <div className="governanceStrip">
      <span className="sectionKicker">QUEM EXERCEU A REGÊNCIA?</span>
      <div className="governanceGrid">
        <article><b>Regência Trina Provisória</b><small>abril–junho de 1831</small><p>Francisco de Lima e Silva, Nicolau Pereira de Campos Vergueiro e José Joaquim Carneiro de Campos.</p></article>
        <article><b>Regência Trina Permanente</b><small>1831–1835</small><p>Francisco de Lima e Silva, José da Costa Carvalho e João Bráulio Muniz.</p></article>
        <article><b>Regência Una — Feijó</b><small>1835–1837</small><p>Diogo Antônio Feijó, eleito em 1835; renunciou em setembro de 1837.</p></article>
        <article><b>Regência Una — Araújo Lima</b><small>1837–1840</small><p>Pedro de Araújo Lima assumiu interinamente e foi eleito regente uno em 1838.</p></article>
      </div>
      <p className="methodNote">Observação: as datas resumem as fases políticas. A Regência Trina Provisória foi escolhida logo após a abdicação; a Permanente sucedeu-a em julho de 1831. O Ato Adicional de 1834 estabeleceu a Regência Una eletiva.</p>
    </div>
    <div className="todayLayout">
      <div className="placePicker" role="tablist" aria-label="Selecionar cidade histórica">
        {places.map(place=><button key={place.id} role="tab" aria-selected={selected.id===place.id} className={selected.id===place.id?'placeTab placeTab--active':'placeTab'} onClick={()=>{setSelected(place);setShowSatellite(false);}}><MapPin size={15}/><span><b>{place.city}</b><small>{place.state}</small></span></button>)}
      </div>
      <article className="placeDetail">
        <div className="placeDetailHead"><span className="sectionKicker">LOCALIDADE HISTÓRICA</span><span className="placeEvent">{selected.event}</span></div>
        <h3>{selected.city} <small>· {selected.state}</small></h3>
        <p>{selected.note}</p>
        <div className="observationBox"><Info size={16}/><span><b>O que observar:</b> {selected.focus}</span></div>
        <div className="satelliteActions"><button className="primaryButton" onClick={()=>setShowSatellite(value=>!value)}><Satellite size={15}/>{showSatellite?'Ocultar imagem':'Ver imagem de satélite'} </button><a href={selected.earth} target="_blank" rel="noreferrer">Abrir no Google Earth <ExternalLink size={13}/></a></div>
        {showSatellite&&<div className="satelliteFrame"><iframe key={selected.id} title={'Imagem de satélite de '+selected.city} src={satelliteUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen/><small>Imagem fornecida pelo Google Maps. A data de captura varia conforme o local; não é transmissão ao vivo nem fotografia do século XIX.</small></div>}
      </article>
    </div>
    <div className="impactNote"><b>Como analisar os impactos atuais:</b> compare a ocupação urbana, rios, áreas verdes, litoral, infraestrutura e zonas sujeitas a inundação. Use as séries do IBGE e MapBiomas para confirmar mudanças no tempo. Uma imagem isolada não prova causa, data de transformação ou responsabilidade histórica.</div>
    <div className="researchSources"><div className="sectionHead"><div><span className="sectionKicker">BIBLIOTECA DE CONSULTA</span><h2>Fontes de pesquisa e documentos</h2><p className="sectionDescription">Fontes primárias, instituições de memória, legislação e dados territoriais contemporâneos.</p></div><BookOpen size={23}/></div>
      <div className="referenceGrid">{references.map((item,index)=><a className="referenceCard" href={item.url} target="_blank" rel="noreferrer" key={item.url}><span>{item.kind} · {String(index+1).padStart(2,'0')}</span><b>{item.label}</b><small>{item.detail}</small><i>Consultar fonte <ExternalLink size={12}/></i></a>)}</div>
    </div>
    <p className="methodNote">Nota metodológica: mapas históricos e imagens atuais têm datas, escalas e finalidades diferentes. O atlas marca pontos aproximados de acontecimentos, não fronteiras provinciais validadas. As imagens de satélite servem para observar o território contemporâneo; não reconstituem a paisagem de 1831–1840.</p>
  </section>;
}
