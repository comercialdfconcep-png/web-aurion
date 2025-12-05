import { useTranslation } from 'react-i18next';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section 
      id="hero" 
      className="relative min-h-screen flex items-center bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.4), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=Large%20industrial%20manufacturing%20facility%20with%20extensive%20solar%20panel%20installation%20on%20rooftops%2C%20clear%20blue%20sky%2C%20realistic%20industrial%20architecture%2C%20modern%20factory%20complex%20with%20renewable%20energy%20infrastructure%2C%20professional%20industrial%20photography%2C%20wide%20aerial%20perspective%20showing%20scale%20and%20solar%20integration%2C%20clean%20industrial%20environment&width=1920&height=1080&seq=hero-industrial-solar&orientation=landscape')`
      }}
    >
      <div className="container mx-auto px-4">
        <div className="w-full max-w-4xl">
          <div className="text-white">
            <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              {t('hero.titulo')}
            </h1>
            <p className="text-xl lg:text-2xl mb-8 text-gray-200 leading-relaxed">
              {t('hero.subtitulo')}
              <br />
              <br />
              <strong>{t('hero.destacado1')}</strong>
              <br />
              <strong>{t('hero.destacado2')}</strong>
            </p>
            
            {/* Benefits */}
            <div className="mb-10 space-y-4">
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                <span className="text-lg">{t('hero.beneficio1')}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                <span className="text-lg">{t('hero.beneficio2')}</span>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-2 h-2 bg-teal-400 rounded-full"></div>
                <span className="text-lg">{t('hero.beneficio3')}</span>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#oferta"
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-lg font-semibold text-lg transition-colors duration-200 text-center whitespace-nowrap cursor-pointer"
              >
                {t('hero.ctaEstudio')}
              </a>
              <a
                href="#sectores"
                className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 rounded-lg font-semibold text-lg transition-all duration-200 text-center whitespace-nowrap cursor-pointer"
              >
                {t('hero.ctaCasos')}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
