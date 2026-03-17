import { useTranslation } from 'react-i18next'
import { Gallery } from '../components/sections/Gallery'

export function GalleryPage() {
    const { t } = useTranslation()

    return (
        <div className="w-full flex-1 pt-16 bg-background text-text-main transition-colors duration-500">
            <section className="relative w-full py-16 md:py-32 bg-background border-b border-border-dim transition-colors duration-500">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-black text-text-main mb-4">
                        {t('nav.gallery') || 'Photo Portfolio'}
                    </h1>
                    <p className="text-text-muted max-w-2xl mx-auto text-lg">
                        {t('gallery.subtitle') || 'A curated collection of unforgettable moments from Margarita Island.'}
                    </p>
                </div>
            </section>

            <div className="pb-24">
                {/* Reusing existing gallery grid as placeholder */}
                <Gallery />
            </div>
        </div>
    )
}
