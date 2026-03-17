import { useState, useEffect } from 'react'
import { useTranslation } from 'react-i18next'
import { ChevronDown, MessageCircle, HelpCircle, Send, Instagram } from 'lucide-react'

const allFaqs = [
    { question: "faq.q1", answer: "faq.a1" },
    { question: "faq.q2", answer: "faq.a2" },
    { question: "faq.q3", answer: "faq.a3" },
    { question: "faq.q4", answer: "faq.a4" },
    { question: "faq.q5", answer: "faq.a5" },
    { question: "faq.q6", answer: "faq.a6" },
    { question: "faq.q7", answer: "faq.a7" },
    { question: "faq.q8", answer: "faq.a8" }
]

export function FaqPage() {
    const { t } = useTranslation()
    const [openIdx, setOpenIdx] = useState<number | null>(0)

    useEffect(() => {
        window.scrollTo(0, 0)
    }, [])

    return (
        <div className="w-full flex-1 pt-20 bg-background text-text-main transition-colors duration-500 pb-24">
            {/* Header section */}
            <section className="relative w-full py-20 md:py-32 bg-slate-950 border-b border-white/5 overflow-hidden">
                {/* Decorative background elements */}
                <div className="absolute top-0 right-0 p-8 opacity-10 text-primary">
                    <HelpCircle size={400} />
                </div>
                <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />

                <div className="container mx-auto px-4 text-center relative z-10">
                    <span className="inline-block py-1.5 px-4 rounded-full bg-primary/20 text-primary-hover text-xs font-black uppercase tracking-[0.2em] mb-6 border border-primary/20 backdrop-blur-sm">
                        {t('faq.page_info.badge')}
                    </span>
                    <h1 className="text-5xl md:text-7xl font-black text-white mb-8 tracking-tight">
                        {t('faq.title')}
                    </h1>
                    <p className="text-slate-400 max-w-2xl mx-auto text-lg md:text-xl leading-relaxed">
                        {t('faq.page_info.subtitle')}
                    </p>
                </div>
            </section>

            {/* Questions Container */}
            <section className="container mx-auto px-4 max-w-4xl mt-16">
                <div className="grid grid-cols-1 gap-4">
                    {allFaqs.map((faq, idx) => (
                        <div
                            key={idx}
                            className={`border border-border-dim rounded-2xl overflow-hidden transition-all duration-300 bg-surface shadow-sm ${openIdx === idx ? 'ring-2 ring-primary/20' : ''}`}
                        >
                            <button
                                className="w-full px-8 py-6 flex items-center justify-between focus:outline-none group text-left"
                                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                            >
                                <span className={`text-lg font-bold transition-colors ${openIdx === idx ? 'text-primary' : 'text-text-main group-hover:text-primary'}`}>
                                    {t(faq.question)}
                                </span>
                                <div className={`p-2 rounded-full transition-all ${openIdx === idx ? 'bg-primary text-primary-foreground rotate-180' : 'bg-background text-primary'}`}>
                                    <ChevronDown className="w-5 h-5" />
                                </div>
                            </button>
                            <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openIdx === idx ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}>
                                <div className="px-8 pb-8">
                                    <div className="h-px w-full bg-border-dim mb-6" />
                                    <p className="text-text-muted text-lg leading-relaxed italic">
                                        "{t(faq.answer)}"
                                    </p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Contact CTA */}
                <div className="mt-20 p-8 md:p-12 rounded-[2.5rem] bg-slate-900 text-white flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -mr-32 -mt-32" />

                    <div className="relative z-10 flex-1 text-center md:text-left">
                        <h3 className="text-2xl md:text-3xl font-bold mb-4">{t('faq.page_info.cta_title')}</h3>
                        <p className="text-slate-400 text-lg">
                            {t('faq.page_info.cta_desc')}
                        </p>
                    </div>

                    <div className="relative z-10 flex flex-wrap gap-4 justify-center md:justify-end">
                        <a
                            href="https://wa.me/1234567890"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-3 bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg text-sm"
                        >
                            <MessageCircle className="w-5 h-5" />
                            WhatsApp
                        </a>
                        <a
                            href="https://t.me/username"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-3 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg text-sm"
                        >
                            <Send className="w-5 h-5" style={{ transform: 'rotate(-45deg) translate(-1px, 1px)' }} />
                            Telegram
                        </a>
                        <a
                            href="https://instagram.com/username"
                            target="_blank"
                            rel="noreferrer"
                            className="flex items-center gap-3 bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7] hover:opacity-90 text-white px-6 py-3 rounded-full font-bold transition-all transform hover:scale-105 shadow-lg text-sm"
                        >
                            <Instagram className="w-5 h-5" />
                            Instagram
                        </a>
                    </div>
                </div>
            </section>
        </div>
    )
}
