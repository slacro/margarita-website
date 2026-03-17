import { useTranslation } from 'react-i18next';
import { Instagram, Heart, MessageCircle } from 'lucide-react';

export function InstagramFeed() {
    const { t } = useTranslation();

    const posts = t('instagram.posts', { returnObjects: true }) as Array<{
        id: string;
        content: string;
        date: string;
    }>;

    return (
        <section className="py-24 bg-gradient-to-b from-gray-900 to-black text-white px-4 md:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <div className="flex justify-center mb-4">
                        <div className="p-4 bg-gradient-to-tr from-yellow-400 via-red-500 to-purple-500 rounded-full shadow-lg shadow-purple-500/20">
                            <Instagram size={36} className="text-white" />
                        </div>
                    </div>
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 font-primary text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                        {t('instagram.title')}
                    </h2>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto font-secondary">
                        {t('instagram.subtitle')}
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {posts.map((post, index) => (
                        <div 
                            key={post.id}
                            className="group relative rounded-2xl overflow-hidden bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 hover:border-blue-500/50 transition-all duration-300 transform hover:-translate-y-2 hover:shadow-xl hover:shadow-blue-500/20"
                        >
                            <div className="aspect-[4/5] overflow-hidden relative">
                                <img
                                    src={`/images/instagram/post${index + 1}.jpg`}
                                    alt="Instagram post"
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                    <div className="absolute bottom-0 left-0 right-0 p-6 flex justify-center space-x-6 text-white font-semibold">
                                        <div className="flex items-center space-x-2">
                                            <Heart size={24} className="fill-current text-white" />
                                            <span>{Math.floor(Math.random() * 500) + 100}</span>
                                        </div>
                                        <div className="flex items-center space-x-2">
                                            <MessageCircle size={24} className="fill-current text-white" />
                                            <span>{Math.floor(Math.random() * 50) + 10}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="p-6">
                                <p className="text-sm text-blue-400 mb-3 font-semibold">{post.date}</p>
                                <p className="text-gray-300 text-sm line-clamp-4 hover:line-clamp-none transition-all duration-300 font-secondary leading-relaxed">
                                    {post.content}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <a 
                        href="https://www.instagram.com/margaritaft_com/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white font-bold py-4 px-8 rounded-full shadow-lg shadow-purple-500/25 transition-all transform hover:scale-105"
                    >
                        <Instagram size={24} />
                        <span>{t('instagram.follow_us')}</span>
                    </a>
                </div>
            </div>
        </section>
    );
}
