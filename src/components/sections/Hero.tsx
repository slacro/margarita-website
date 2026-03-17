import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export function Hero() {
    const { t } = useTranslation()

    return (
        <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden bg-zinc-900">
            {/* High-Resolution Upscaled Background Image with Adjusted Focus */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-no-repeat"
                style={{ 
                    backgroundImage: "url('/images/hero-banner.webp')",
                    backgroundPosition: 'center 50%' // Adjusted for the new image focus
                }}
            />

            {/* "Golden Hour" Foreground Light - Specifically targets the sand/net area */}
            <div className="absolute inset-x-0 bottom-0 h-2/3 z-0 bg-gradient-to-t from-orange-400/20 via-transparent to-transparent pointer-events-none mix-blend-overlay" />

            {/* Pro-level Integration Gradient */}
            <div className="absolute inset-0 z-0 bg-gradient-to-t from-zinc-950 via-zinc-900/40 to-transparent" />

            <div className="container relative z-10 mx-auto px-4 md:px-6 flex flex-col items-center text-center mt-12 md:mt-16">
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
                    className="space-y-6 flex flex-col items-center w-full"
                >
                    <motion.span 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.5, delay: 0.6 }}
                        className="inline-block py-1.5 px-4 rounded-full bg-primary text-white text-xs md:text-sm font-bold backdrop-blur-md border border-white/20 uppercase tracking-[0.15em] shadow-lg shadow-primary/20"
                    >
                        {t('hero.badge')}
                    </motion.span>
                    
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black max-w-5xl mx-auto tracking-tighter text-white drop-shadow-[0_5px_5px_rgba(0,0,0,0.8)] leading-tight">
                        {t('hero.title')}
                    </h1>
                    
                    <p className="text-lg md:text-2xl text-zinc-200 max-w-2xl mx-auto font-medium drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                        {t('hero.subtitle')}
                    </p>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
                        className="flex flex-col sm:flex-row gap-4 justify-center pt-8 w-full sm:w-auto"
                    >
                        <Link to="/tours" className="flex items-center justify-center bg-primary hover:bg-primary-hover text-white px-8 py-4 rounded-full font-bold transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-xl w-full sm:w-auto text-lg duration-300">
                            {t('hero.explore')}
                        </Link>
                        <Link to="/gallery" className="flex items-center justify-center border-2 border-white/30 bg-black/20 hover:bg-white/10 text-white px-8 py-4 rounded-full font-bold transition-all backdrop-blur-md hover:-translate-y-1 shadow-lg hover:shadow-xl w-full sm:w-auto text-lg duration-300">
                            {t('hero.gallery')}
                        </Link>
                    </motion.div>
                </motion.div>
            </div>
        </section>
    )
}
