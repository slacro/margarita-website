import { Typography } from '@/components/ui/Typography'
import { Card, CardContent } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Clock } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'

const tours = [
    {
        id: 'smart',
        image: '/images/IMG_5078.webp'
    },
    {
        id: 'traditions',
        image: '/images/foto blondi mft.webp'
    },
    {
        id: 'nature',
        image: '/images/IMG_5256.webp'
    },
    {
        id: 'sea_to_table',
        image: '/images/IMG_1742.webp'
    }
]

export function Packages() {
    const { t } = useTranslation()

    return (
        <section id="tours" className="w-full py-16 bg-background border-t border-border-dim transition-colors duration-500">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col items-center justify-center text-center space-y-4 mb-10">
                    {/* Reusing exactly your existing dictionary keys or literal fallbacks */}
                    <Typography variant="h2" className="text-primary border-primary/10">{t('packages.title')}</Typography>
                    <Typography variant="lead" className="max-w-2xl text-text-muted">
                        {t('packages.subtitle')}
                    </Typography>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {tours.map((tour) => (
                        <Card key={tour.id} className="relative flex flex-col overflow-hidden border-border-dim transition-all hover:shadow-xl bg-surface">
                            {/* Image Header */}
                            <Link to={`/tours/${tour.id}`} className="w-full aspect-[4/3] overflow-hidden block">
                                <img
                                    src={tour.image}
                                    alt={t(`tours.${tour.id}.title`)}
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </Link>

                            <CardContent className="flex-1 flex flex-col items-center text-center p-6 gap-4">
                                {/* Title */}
                                <Link to={`/tours/${tour.id}`} className="hover:underline">
                                    <h3 className="text-[15px] font-bold text-primary leading-snug min-h-[45px] flex items-center justify-center transition-colors">
                                        {t(`tours.${tour.id}.title`)}
                                    </h3>
                                </Link>

                                {/* Duration */}
                                <div className="flex items-center justify-center gap-1.5 text-text-muted text-xs font-medium mb-3">
                                    <Clock className="w-3.5 h-3.5" />
                                    <span>{t(`tours.${tour.id}.duration`)}</span>
                                </div>

                                {/* Short Description */}
                                <p className="text-sm text-text-muted line-clamp-3 mb-4 leading-relaxed mx-2">
                                    {t(`tours.${tour.id}.overview`)}
                                </p>

                                <Link to={`/tours/${tour.id}`} className="w-full mt-auto">
                                    <Button className="w-full bg-primary hover:bg-primary-hover text-primary-foreground rounded-md h-10 font-semibold shadow-md border-0 transition-colors">
                                        {t('packages.view_more')}
                                    </Button>
                                </Link>
                            </CardContent>
                        </Card>
                    ))}
                </div>

                <div className="mt-20">
                    <div className="flex flex-col items-center justify-center text-center space-y-4 mb-10">
                        <Typography variant="h2" className="text-primary border-primary/10">{t('packages.photo_title')}</Typography>
                        <Typography variant="lead" className="max-w-2xl text-text-muted">
                            {t('packages.photo_subtitle')}
                        </Typography>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* Standalone */}
                        <Card className="relative flex flex-col overflow-hidden border-border-dim transition-all hover:shadow-xl bg-surface group">
                            <div className="w-full aspect-[4/5] overflow-hidden">
                                <video 
                                    src="/videos/pirate1.mp4" 
                                    autoPlay loop muted playsInline
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                                />
                            </div>
                            <CardContent className="flex-1 flex flex-col text-center p-6 gap-4">
                                <h3 className="text-xl font-bold text-primary">{t('packages.photo_standalone_title')}</h3>
                                <p className="text-sm text-text-muted mb-4">{t('packages.photo_standalone_desc')}</p>
                                <a href="https://wa.me/message/YOUR_WA_NUMBER" target="_blank" rel="noopener noreferrer" className="w-full mt-auto">
                                    <Button className="w-full bg-primary hover:bg-primary-hover text-primary-foreground font-semibold h-10 shadow-md transition-colors">
                                        {t('nav.book')}
                                    </Button>
                                </a>
                            </CardContent>
                        </Card>

                        {/* Combo */}
                        <Card className="relative flex flex-col overflow-hidden border-border-dim transition-all hover:shadow-xl bg-surface group">
                            <div className="w-full aspect-[4/5] overflow-hidden">
                                <video 
                                    src="/videos/combo.mp4" 
                                    autoPlay loop muted playsInline
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" 
                                />
                            </div>
                            <CardContent className="flex-1 flex flex-col text-center p-6 gap-4">
                                <h3 className="text-xl font-bold text-primary">{t('packages.photo_combo_title')}</h3>
                                <p className="text-sm text-text-muted mb-4">{t('packages.photo_combo_desc')}</p>
                                <a href="https://wa.me/message/YOUR_WA_NUMBER" target="_blank" rel="noopener noreferrer" className="w-full mt-auto">
                                    <Button className="w-full bg-secondary hover:bg-secondary/90 text-secondary-foreground font-semibold h-10 shadow-md transition-colors">
                                        {t('nav.book')}
                                    </Button>
                                </a>
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </div>
        </section>
    )
}
