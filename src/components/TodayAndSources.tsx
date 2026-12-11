'use client';

import { useState } from 'react';
import { ExternalLink, Satellite, BookOpen, MapPin, Info } from 'lucide-react';

const places = [
  { id:'belem', city:'Belém', state:'Pará', event:'Cabanagem (1835–1840)', coordinates:'Belém, Pará, Brasil', note:'Observe a relação da cidade com a Baía do Guajará, os rios, as ilhas e a expansão da mancha urbana. A paisagem atual não deve ser confundida com a cidade do século XIX.', focus:'Urbanização, rios, áreas alagáveis e transformação da paisagem amazônica.', earth:'https://earth.google.com/web/search/Bel%C3%A9m,+PA,+Brasil' },
  { id:'salvador', city:'Salvador', state:'Bahia', event:'Revolta dos Malês (1835) e Sabinada (1837–1838)', coordinates:'Salvador, Bahia, Brasil', note:'Compare a área histórica da cidade alta e baixa, a Baía de Todos-os-Santos e a expansão urbana. O Centro Histórico é patrimônio protegido; a conservação convive com pressões urbanas e desafios de manutenção.', focus:'Patrimônio histórico, ocupação costeira, encostas e expansão urbana.', earth:'https://earth.google.com/web/search/Salvador,+BA,+Brasil' },
  { id:'caxias', city:'Caxias e região', state:'Maranhão', event:'Balaiada (1838–1841)', coordinates:'Caxias, Maranhão, Brasil', note:'A região de Caxias foi um dos espaços centrais da Balaiada. A imagem atual permite observar a cidade e a paisagem rural do entorno, mas não revela sozinha os caminhos ou limites do conflito.', focus:'Crescimento urbano, paisagem rural e mudanças no uso da terra.', earth:'https://earth.google.com/web/search/Caxias,+Maranh%C3%A3o,+Brasil' },
  { id:'porto-alegre', city:'Porto Alegre', state:'Rio Grande do Sul', event:'Revolução Farroupilha (iniciada em 1835)', coordinates:'Porto Alegre, Rio Grande do Sul, Brasil', note:'A cidade foi cenário importante no início da Revolução Farroupilha. Observe o Guaíba, a orla e a extensa urbanização; imagens recentes também ajudam a discutir vulnerabilidade a cheias, sem atribuir um evento isolado apenas à imagem.', focus:'Relação cidade–Guaíba, ocupação de várzeas, drenagem e risco de inundação.', earth:'https://earth.google.com/web/search/Porto+Alegre,+RS,+Brasil' },
  { id:'laguna', city:'Laguna', state:'Santa Catarina', event:'República Juliana (1839), ligada à Revolução Farroupilha', coordinates:'Laguna, Santa Catarina, Brasil', note:'Laguna foi proclamada República Juliana em 1839. O centro histórico, a lagoa e o litoral permitem discutir patrimônio, paisagem costeira e mudanças na ocupação do território.', focus:'Patrimônio cultural, lagoas, litoral e transformação da ocupação urbana.', earth:'https://earth.google.com/web/search/Laguna,+SC,+Brasil' }
];

const references = [
  { label:'Senado Federal — Abdicação de Dom Pedro I e início da Regência', detail:'Contexto político e formação do governo provisório em 1831.', url:'https://senado.leg.br/senado/hotsites/HistSF/Abdicacao-de-DPedro-I.html', kind:'Fonte institucional' },
  { label:'Senado Federal — O fim do Primeiro Reinado e o período regencial', detail:'Episódio histórico sobre a abdicação, o Ato Adicional e a Regência Una.', url:'https://senado.leg.br/radio/1/senado-200-anos-a-historia-passa-por-aqui/2024/03/25/episodio-5-o-fim-do-primeiro-reinado-e-o-periodo-regencial', kind:'Pesquisa histórica' },
  { label:'Senado Federal — Lei de 12 de agosto de 1834 (Ato Adicional)', detail:'Texto legal original que reformou a Constituição do Império.', url:'https://legis.senado.leg.br/norma/540832/publicacao/15633035', kind:'Documento primário' },
  { label:'Senado Federal — Lei Feijó e o tráfico de africanos escravizados', detail:'Contexto da lei de 7 de novembro de 1831 e seus limites de aplicação.', url:'https://www12.senado.leg.br/noticias/especiais/arquivo-s/marinha-britanica-forcou-brasil-a-acabar-com-trafico-negreiro', kind:'História legislativa' },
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
  return <section className="todayResearch">
    <div className="sectionHead"><div><span className="sectionKicker">ONTEM E HOJE · LEITURA DO TERRITÓRIO</span><h2>Os lugares da Regência vistos do presente</h2><p className="sectionDescription">Explore cidades ligadas aos acontecimentos e observe como o território se apresenta atualmente.</p></div><span className="researchStamp"><Satellite size={14}/> SATÉLITE</span></div>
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
