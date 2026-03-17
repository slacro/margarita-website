import { useTranslation } from 'react-i18next';
import { PlayCircle } from 'lucide-react';

export function VideoReels() {
    const { t } = useTranslation();

    const reels = [
        { id: 1, src: '/videos/reel1.mp4' },
        { id: 2, src: '/videos/reel2.mp4' },
        { id: 3, src: '/videos/reel3.mp4' },
        { id: 4, src: '/videos/pirata.mp4' },
    ];

    return (
        <section className="py-24 bg-black text-white px-4 md:px-8 relative overflow-hidden">
            {/* Background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                <div className="absolute -top-[20%] -left-[10%] w-[50%] h-[50%] bg-purple-600/20 blur-[120px] rounded-full"></div>
                <div className="absolute top-[60%] -right-[10%] w-[40%] h-[60%] bg-blue-600/20 blur-[120px] rounded-full"></div>
            </div>

            <div className="max-w-7xl mx-auto relative z-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-md border border-white/20 px-4 py-2 rounded-full mb-6">
                            <PlayCircle size={20} className="text-blue-400" />
                            <span className="text-sm font-semibold tracking-wider uppercase text-blue-200">
                                {t('videos.subtitle')}
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl font-bold font-primary mb-4 text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
                            {t('videos.title')}
                        </h2>
                        <p className="text-xl text-gray-400 font-secondary">
                            {t('videos.description')}
                        </p>
                    </div>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {reels.map((reel) => (
                        <div 
                            key={reel.id}
                            className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-gray-900 shadow-2xl transition-transform duration-500 hover:-translate-y-2 hover:shadow-blue-500/20"
                        >
                            <video
                                src={reel.src}
                                className="absolute inset-0 w-full h-full object-cover"
                                autoPlay
                                loop
                                muted
                                playsInline
                            />
                            
                            {/* Overlay */}
                            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300"></div>
                            
                            {/* "Reels" icon indicator */}
                            <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-2 group-hover:translate-y-0">
                                <PlayCircle size={20} className="text-white" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
