import { useState } from 'react'
import { Typography } from '@/components/ui/Typography'
import { ChevronDown } from 'lucide-react'
import { useTranslation } from 'react-i18next'
import { Modal } from '@/components/ui/Modal'

// Simple accordion for FAQ
const faqs = [
    { question: "faq.q1", answer: "faq.a1" },
    { question: "faq.q2", answer: "faq.a2" },
    { question: "faq.q3", answer: "faq.a3" },
    { question: "faq.q4", answer: "faq.a4" }
]

type Testimonial = {
    name: string
    comment: string
    image: string
}

export function Faq() {
    const [openIdx, setOpenIdx] = useState<number | null>(0)
    const [selectedReview, setSelectedReview] = useState<Testimonial | null>(null)
    const { t } = useTranslation()

    const testimonials: Testimonial[] = [
        {
            name: t('reviews.katerina_name'),
            comment: t('reviews.katerina_comment'),
            image: "/images/review-katerina_real.webp"
        },
        {
            name: t('reviews.daria_name'),
            comment: t('reviews.daria_comment'),
            image: "/images/review-daria_real.webp"
        },
        {
            name: t('reviews.marina_name'),
            comment: t('reviews.marina_comment'),
            image: "/images/review-marina_real.webp"
        },
        {
            name: t('reviews.nikita_name'),
            comment: t('reviews.nikita_comment'),
            image: "/images/review-nikita_real.webp"
        },
        {
            name: t('reviews.evgenia_name'),
            comment: t('reviews.evgenia_comment'),
            image: "/images/review-evgenia_real.webp"
        },
        {
            name: t('reviews.elena_dmitry_name'),
            comment: t('reviews.elena_dmitry_comment'),
            image: "/images/review-elena-dmitry_real.webp"
        }
    ]

    return (
        <section id="faq" className="w-full py-24 bg-background border-t border-border-dim transition-colors duration-500">
            <div className="container mx-auto px-4 md:px-6">

                {/* Testimonials */}
                <div className="mb-24">
                    <Typography variant="h2" className="text-center mb-12 text-text-main">{t('faq.testimonials')}</Typography>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {testimonials.map((review, i) => (
                            <div
                                key={i}
                                className="flex flex-col p-6 rounded-xl border border-border-dim bg-surface shadow-sm cursor-pointer hover:shadow-md hover:border-primary/50 transition-all group"
                                onClick={() => setSelectedReview(review)}
                            >
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-primary/20 bg-muted flex-shrink-0 shadow-sm">
                                        <img
                                            src={review.image}
                                            alt={review.name}
                                            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                            onError={(e) => {
                                                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(review.name)}&background=random`;
                                            }}
                                        />
                                    </div>
                                    <Typography variant="h4" className="font-bold text-text-main text-lg leading-tight">{review.name}</Typography>
                                </div>
                                <p className="text-slate-600 dark:text-slate-400 text-sm line-clamp-5 flex-1 italic relative leading-relaxed">
                                    "{review.comment}"
                                </p>
                            </div>
                        ))}
                    </div>

                    <Modal
                        isOpen={!!selectedReview}
                        onClose={() => setSelectedReview(null)}
                        title={selectedReview?.name || ''}
                    >
                        {selectedReview && (
                            <div className="flex flex-col gap-6">
                                <p className="text-sm md:text-base text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                                    {selectedReview.comment}
                                </p>
                                <div className="rounded-lg overflow-hidden bg-background border border-border-dim shadow-inner flex items-center justify-center min-h-[200px]">
                                    <img
                                        src={selectedReview.image}
                                        alt={`Review from ${selectedReview.name}`}
                                        className="w-full h-auto object-contain max-h-[65vh]"
                                        onError={(e) => {
                                            // Fallback if image not found
                                            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/800x600?text=Photo+Not+Found';
                                        }}
                                    />
                                </div>
                            </div>
                        )}
                    </Modal>
                </div>

                {/* FAQ Accordion */}
                <div className="max-w-3xl mx-auto">
                    <Typography variant="h2" className="text-center mb-12 text-text-main">{t('faq.title')}</Typography>
                    <div className="space-y-4">
                        {faqs.map((faq, idx) => (
                            <div key={idx} className="border border-border-dim rounded-lg overflow-hidden bg-surface text-left">
                                <button
                                    className="w-full px-6 py-4 flex items-center justify-between focus:outline-none group/btn"
                                    onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                                >
                                    <span className="font-medium text-primary group-hover/btn:opacity-80 transition-all">{t(faq.question)}</span>
                                    <ChevronDown className={`w-5 h-5 text-primary transition-transform duration-200 ${openIdx === idx ? 'rotate-180' : ''}`} />
                                </button>
                                <div className={`px-6 overflow-hidden transition-all duration-300 ${openIdx === idx ? 'pb-4 max-h-40' : 'max-h-0'}`}>
                                    <p className="text-text-muted text-sm mt-1">{t(faq.answer)}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    )
}
