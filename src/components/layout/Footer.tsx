import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { Share2, Camera, Video, Mail, Phone, MapPin, Aperture } from 'lucide-react'

export function Footer() {
    const { t } = useTranslation()

    return (
        <footer className="bg-slate-900 border-t border-white/5 px-6 md:px-20 py-16 text-white w-full mt-auto">
            <div className="container mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
                    <div className="flex flex-col gap-6">
                        <div className="flex items-center gap-3">
                            <div className="size-8 text-primary">
                                <Aperture className="w-full h-full text-primary" strokeWidth={2} />
                            </div>
                            <h2 className="text-xl font-extrabold tracking-tight">MargaritaFT</h2>
                        </div>
                        <p className="text-slate-400 text-sm leading-relaxed">
                            {t('footer.desc')}
                        </p>
                        <div className="flex gap-4">
                            <a className="size-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-slate-900 transition-all" href="#">
                                <Share2 className="w-5 h-5 bg-transparent" />
                            </a>
                            <a className="size-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-slate-900 transition-all" href="#">
                                <Camera className="w-5 h-5 bg-transparent" />
                            </a>
                            <a className="size-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary hover:text-slate-900 transition-all" href="#">
                                <Video className="w-5 h-5 bg-transparent" />
                            </a>
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        <h4 className="font-bold text-lg">{t('footer.links')}</h4>
                        <nav className="flex flex-col gap-3">
                            <Link to="/tours" className="text-slate-400 hover:text-primary transition-colors text-sm">{t('nav.tours')}</Link>
                            <Link to="/gallery" className="text-slate-400 hover:text-primary transition-colors text-sm">{t('nav.gallery')}</Link>
                            <Link to="/faq" className="text-slate-400 hover:text-primary transition-colors text-sm">{t('nav.faq')}</Link>
                            <Link to="/#contact" className="text-slate-400 hover:text-primary transition-colors text-sm">{t('footer.contact')}</Link>
                        </nav>
                    </div>

                    <div className="flex flex-col gap-6">
                        <h4 className="font-bold text-lg">{t('footer.contact')}</h4>
                        <div className="flex flex-col gap-3 text-sm text-slate-400">
                            <div className="flex items-center gap-3">
                                <Mail className="w-5 h-5 text-primary" />
                                <span>hello@margaritaft.com</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <Phone className="w-5 h-5 text-primary" />
                                <span>+58 (295) 123-4567</span>
                            </div>
                            <div className="flex items-center gap-3">
                                <MapPin className="w-5 h-5 text-primary" />
                                <span>Playa El Agua, Margarita, Venezuela</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col gap-6">
                        <h4 className="font-bold text-lg">Stay Updated</h4>
                        <p className="text-slate-400 text-sm">Join our newsletter for exclusive offers and island news.</p>
                        <div className="flex gap-2">
                            <input className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-sm focus:ring-1 focus:ring-primary outline-none flex-1" placeholder="Your email" type="email" />
                            <button className="bg-primary text-slate-900 rounded-lg px-4 py-2 text-sm font-bold hover:opacity-90 transition-opacity">Join</button>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
                    <p>© {new Date().getFullYear()} Margarita Photo Trips Experiences. {t('footer.rights')}</p>
                    <div className="flex gap-6">
                        <a className="hover:text-primary transition-colors" href="#">{t('footer.privacy')}</a>
                        <a className="hover:text-primary transition-colors" href="#">{t('footer.terms')}</a>
                    </div>
                </div>
            </div>
        </footer>
    )
}
