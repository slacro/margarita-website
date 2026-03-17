import { useTranslation } from 'react-i18next'

export function StorePage() {
    const { t } = useTranslation()

    return (
        <div className="pt-24 pb-16 px-4 md:px-6 container mx-auto text-center min-h-[70vh] flex flex-col items-center justify-center bg-background text-text-main transition-colors duration-500">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 tracking-tight text-text-main">
                {t('nav.store') || 'Store'}
            </h1>
            <p className="text-xl text-text-muted mb-8 max-w-2xl mx-auto transition-colors">
                {t('store.page_subtitle')}
            </p>
            <div className="w-24 h-1 bg-primary rounded-full mb-12"></div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
                {[1, 2, 3].map((i) => (
                    <div key={i} className="border border-border-dim rounded-2xl p-4 flex flex-col items-center bg-surface shadow-sm">
                        <div className="w-full h-48 bg-background rounded-xl mb-4 animate-pulse flex items-center justify-center border border-border-dim">
                            <span className="text-slate-400 dark:text-slate-600 font-medium">{t('store.coming_soon')}</span>
                        </div>
                        <div className="h-6 bg-zinc-200 dark:bg-zinc-800 rounded w-3/4 mb-2 animate-pulse"></div>
                        <div className="h-4 bg-zinc-200 dark:bg-zinc-800 rounded w-1/2 mb-6 animate-pulse"></div>
                        <div className="h-10 bg-primary/20 dark:bg-primary/10 rounded w-full mt-auto animate-pulse"></div>
                    </div>
                ))}
            </div>
        </div>
    )
}
