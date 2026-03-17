import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { useAppStore } from '@/store/useAppStore'
import { Button } from '@/components/ui/Button'
import { Moon, Sun, MessageCircle, Send, Aperture } from 'lucide-react'

export function Navbar() {
    const { t, i18n } = useTranslation()
    const { theme, toggleTheme, language, setLanguage } = useAppStore()

    const toggleLanguage = () => {
        const nextLang = language === 'en' ? 'es' : language === 'es' ? 'ru' : 'en'
        setLanguage(nextLang)
        i18n.changeLanguage(nextLang)
    }

    const getFlagUrl = (lang: string) => {
        switch (lang) {
            case 'es': return 'https://flagcdn.com/w40/ve.png'
            case 'en': return 'https://flagcdn.com/w40/us.png'
            case 'ru': return 'https://flagcdn.com/w40/ru.png'
            default: return ''
        }
    }

    return (
        <header className="sticky top-0 z-50 w-full border-b border-border-dim bg-surface/80 backdrop-blur-md transition-colors duration-500">
            <div className="container mx-auto flex h-16 items-center justify-between px-4 md:px-6">
                <Link to="/" className="flex items-center gap-2">
                    <div className="h-10 w-10 text-primary flex items-center justify-center">
                        <Aperture className="w-full h-full text-primary" strokeWidth={1.5} />
                    </div>
                    <span className="font-extrabold text-xl tracking-tight text-text-main">Margarita Photo Trips</span>
                </Link>

                <nav className="hidden md:flex gap-6">
                    <Link to="/tours" className="text-sm font-medium hover:text-primary transition-colors">{t('nav.tours')}</Link>
                    <Link to="/gallery" className="text-sm font-medium hover:text-primary transition-colors">{t('nav.gallery')}</Link>
                    <Link to="/store" className="text-sm font-medium hover:text-primary transition-colors">{t('nav.store') || 'Store'}</Link>
                    <Link to="/faq" className="text-sm font-medium hover:text-primary transition-colors">{t('nav.faq')}</Link>
                </nav>

                <div className="flex items-center gap-4">
                    <Button variant="ghost" onClick={toggleLanguage} className="flex gap-2 items-center text-sm font-medium hover:text-blue-600 transition-colors px-2" title={`Change Language (Current: ${language.toUpperCase()})`}>
                        {getFlagUrl(language) ? (
                            <img src={getFlagUrl(language)} alt={`${language} flag`} className="w-5 h-auto rounded-sm shadow-sm" />
                        ) : (
                            <span className="text-xl leading-none">🌐</span>
                        )}
                        <span className="uppercase hidden sm:inline">{language}</span>
                    </Button>

                    <Button variant="ghost" size="icon" onClick={toggleTheme} className="hover:text-primary hover:bg-primary/5 transition-all text-slate-700 dark:text-slate-200">
                        {theme === 'dark' ? <Sun className="h-5 w-5 text-primary" /> : <Moon className="h-5 w-5" />}
                    </Button>

                    <div className="hidden md:flex items-center gap-1 border-l border-border-dim pl-4 ml-2">
                        <a href="https://wa.me/1234567890" target="_blank" rel="noreferrer" title="WhatsApp" className="flex items-center justify-center w-10 h-10 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-full transition-colors">
                            <MessageCircle className="h-5 w-5" />
                        </a>
                        <a href="https://t.me/username" target="_blank" rel="noreferrer" title="Telegram" className="flex items-center justify-center w-10 h-10 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-full transition-colors">
                            <Send className="h-5 w-5" style={{ transform: 'rotate(-45deg) translate(-1px, 1px)' }} />
                        </a>
                    </div>

                    <Link to="/tours">
                        <Button className="hidden md:inline-flex bg-primary hover:bg-primary/90 text-white font-bold shadow-lg hover:shadow-primary/20 transition-all border-0 rounded-full px-6 ml-2">
                            {t('nav.book')}
                        </Button>
                    </Link>
                </div>
            </div>
        </header>
    )
}
