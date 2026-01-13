"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";

export default function CTA() {
    return (
        <section className="py-20 md:py-32 bg-gradient-to-br from-[#068a1f] via-[#057a1a] to-emerald-600 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
                <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
            </div>

            {/* Bottom gradient blend to footer with blur */}
            <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent via-gray-900/40 to-gray-900 backdrop-blur-sm pointer-events-none" />

            <div className="container-custom relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    className="text-center max-w-3xl mx-auto"
                >
                    <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-full px-4 py-2 mb-6">
                        <Sparkles className="text-white" size={18} />
                        <span className="text-white/90 text-sm font-medium">
                            Join 500+ freelancers already earning
                        </span>
                    </div>

                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
                        Ready to Keep{" "}
                        <span className="underline decoration-white/40 decoration-4 underline-offset-8">
                            100%
                        </span>{" "}
                        of What You Earn?
                    </h2>

                    <p className="mt-6 text-lg md:text-xl text-white/80 max-w-xl mx-auto">
                        Start your free month today. No commission, no hidden fees.
                        Just you and your talent.
                    </p>

                    <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
                        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                            <Link
                                href="/signup"
                                className="inline-flex items-center justify-center gap-2 bg-white text-[#068a1f] px-8 py-4 rounded-xl font-semibold text-lg shadow-xl hover:shadow-2xl transition-shadow"
                            >
                                Get Started Free
                                <ArrowRight size={20} />
                            </Link>
                        </motion.div>
                    </div>

                    <p className="mt-6 text-white/60 text-sm">
                        No credit card required • Cancel anytime
                    </p>
                </motion.div>
            </div>
        </section>
    );
}
