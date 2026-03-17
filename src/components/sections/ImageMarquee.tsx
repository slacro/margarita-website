import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const images = [
    '/images/IMG_5078.webp',
    '/images/5246935317170821007.webp',
    '/images/IMG_1742.webp',
    '/images/_MG_1265_edited.webp',
    '/images/IMG_6235.webp',
    '/images/foto%20blondi%20mft.webp',
    '/images/IMG_5256.webp',
    '/images/IMG_0810.webp'
]

// Duplicamos el array para lograr el efecto infinito impecable
const marqueeImages = [...images, ...images]

export function ImageMarquee() {
    const { i18n } = useTranslation()
    const [selectedImg, setSelectedImg] = useState<string | null>(null)

    // Determinamos qué idioma mostrar a modo de título dinámico.
    const getTitles = () => {
        if (i18n.language === 'en') return ['STYLISH', 'EXOTIC', 'PROFESSIONAL']
        if (i18n.language === 'es') return ['ESTILIZADO', 'EXÓTICO', 'PROFESIONAL']
        return ['СТИЛЬНО', 'ЭКЗОТИЧНО', 'ПРОФЕССИОНАЛЬНО'] // Default: Russian
    }

    const titles = getTitles()

    return (
        <section className="relative w-full overflow-hidden bg-black py-16 md:py-24 flex items-center shadow-2xl z-20">
            {/* Títulos superpuestos con filtro oscuro para que las sombras resalten */}
            <div className="absolute left-6 md:left-24 z-10 pointer-events-none">
                <h2 className="text-5xl md:text-[5.5rem] font-black text-white uppercase leading-[1.05] tracking-tight drop-shadow-[0_15px_15px_rgba(0,0,0,0.8)] filter">
                    {titles[0]}<br />
                    {titles[1]}<br />
                    {titles[2]}
                </h2>
            </div>

            {/* Carrusel Deslizante */}
            <div className="flex w-max gap-4 md:gap-8 animate-marquee hover-pause pl-4 md:pl-8">
                {marqueeImages.map((src, idx) => (
                    <div
                        key={idx}
                        className="w-[260px] h-[360px] md:w-[380px] md:h-[500px] flex-shrink-0 overflow-hidden shadow-2xl opacity-60 hover:opacity-100 transition-opacity duration-500 will-change-transform cursor-pointer"
                        onClick={() => setSelectedImg(src)}
                    >
                        <img
                            src={src}
                            alt={`Gallery marquee ${idx + 1}`}
                            className="w-full h-full object-cover"
                            loading="lazy"
                            decoding="async"
                        />
                    </div>
                ))}
            </div>

            {/* Image Expansion Modal */}
            <AnimatePresence>
                {selectedImg && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={() => setSelectedImg(null)}
                        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 md:p-12 cursor-zoom-out backdrop-blur-sm"
                    >
                        <button
                            className="absolute top-6 right-6 text-white/70 hover:text-white bg-black/50 hover:bg-black/80 rounded-full p-2 transition-colors z-10"
                            onClick={(e) => {
                                e.stopPropagation();
                                setSelectedImg(null);
                            }}
                        >
                            <X className="w-8 h-8" />
                        </button>

                        <motion.img
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ type: "spring", damping: 25, stiffness: 300 }}
                            src={selectedImg}
                            alt="Expanded gallery view"
                            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl"
                            onClick={(e) => e.stopPropagation()} // Prevent closing when clicking the image itself
                        />
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    )
}
