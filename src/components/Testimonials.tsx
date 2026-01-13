"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export default function Testimonials() {
    const scrollRef = useRef<HTMLDivElement>(null);

    // Auto-scroll testimonials carousel
    useEffect(() => {
        const scrollContainer = scrollRef.current;
        if (!scrollContainer) return;

        let animationId: number;
        let scrollPosition = 0;
        const scrollSpeed = 0.5; // pixels per frame

        const autoScroll = () => {
            if (!scrollContainer) return;

            scrollPosition += scrollSpeed;

            // Reset to beginning when reached the middle (seamless loop)
            if (scrollPosition >= scrollContainer.scrollWidth / 2) {
                scrollPosition = 0;
            }

            scrollContainer.scrollLeft = scrollPosition;
            animationId = requestAnimationFrame(autoScroll);
        };

        // Start auto-scroll after a small delay
        const timeoutId = setTimeout(() => {
            animationId = requestAnimationFrame(autoScroll);
        }, 1000);

        // Pause on hover
        const handleMouseEnter = () => cancelAnimationFrame(animationId);
        const handleMouseLeave = () => {
            scrollPosition = scrollContainer.scrollLeft;
            animationId = requestAnimationFrame(autoScroll);
        };

        scrollContainer.addEventListener("mouseenter", handleMouseEnter);
        scrollContainer.addEventListener("mouseleave", handleMouseLeave);

        return () => {
            clearTimeout(timeoutId);
            cancelAnimationFrame(animationId);
            scrollContainer.removeEventListener("mouseenter", handleMouseEnter);
            scrollContainer.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    const testimonials = [
        {
            name: "Rahul Sharma",
            role: "Graphic Designer",
            avatar: "🎨",
            content: "Finally, a platform that values freelancers! I've earned more in 2 months here than 6 months on other platforms because I keep 100% of my earnings.",
            rating: 5,
        },
        {
            name: "Priya Patel",
            role: "Video Editor",
            avatar: "🎬",
            content: "The community here is amazing. I've learned so much from other creators and landed 3 clients through networking!",
            rating: 5,
        },
        {
            name: "Amit Kumar",
            role: "Motion Designer",
            avatar: "✨",
            content: "Zero commission is a game-changer. I was losing ₹20k+ monthly on other platforms. ContributeIt changed everything.",
            rating: 5,
        },
        {
            name: "Neha Singh",
            role: "Brand Designer",
            avatar: "💼",
            content: "The pay-when-you-earn model is perfect for beginners. No pressure, just focus on building your skills and portfolio.",
            rating: 5,
        },
    ];

    // Duplicate testimonials for seamless infinite loop
    const duplicatedTestimonials = [...testimonials, ...testimonials];

    return (
        <section className="section bg-gray-50" id="community">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                        Loved by <span className="gradient-text">Freelancers</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Join our growing community of successful creatives
                    </p>
                </motion.div>

                {/* Auto-scrolling Testimonials Carousel */}
                <div
                    ref={scrollRef}
                    className="mt-12 md:mt-16 flex gap-6 overflow-hidden no-scrollbar"
                >
                    {duplicatedTestimonials.map((testimonial, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: (index % 4) * 0.1 }}
                            viewport={{ once: false }}
                            className="flex-shrink-0 w-80 md:w-96 bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow"
                        >
                            <Quote className="text-[#068a1f]/20 mb-4" size={32} />

                            <p className="text-gray-700 leading-relaxed">
                                &ldquo;{testimonial.content}&rdquo;
                            </p>

                            <div className="flex items-center gap-1 mt-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                    <Star
                                        key={i}
                                        className="text-yellow-400 fill-yellow-400"
                                        size={16}
                                    />
                                ))}
                            </div>

                            <div className="mt-4 pt-4 border-t border-gray-100 flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xl">
                                    {testimonial.avatar}
                                </div>
                                <div>
                                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
