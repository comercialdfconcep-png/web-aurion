import { useState } from 'react';
import { useTranslation } from 'react-i18next';

export default function Gallery() {
  const { t } = useTranslation();
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const images = [
    {
      url: 'https://readdy.ai/api/search-image?query=Modern%20industrial%20solar%20panel%20installation%20on%20large%20commercial%20warehouse%20rooftop%20with%20blue%20sky%2C%20professional%20photography&width=800&height=600&seq=gallery1&orientation=landscape',
      title: 'Instalación Fotovoltaica Industrial',
      description: 'Proyecto de autoconsumo en nave industrial de 500kW'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Electric%20vehicle%20charging%20station%20in%20modern%20corporate%20parking%20lot%2C%20professional%20photography&width=800&height=600&seq=gallery2&orientation=landscape',
      title: 'Movilidad Eléctrica',
      description: 'Puntos de recarga para flota empresarial'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Large%20scale%20battery%20energy%20storage%20system%20in%20industrial%20facility%2C%20professional%20photography&width=800&height=600&seq=gallery3&orientation=landscape',
      title: 'Almacenamiento Energético',
      description: 'Sistema de baterías de 200kWh'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Solar%20panels%20on%20agricultural%20greenhouse%20roof%2C%20professional%20photography&width=800&height=600&seq=gallery4&orientation=landscape',
      title: 'Sector Agroalimentario',
      description: 'Autoconsumo fotovoltaico en instalaciones agrícolas'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Modern%20shopping%20center%20with%20solar%20panels%20on%20rooftop%2C%20professional%20photography&width=800&height=600&seq=gallery5&orientation=landscape',
      title: 'Sector Retail',
      description: 'Instalación solar en centro comercial de 300kW'
    },
    {
      url: 'https://readdy.ai/api/search-image?query=Luxury%20hotel%20building%20with%20integrated%20solar%20panels%2C%20professional%20photography&width=800&height=600&seq=gallery6&orientation=landscape',
      title: 'Sector Hotelero',
      description: 'Solución energética integral para complejo hotelero'
    }
  ];

  const openLightbox = (index: number) => setSelectedImage(index);
  const closeLightbox = () => setSelectedImage(null);
  const nextImage = () => selectedImage !== null && setSelectedImage((selectedImage + 1) % images.length);
  const prevImage = () => selectedImage !== null && setSelectedImage((selectedImage - 1 + images.length) % images.length);

  return (
    <section id="galeria" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            {t('gallery.titulo')}
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            {t('gallery.subtitulo')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, index) => (
            <div
              key={index}
              onClick={() => openLightbox(index)}
              className="group relative overflow-hidden rounded-xl shadow-lg cursor-pointer transition-all duration-300 hover:shadow-2xl hover:-translate-y-2"
            >
              <div className="aspect-[4/3] overflow-hidden bg-gray-200">
                <img src={image.url} alt={image.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <h3 className="text-xl font-bold mb-2">{image.title}</h3>
                  <p className="text-sm text-gray-200">{image.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {selectedImage !== null && (
          <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4" onClick={closeLightbox}>
            <button onClick={closeLightbox} className="absolute top-4 right-4 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white">
              <i className="ri-close-line text-2xl"></i>
            </button>
            <button onClick={(e) => { e.stopPropagation(); prevImage(); }} className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white">
              <i className="ri-arrow-left-s-line text-2xl"></i>
            </button>
            <button onClick={(e) => { e.stopPropagation(); nextImage(); }} className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center text-white">
              <i className="ri-arrow-right-s-line text-2xl"></i>
            </button>
            <div className="max-w-6xl w-full" onClick={(e) => e.stopPropagation()}>
              <img src={images[selectedImage].url} alt={images[selectedImage].title} className="w-full h-auto max-h-[80vh] object-contain rounded-lg" />
              <div className="mt-6 text-center text-white">
                <h3 className="text-2xl font-bold mb-2">{images[selectedImage].title}</h3>
                <p className="text-lg text-gray-300">{images[selectedImage].description}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
