import { useTranslation } from 'react-i18next'
import { Packages } from '../components/sections/Packages'

export function ToursPage() {
    const { t } = useTranslation()

    return (
        <div className="w-full flex-1 pt-16 transition-colors duration-500 bg-background text-text-main">
            <section className="relative w-full py-12 md:py-20 bg-background border-b border-border-dim transition-colors duration-500">
                <div className="container mx-auto px-4 text-center">
                    <h1 className="text-4xl md:text-5xl font-black text-text-main mb-4">
                        {t('nav.tours')}
                    </h1>
                    <p className="text-text-muted max-w-2xl mx-auto text-lg transition-colors">
                        {t('tours.page_subtitle')}
                    </p>
                </div>
            </section>
            {/* Reuse our newly created private tours grid for now as placeholder */}
            <Packages />
        </div>
    )
}
