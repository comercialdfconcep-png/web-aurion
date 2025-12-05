import { useTranslation } from 'react-i18next';

export default function Sectors() {
  const { t } = useTranslation();

  const sectors = [
    {
      titleKey: 'sectors.manufacturera.titulo',
      descriptionKey: 'sectors.manufacturera.descripcion',
      icon: 'ri-tools-line',
      image: 'https://readdy.ai/api/search-image?query=Modern%20manufacturing%20industrial%20facility%20with%20automated%20production%20lines%2C%20welding%20stations%2C%20thermal%20treatment%20equipment%20and%20renewable%20energy%20systems%2C%20professional%20industrial%20photography%20with%20clean%20simple%20background&width=400&height=300&seq=sector-manufacturing&orientation=landscape'
    },
    {
      titleKey: 'sectors.agroalimentario.titulo',
      descriptionKey: 'sectors.agroalimentario.descripcion',
      icon: 'ri-plant-line',
      image: 'https://readdy.ai/api/search-image?query=Modern%20food%20processing%20industrial%20facility%20with%20large%20scale%20food%20production%20equipment%2C%20stainless%20steel%20processing%20lines%2C%20refrigeration%20systems%20and%20renewable%20energy%20integration%2C%20professional%20industrial%20photography%20with%20clean%20simple%20background&width=400&height=300&seq=sector-agrofood&orientation=landscape'
    },
    {
      titleKey: 'sectors.logistico.titulo',
      descriptionKey: 'sectors.logistico.descripcion',
      icon: 'ri-truck-line',
      image: 'https://readdy.ai/api/search-image?query=Large%20logistics%20warehouse%20with%20extensive%20solar%20panel%20array%20on%20roof%2C%20modern%20distribution%20center%20with%20renewable%20energy%2C%20industrial%20building%20with%20photovoltaic%20system%2C%20professional%20aerial%20perspective%20photography&width=400&height=300&seq=sector-logistics&orientation=landscape'
    },
    {
      titleKey: 'sectors.retail.titulo',
      descriptionKey: 'sectors.retail.descripcion',
      icon: 'ri-store-2-line',
      image: 'https://readdy.ai/api/search-image?query=Modern%20shopping%20center%20with%20solar%20panels%20on%20rooftop%2C%20retail%20commercial%20building%20with%20photovoltaic%20installation%2C%20contemporary%20architecture%20with%20sustainable%20energy%2C%20professional%20commercial%20photography&width=400&height=300&seq=sector-retail&orientation=landscape'
    },
    {
      titleKey: 'sectors.hotelero.titulo',
      descriptionKey: 'sectors.hotelero.descripcion',
      icon: 'ri-hotel-line',
      image: 'https://readdy.ai/api/search-image?query=Luxury%20hotel%20building%20with%20integrated%20solar%20panels%2C%20modern%20hospitality%20architecture%20with%20renewable%20energy%20system%2C%20elegant%20resort%20with%20photovoltaic%20installation%2C%20professional%20architectural%20photography&width=400&height=300&seq=sector-hotel&orientation=landscape'
    },
    {
      titleKey: 'sectors.oficinas.titulo',
      descriptionKey: 'sectors.oficinas.descripcion',
      icon: 'ri-building-2-line',
      image: 'https://readdy.ai/api/search-image?query=Modern%20office%20building%20with%20solar%20panels%20and%20energy%20efficient%20design%2C%20contemporary%20corporate%20headquarters%20with%20green%20technology%2C%20sustainable%20business%20architecture%2C%20professional%20commercial%20photography&width=400&height=300&seq=sector-offices&orientation=landscape'
    }
  ];

  return (
    <section id="sectores" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            {t('sectors.titulo')}
          </h2>
          <p className="text-xl text-gray-600">
            {t('sectors.subtitulo')}
          </p>
        </div>

        {/* Sectores */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sectors.map((sector, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="h-48 bg-cover bg-center" style={{ backgroundImage: `url(${sector.image})` }}></div>
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mr-4">
                    <i className={`${sector.icon} text-xl text-teal-600`}></i>
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">
                    {t(sector.titleKey)}
                  </h3>
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {t(sector.descriptionKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
