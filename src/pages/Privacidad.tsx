import { useTranslation } from 'react-i18next';
import Footer from './home/components/Footer';

export default function Privacidad() {
  const { t } = useTranslation();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16 max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-8">
          {t('legal.privacidad.titulo')}
        </h1>
        <div className="bg-white rounded-lg shadow-sm p-8">
          <p className="text-lg text-gray-700 leading-relaxed">
            {t('legal.privacidad.contenido')}
          </p>
        </div>
      </div>
      <Footer />
    </div>
  );
}
