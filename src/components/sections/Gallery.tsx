import { useState } from 'react'
import { Typography } from '@/components/ui/Typography'
import { useTranslation } from 'react-i18next'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'

const images = [
    '/images/gallery/1.jpg',
    '/images/gallery/2.jpg',
    '/images/gallery/3.jpg',
    '/images/gallery/4.jpg',
    '/images/gallery/5.jpg',
    '/images/gallery/6.jpg',
    '/images/gallery/7.jpg',
    '/images/gallery/8.jpg',
    '/images/gallery/9.jpg',
    '/images/gallery/10.jpg',
    '/images/gallery/11.jpg',
    '/images/gallery/12.jpg'
]

export function Gallery() {
    const { t } = useTranslation()
    const [selectedImg, setSelectedImg] = useState<string | null>(null)

    return (
        <section id="gallery" className="w-full py-24 bg-zinc-50 dark:bg-zinc-950">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center justify-center text-center space-y-4 mb-12">
                    <Typography variant="h2">{t('gallery.title')}</Typography>
                    <Typography variant="lead" className="max-w-2xl">
                        {t('gallery.subtitle')}
                    </Typography>
                </div>

                {/* Bento Grid layout */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px] md:auto-rows-[300px]">
                    {images.map((src, idx) => (
                        <motion.div
                            key={idx}
                            className={`relative overflow-hidden rounded-xl bg-zinc-200 dark:bg-zinc-800 cursor-pointer ${idx === 0 ? 'md:col-span-2 md:row-span-2' : ''
                                } ${idx === 3 || idx === 7 ? 'md:col-span-2' : ''}`}
                            onClick={() => setSelectedImg(src)}
                            whileHover={{ scale: 0.98 }}
                            transition={{ duration: 0.2 }}
                        >
                            <img
                                src={src}
                                alt={`Margarita tour moment ${idx + 1}`}
                                className="w-full h-full object-cover transition-transform duration-700 hover:scale-110 will-change-transform"
                                loading="lazy"
                                decoding="async"
                            />
                        </motion.div>
                    ))}
                </div>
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
