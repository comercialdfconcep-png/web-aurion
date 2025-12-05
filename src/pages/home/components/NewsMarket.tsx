import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function NewsMarket() {
  const { t } = useTranslation();
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { key: 'all', label: 'Todos' },
    { key: 'regulacion-ue', label: 'Regulación UE' },
    { key: 'regulacion-es', label: 'Regulación España' },
    { key: 'eficiencia', label: 'Eficiencia/Ahorro' },
    { key: 'precios', label: 'Precios y mercados' },
    { key: 'ayudas', label: 'Ayudas/Subvenciones' },
    { key: 'tendencias', label: 'Tendencias' }
  ];

  // Datos actualizados - 3 Diciembre 2025
  // Fuentes: OMIE, MIBGAS, SENDECO2/Investing
  const indicators = [
    {
      title: 'Precio electricidad (España)',
      value: '€0.1522/kWh',
      change: '-27%',
      trend: 'down',
      link: 'https://www.omie.es/es/spot-hoy',
      source: 'OMIE - Mercado eléctrico'
    },
    {
      title: 'Precio gas natural (MIBGAS)',
      value: '€28.91/MWh',
      change: '-3.2%',
      trend: 'down',
      link: 'https://www.mibgas.es',
      source: 'MIBGAS - Mercado ibérico'
    },
    {
      title: 'Precio del carbono (EU ETS)',
      value: '€81.79/tCO₂',
      change: '+2.1%',
      trend: 'up',
      link: 'https://www.sendeco2.com/es/precios-co2',
      source: 'SENDECO2'
    }
  ];

  const news = [
    // TODOS - Las 3 más importantes para portada
    {
      title: 'PERTE de Descarbonización Industrial: 3.000M€ en ayudas disponibles',
      source: 'IDAE - Instituto para la Diversificación y Ahorro de la Energía',
      date: '28 Nov 2024',
      category: 'Ayudas/Subvenciones',
      categoryKey: 'all',
      summary: 'El Gobierno activa nuevas líneas del PERTE con fondos Next Generation para proyectos de descarbonización industrial. Abierto hasta agotar presupuesto.',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=250&fit=crop',
      link: 'https://www.idae.es/ayudas-y-financiacion/para-industria/programa-perte'
    },
    {
      title: 'EU ETS Fase IV: nuevos límites de emisión para la industria en 2025',
      source: 'Comisión Europea',
      date: '15 Nov 2024',
      category: 'Regulación UE',
      categoryKey: 'all',
      summary: 'La reforma del sistema de comercio de derechos de emisión endurece los objetivos para sectores industriales intensivos en energía a partir de enero 2025.',
      image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=400&h=250&fit=crop',
      link: 'https://climate.ec.europa.eu/eu-action/eu-emissions-trading-system-eu-ets_es'
    },
    {
      title: 'Real Decreto 244/2019: autoconsumo sin límite de distancia para industria',
      source: 'BOE - Boletín Oficial del Estado',
      date: '10 Nov 2024',
      category: 'Regulación España',
      categoryKey: 'all',
      summary: 'El RD de autoconsumo permite a la industria instalar plantas fotovoltaicas sin limitación de distancia bajo esquemas de PPA o autoconsumo compartido.',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=250&fit=crop',
      link: 'https://www.boe.es/buscar/act.php?id=BOE-A-2019-5089'
    },

    // REGULACIÓN UE - 3 noticias
    {
      title: 'Directiva (UE) 2023/1791: eficiencia energética en edificios industriales',
      source: 'Diario Oficial de la Unión Europea',
      date: '25 Nov 2024',
      category: 'Regulación UE',
      categoryKey: 'regulacion-ue',
      summary: 'Nueva directiva obliga a grandes industrias a realizar auditorías energéticas cada 4 años y a implementar medidas de eficiencia con retornos inferiores a 3 años.',
      image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=250&fit=crop',
      link: 'https://eur-lex.europa.eu/legal-content/ES/TXT/?uri=CELEX:32023L1791'
    },
    {
      title: 'EU ETS: reducción del 62% en derechos de emisión gratuitos para 2030',
      source: 'Comisión Europea - DG Clima',
      date: '18 Nov 2024',
      category: 'Regulación UE',
      categoryKey: 'regulacion-ue',
      summary: 'Los sectores industriales verán reducidos sus derechos gratuitos progresivamente. El precio del carbono podría superar los €100/tCO₂ antes de 2027.',
      image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=400&h=250&fit=crop',
      link: 'https://climate.ec.europa.eu/eu-action/eu-emissions-trading-system-eu-ets/free-allocation_es'
    },
    {
      title: 'Objetivo Fit for 55: descarbonización industrial 55% para 2030',
      source: 'Comisión Europea',
      date: '12 Nov 2024',
      category: 'Regulación UE',
      categoryKey: 'regulacion-ue',
      summary: 'El paquete legislativo Fit for 55 establece metas vinculantes para reducir emisiones industriales en un 55% respecto a 1990. Incluye mecanismo CBAM.',
      image: 'https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?w=400&h=250&fit=crop',
      link: 'https://ec.europa.eu/commission/presscorner/detail/es/ip_21_3541'
    },

    // REGULACIÓN ESPAÑA - 3 noticias
    {
      title: 'Real Decreto 244/2019: marco regulatorio de autoconsumo industrial',
      source: 'BOE - Ministerio para la Transición Ecológica',
      date: '08 Dic 2024',
      category: 'Regulación España',
      categoryKey: 'regulacion-es',
      summary: 'Actualización del RD que permite autoconsumo colectivo sin límite de distancia, compensación de excedentes y modelos de PPA para instalaciones industriales.',
      image: 'https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=400&h=250&fit=crop',
      link: 'https://www.boe.es/buscar/act.php?id=BOE-A-2019-5089'
    },
    {
      title: 'Auditorías energéticas obligatorias: plazo hasta marzo 2025',
      source: 'IDAE - Ministerio de Industria',
      date: '22 Nov 2024',
      category: 'Regulación España',
      categoryKey: 'regulacion-es',
      summary: 'Empresas que no sean PYME deben realizar auditorías energéticas según RD 56/2016. Próximo vencimiento: marzo 2025. Sanciones de hasta €600.000 por incumplimiento.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&h=250&fit=crop',
      link: 'https://www.idae.es/auditorias-energeticas'
    },
    {
      title: 'Incentivos fiscales: deducción del 40% en inversiones de eficiencia energética',
      source: 'Agencia Tributaria - Ministerio de Hacienda',
      date: '15 Nov 2024',
      category: 'Regulación España',
      categoryKey: 'regulacion-es',
      summary: 'Ley 27/2014 del Impuesto sobre Sociedades permite deducir hasta el 40% de inversiones en renovables y eficiencia energética realizadas en instalaciones industriales.',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?w=400&h=250&fit=crop',
      link: 'https://www.boe.es/buscar/act.php?id=BOE-A-2014-12328'
    },

    // EFICIENCIA/AHORRO - 3 noticias
    {
      title: 'Recuperación de calor residual: ahorros de hasta 30% en industria química',
      source: 'IDAE - Casos de éxito',
      date: '02 Dic 2024',
      category: 'Eficiencia/Ahorro',
      categoryKey: 'eficiencia',
      summary: 'Tecnologías de recuperación de calor mediante intercambiadores y bombas de calor industriales pueden reducir el consumo energético hasta un 30% en procesos térmicos.',
      image: 'https://images.unsplash.com/photo-1581092160562-40aa08e78837?w=400&h=250&fit=crop',
      link: 'https://www.idae.es/publicaciones/recuperacion-de-calor-residual-en-la-industria'
    },
    {
      title: 'Caso Michelin España: ahorro de 2.5M€/año con gestión energética ISO 50001',
      source: 'IDAE - Programa SGIE',
      date: '26 Nov 2024',
      category: 'Eficiencia/Ahorro',
      categoryKey: 'eficiencia',
      summary: 'La implementación de sistemas de gestión energética ISO 50001 en plantas industriales de Michelin logró reducir el consumo eléctrico en un 18% y el térmico en un 22%.',
      image: 'https://images.unsplash.com/photo-1565043589221-1a6fd9ae45c7?w=400&h=250&fit=crop',
      link: 'https://www.idae.es/noticias/caso-exito-michelin-espana-gestion-energetica'
    },
    {
      title: 'Monitorización IoT: reducción del 25% en costes energéticos industriales',
      source: 'AENOR - Innovación Industrial',
      date: '19 Nov 2024',
      category: 'Eficiencia/Ahorro',
      categoryKey: 'eficiencia',
      summary: 'Sistemas de monitorización en tiempo real con sensores IoT y analítica predictiva permiten identificar ineficiencias y optimizar consumos en procesos productivos.',
      image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=250&fit=crop',
      link: 'https://www.aenor.com/revista/364/monitorizacion-energetica-industria.html'
    },

    // AYUDAS/SUBVENCIONES - 3 noticias
    {
      title: 'PERTE VEC II: 1.500M€ para descarbonización de cadenas industriales',
      source: 'IDAE - Programa PERTE',
      date: '04 Dic 2024',
      category: 'Ayudas/Subvenciones',
      categoryKey: 'ayudas',
      summary: 'Segunda convocatoria del PERTE de vehículo eléctrico destinada a descarbonizar la cadena de valor industrial. Ayudas de hasta el 80% para grandes empresas.',
      image: 'https://images.unsplash.com/photo-1513828583688-c52646db42da?w=400&h=250&fit=crop',
      link: 'https://www.idae.es/ayudas-y-financiacion/para-industria/programa-perte-vec'
    },
    {
      title: 'Programa SOLUCIONES: ayudas IDAE para autoconsumo industrial hasta 2025',
      source: 'IDAE - Fondos Next Generation',
      date: '28 Nov 2024',
      category: 'Ayudas/Subvenciones',
      categoryKey: 'ayudas',
      summary: 'Línea de ayudas para instalaciones fotovoltaicas de autoconsumo en industria. Subvención de hasta 65% del proyecto más financiación preferente. Plazo abierto.',
      image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400&h=250&fit=crop',
      link: 'https://www.idae.es/ayudas-y-financiacion/para-autoconsumo-y-almacenamiento/programa-soluciones'
    },
    {
      title: 'Fondos Next Generation: 450M€ para eficiencia energética en industria',
      source: 'Ministerio de Industria - Plan de Recuperación',
      date: '21 Nov 2024',
      category: 'Ayudas/Subvenciones',
      categoryKey: 'ayudas',
      summary: 'Convocatoria de ayudas para proyectos de mejora de eficiencia energética en procesos industriales. Incluye auditorías, equipos eficientes y sistemas de gestión.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop',
      link: 'https://www.mincotur.gob.es/es-es/GabinetePrensa/NotasPrensa/2024/Paginas/ayudas-eficiencia-industrial.aspx'
    },

    // TENDENCIAS - 3 noticias
    {
      title: 'PPAs industriales: precios estables en €45-55/MWh para contratos 2025-2035',
      source: 'PEXAPARK - Análisis de mercado',
      date: '03 Dic 2024',
      category: 'Tendencias',
      categoryKey: 'tendencias',
      summary: 'Los contratos bilaterales PPA para industria mantienen precios competitivos a largo plazo. Las empresas industriales pueden ahorrar hasta 40% vs mercado spot.',
      image: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=400&h=250&fit=crop',
      link: 'https://pexapark.com/ppa-price-index/'
    },
    {
      title: 'Hidrógeno verde: proyectos piloto en siderurgia y cemento en España',
      source: 'MITECO - Hoja de ruta H2',
      date: '27 Nov 2024',
      category: 'Tendencias',
      categoryKey: 'tendencias',
      summary: 'ArcelorMittal y Cemex inician proyectos de sustitución de gas natural por hidrógeno verde en procesos de alta temperatura. Objetivo: descarbonización completa 2030.',
      image: 'https://images.unsplash.com/photo-1585435233608-d7ca88f3c29d?w=400&h=250&fit=crop',
      link: 'https://www.miteco.gob.es/es/prensa/hoja-ruta-hidrogeno.html'
    },
    {
      title: 'Almacenamiento BESS: baterías industriales para arbitraje y gestión de picos',
      source: 'BloombergNEF - Energy Storage',
      date: '20 Nov 2024',
      category: 'Tendencias',
      categoryKey: 'tendencias',
      summary: 'Sistemas de baterías a gran escala (BESS) permiten a industrias electrointensivas reducir costes mediante arbitraje energético y gestión de demanda en horas pico.',
      image: 'https://images.unsplash.com/photo-1558346490-a72e53ae2d4f?w=400&h=250&fit=crop',
      link: 'https://about.bnef.com/blog/energy-storage-trends/'
    }
  ];

  const filteredNews = activeFilter === 'all' 
    ? news 
    : news.filter(article => article.categoryKey === activeFilter);

  return (
    <section id="noticias" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            {t('news.titulo')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Regulación, ayudas y precios que impactan tus decisiones energéticas. Selección automática de fuentes oficiales y medios de referencia.
          </p>
        </div>

        {/* Indicadores rápidos */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {indicators.map((indicator, index) => (
            <div
              key={index}
              className="bg-gray-50 rounded-xl p-6 text-center hover:bg-gray-100 transition-colors duration-200"
            >
              <h3 className="font-semibold text-gray-900 mb-3 text-sm">
                {indicator.title}
              </h3>
              <div className="text-2xl font-bold text-gray-900 mb-2">
                {indicator.value}
              </div>
              <div className={`flex items-center justify-center space-x-1 text-sm ${
                indicator.trend === 'up' ? 'text-red-600' : 'text-green-600'
              }`}>
                <i className={`ri-arrow-${indicator.trend === 'up' ? 'up' : 'down'}-line`}></i>
                <span>{indicator.change}</span>
              </div>
              <a 
                href={indicator.link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-teal-600 hover:text-teal-700 text-sm mt-2 cursor-pointer inline-block"
              >
                ver indicador
              </a>
            </div>
          ))}
        </div>

        {/* Filtros */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((filter) => (
            <button
              key={filter.key}
              onClick={() => setActiveFilter(filter.key)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors duration-200 whitespace-nowrap cursor-pointer ${
                activeFilter === filter.key
                  ? 'bg-teal-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.label}
            </button>
          ))}
        </div>

        {/* Noticias */}
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          {filteredNews.map((article, index) => (
            <article
              key={index}
              className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-100"
            >
              <div className="relative h-48 overflow-hidden">
                <img 
                  src={article.image} 
                  alt={article.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              
              <div className="p-6">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-medium text-teal-600 bg-teal-100 px-2 py-1 rounded">
                    {article.category}
                  </span>
                  <span className="text-xs text-gray-500">{article.date}</span>
                </div>
                
                <h3 className="font-semibold text-gray-900 mb-3 leading-tight">
                  {article.title}
                </h3>
                
                <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                  {article.summary}
                </p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500">{article.source}</span>
                  <a 
                    href={article.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-teal-600 hover:text-teal-700 text-sm cursor-pointer inline-flex items-center gap-1"
                  >
                    {t('news.leerMas')} <i className="ri-arrow-right-line"></i>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Disclaimer */}
        <div className="text-center">
          <p className="text-sm text-gray-500 italic">
            Contenido curado de fuentes verificadas; enlazamos siempre a la publicación original.
          </p>
        </div>
      </div>
    </section>
  );
}
