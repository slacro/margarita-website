import { useTranslation } from 'react-i18next'

export function Guides() {
    const { t, i18n } = useTranslation()
    return (
        <section className="px-6 md:px-20 py-20 bg-slate-900 text-white rounded-t-[3rem] shadow-[0_-10px_40px_rgba(0,0,0,0.2)] mt-12 z-10 relative" id="guides">
            <div className="container mx-auto max-w-7xl flex flex-col md:flex-row items-center gap-16">
                <div className="flex-1 flex flex-col gap-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 rounded-full w-fit backdrop-blur-md">
                        <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24"><path d="M5 20h14v-2H5v2zM19 9h-4V3H9v6H5l7 7 7-7z" /></svg>
                        <span className="text-sm font-bold tracking-wide uppercase text-primary">{t('guides.badge')}</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-black leading-tight text-white">
                        {t('guides.title')}
                    </h2>
                    <p className="text-slate-300 text-lg leading-relaxed">
                        {t('guides.desc')}
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4 mt-4">
                        <div className="flex items-start gap-3">
                            <span className="text-2xl leading-none mt-1">🧳</span>
                            <div>
                                <h4 className="font-bold text-md text-white">{t('guides.f1_title')}</h4>
                                <p className="text-slate-400 text-sm mt-1">{t('guides.f1_desc')}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-2xl leading-none mt-1">🏖️</span>
                            <div>
                                <h4 className="font-bold text-md text-white">{t('guides.f2_title')}</h4>
                                <p className="text-slate-400 text-sm mt-1">{t('guides.f2_desc')}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-2xl leading-none mt-1">🗺️</span>
                            <div>
                                <h4 className="font-bold text-md text-white">{t('guides.f3_title')}</h4>
                                <p className="text-slate-400 text-sm mt-1">{t('guides.f3_desc')}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-2xl leading-none mt-1">🛍️</span>
                            <div>
                                <h4 className="font-bold text-md text-white">{t('guides.f4_title')}</h4>
                                <p className="text-slate-400 text-sm mt-1">{t('guides.f4_desc')}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-2xl leading-none mt-1">🚗</span>
                            <div>
                                <h4 className="font-bold text-md text-white">{t('guides.f5_title')}</h4>
                                <p className="text-slate-400 text-sm mt-1">{t('guides.f5_desc')}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <span className="text-2xl leading-none mt-1">🎁</span>
                            <div>
                                <h4 className="font-bold text-md text-white">{t('guides.f6_title')}</h4>
                                <p className="text-primary text-sm font-semibold mt-1">{t('guides.f6_desc')}</p>
                            </div>
                        </div>
                    </div>

                    <button className="flex min-w-[240px] w-fit cursor-pointer items-center justify-center rounded-full h-14 px-10 bg-primary text-white text-lg font-bold shadow-md hover:shadow-lg hover:scale-105 transition-all mt-6 border-0">
                        {t('guides.btn')}
                    </button>
                </div>

                <div className="flex-1 flex justify-center mt-10 md:mt-0">
                    <div className="relative w-full max-w-sm rounded-2xl overflow-hidden shadow-2xl transition-transform duration-500 hover:scale-[1.02]">
                        {i18n.language === 'es' ? (
                            <img src="/images/guide-es.webp" alt="La Guía Definitiva de Margarita" className="w-full h-auto object-cover" />
                        ) : i18n.language === 'ru' ? (
                            <img src="/images/guide-ru.webp" alt="Полный путеводитель по Маргарите" className="w-full h-auto object-cover" />
                        ) : (
                            <img src="/images/guide-en.webp" alt="The Ultimate Guide to Margarita" className="w-full h-auto object-cover" />
                        )}
                        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent pointer-events-none"></div>
                    </div>
                </div>
            </div>
        </section>
    )
}
