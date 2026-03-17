import { useParams, Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useEffect, useState } from 'react'
import { Button } from '../components/ui/Button'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, ArrowLeft, Plus, Minus } from 'lucide-react'

// Same data dictionary just for images for now. Text comes from i18n.
const toursMap: Record<string, { image: string, video?: string }> = {
    'smart': { image: '/images/IMG_5078.webp', video: '/videos/smart-tour.mp4' },
    'hit': { image: '/images/IMG_7931.webp' },
    'vip': { image: '/images/_MG_1265_edited.webp' },
    'full': { image: '/images/IMG_1742.webp' },
    'traditions': { image: '/images/foto blondi mft.webp' },
    'nature': { image: '/images/IMG_5256.webp', video: '/videos/nature-tour.mp4' },
    'sea_to_table': { image: '/images/IMG_1742.webp', video: '/videos/sea-to-table.mp4' }
}

export function TourDetailsPage() {
    const { id } = useParams<{ id: string }>()
    const { t } = useTranslation()
    const [openSection, setOpenSection] = useState<string | null>('highlights')

    const sectionIds = ['highlights', 'description', 'itinerary', 'important_info', 'inclusions']

    const toggleSection = (sectionId: string) => {
        setOpenSection(openSection === sectionId ? null : sectionId)
    }

    // Scroll to top on load
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [id])

    const tourData = id ? toursMap[id] : null

    if (!tourData || !id) {
        return (
            <div className="w-full h-screen flex flex-col items-center justify-center pt-16 text-center bg-background text-text-main">
                <h1 className="text-3xl font-bold text-text-main mb-4">{t('tours.not_found')}</h1>
                <Link to="/">
                    <Button>{t('tours.return_home')}</Button>
                </Link>
            </div>
        )
    }

    return (
        <div className="w-full flex-1 pt-20 bg-background text-text-main transition-colors duration-500 pb-24">
            {/* Header Image Hero */}
            <div className="relative w-full h-[40vh] md:h-[50vh] min-h-[300px] overflow-hidden">
                <img
                    src={tourData.image}
                    alt={t(`tours.${id}.title`)}
                    className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 to-slate-900/20" />
                <div className="absolute inset-0 bg-black/30" />

                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
                    <h1 className="text-4xl md:text-5xl lg:text-6xl font-black text-white drop-shadow-md tracking-tight mb-4">
                        {t(`tours.${id}.title`)}
                    </h1>
                    <div className="flex items-center gap-2 text-slate-200">
                        <Clock className="w-5 h-5 text-primary" />
                        <span className="font-semibold text-lg">{t(`tours.${id}.duration`)}</span>
                    </div>
                </div>
            </div>

            <div className="container mx-auto px-4 max-w-6xl mt-12">
                <Link to="/" className="inline-flex items-center text-primary font-medium hover:text-primary/80 transition-colors mb-8">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    {t('tours.back_btn') || "Back to Tours"}
                </Link>

                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Left Column - Content */}
                    <div className="flex-1 space-y-6">
                        {/* Accordion Sections */}
                        <div className="space-y-4">
                            {sectionIds.map(sectionId => {
                                const contentKey = `tours.${id}.${sectionId}`
                                const titleKey = `tours.sections.${sectionId}`
                                const content = t(contentKey)
                                const title = t(titleKey)

                                // Don't render if translation is missing or equals the key
                                if (!content || content === contentKey) return null

                                const isOpen = openSection === sectionId

                                return (
                                    <div key={sectionId} className="bg-surface rounded-2xl border border-border-dim overflow-hidden transition-all duration-300 shadow-sm">
                                        <button
                                            onClick={() => toggleSection(sectionId)}
                                            className={`w-full px-6 md:px-8 py-5 md:py-6 flex items-center justify-between transition-colors text-left ${isOpen ? 'bg-slate-50/50 dark:bg-white/5' : 'hover:bg-slate-50/50 dark:hover:bg-white/5'}`}
                                        >
                                            <span className={`text-lg md:text-xl font-bold transition-colors ${isOpen ? 'text-primary' : 'text-text-main'}`}>
                                                {title}
                                            </span>
                                            <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center transition-all duration-300 ${isOpen ? 'bg-primary text-white rotate-180' : 'bg-slate-100 dark:bg-slate-800 text-slate-500'}`}>
                                                {isOpen ? <Minus className="w-5 h-5 md:w-6 md:h-6" /> : <Plus className="w-5 h-5 md:w-6 md:h-6" />}
                                            </div>
                                        </button>

                                        <AnimatePresence>
                                            {isOpen && (
                                                <motion.div
                                                    initial={{ height: 0, opacity: 0 }}
                                                    animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }}
                                                    transition={{ duration: 0.3, ease: 'easeInOut' }}
                                                    className="overflow-hidden"
                                                >
                                                    <div className="px-6 md:px-8 pb-6 md:pb-8 pt-2">
                                                        <div className="h-px w-full bg-border-dim mb-6" />
                                                        <div className="text-text-muted text-base md:text-lg leading-relaxed whitespace-pre-line prose dark:prose-invert max-w-none">
                                                            {content}
                                                            {sectionId === 'description' && tourData.video && (
                                                                <div className="mt-8 rounded-2xl overflow-hidden border border-border-dim shadow-xl bg-black">
                                                                    <video src={tourData.video} controls className="w-full max-h-[600px] object-contain" />
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                    {/* Right Column - Booking Widget */}
                    <div className="w-full lg:w-[400px]">
                        <div className="bg-surface rounded-2xl shadow-xl border border-border-dim sticky top-24 overflow-hidden transition-colors">
                            <div className="bg-primary p-6 text-white transition-colors">
                                <h3 className="text-2xl font-bold">{t('tours.book_widget_title') || "Book your adventure today!"}</h3>
                            </div>
                            <div className="p-6 flex flex-col gap-6">
                                <p className="text-text-muted text-sm transition-colors">
                                    {t('tours.book_widget_desc') || "Select your preferred date and participants to reserve this experience."}
                                </p>

                                <div className="p-6 bg-slate-50/50 dark:bg-white/5 border border-border-dim rounded-2xl text-center transition-colors">
                                    <p className="text-xs font-bold uppercase tracking-widest text-text-muted mb-3">{t('tours.pricing')}</p>
                                    <p className="text-3xl font-black text-primary transition-colors">
                                        {t(`tours.${id}.price`) || "Contact Us"}
                                    </p>
                                </div>

                                <Button className="w-full h-14 text-lg font-bold bg-primary hover:bg-primary-hover text-white dark:text-primary-foreground transition-all rounded-xl border-0">
                                    {t('tours.book_button_action') || "Reserve Now"}
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
