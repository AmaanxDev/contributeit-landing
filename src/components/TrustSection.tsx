"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, Check } from "lucide-react";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function TrustSection() {
    const sectionRef = useRef<HTMLDivElement>(null);

    const otherPlatforms = [
        { text: "20% commission on earnings", bad: true },
        { text: "Pay even when you don't work", bad: true },
        { text: "Hidden platform fees", bad: true },
        { text: "Complex payout rules", bad: true },
    ];

    const contributeIt = [
        { text: "0% commission - forever", good: true },
        { text: "Pay only when you earn", good: true },
        { text: "Transparent pricing", good: true },
        { text: "Instant payouts", good: true },
    ];

    return (
        <section ref={sectionRef} className="section bg-gray-50" id="about">
            <div className="container-custom">
                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-3xl md:text-4xl lg:text-5xl font-bold text-center text-gray-900"
                >
                    Why Freelancers{" "}
                    <span className="gradient-text">Choose Us</span>
                </motion.h2>

                <div className="mt-12 md:mt-16 grid md:grid-cols-2 gap-6 md:gap-8 max-w-4xl mx-auto">
                    {/* Other Platforms */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: false, margin: "-50px" }}
                        transition={{ duration: 0.5 }}
                        className="bg-white rounded-2xl p-6 md:p-8 border border-gray-200 shadow-sm"
                    >
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                                <X className="text-red-500" size={20} />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-700">Other Platforms</h3>
                        </div>

                        <ul className="space-y-4">
                            {otherPlatforms.map((item, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: false }}
                                    transition={{ delay: index * 0.1 }}
                                    className="flex items-start gap-3"
                                >
                                    <div className="w-5 h-5 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <X className="text-red-500" size={12} />
                                    </div>
                                    <span className="text-gray-600">{item.text}</span>
                                </motion.li>
                            ))}
                        </ul>

                        <div className="mt-8 p-4 bg-red-50 rounded-xl">
                            <p className="text-sm text-gray-600">You earn <span className="font-bold">₹1,00,000</span></p>
                            <p className="text-lg font-bold text-red-600 mt-1">You get ₹80,000 (-20%)</p>
                        </div>
                    </motion.div>

                    {/* ContributeIt */}
                    <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-50px" }}
                        transition={{ duration: 0.5, delay: 0.1 }}
                        className="bg-white rounded-2xl p-6 md:p-8 border-2 border-[#068a1f] shadow-lg relative overflow-hidden"
                    >
                        <div className="absolute top-4 right-4 bg-[#068a1f] text-white text-xs font-bold px-3 py-1 rounded-full">
                            RECOMMENDED
                        </div>

                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-10 rounded-full bg-[#E8F5E9] flex items-center justify-center">
                                <Check className="text-[#068a1f]" size={20} />
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900">ContributeIt</h3>
                        </div>

                        <ul className="space-y-4">
                            {contributeIt.map((item, index) => (
                                <motion.li
                                    key={index}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: false }}
                                    transition={{ delay: 0.2 + index * 0.1 }}
                                    className="flex items-start gap-3"
                                >
                                    <div className="w-5 h-5 rounded-full bg-[#E8F5E9] flex items-center justify-center flex-shrink-0 mt-0.5">
                                        <Check className="text-[#068a1f]" size={12} />
                                    </div>
                                    <span className="text-gray-900 font-medium">{item.text}</span>
                                </motion.li>
                            ))}
                        </ul>

                        <div className="mt-8 p-4 bg-[#E8F5E9] rounded-xl">
                            <p className="text-sm text-gray-600">You earn <span className="font-bold">₹1,00,000</span></p>
                            <p className="text-lg font-bold text-[#068a1f] mt-1">You get ₹1,00,000 (100%) ✓</p>
                        </div>
                    </motion.div>
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false }}
                    transition={{ delay: 0.3 }}
                    className="mt-12 md:mt-16 flex flex-wrap justify-center gap-8 md:gap-16"
                >
                    <div className="text-center">
                        <p className="text-3xl md:text-4xl font-bold text-[#068a1f]">500+</p>
                        <p className="text-gray-600 mt-1">Freelancers</p>
                    </div>
                    <div className="text-center">
                        <p className="text-3xl md:text-4xl font-bold text-[#068a1f]">₹10L+</p>
                        <p className="text-gray-600 mt-1">Earned</p>
                    </div>
                    <div className="text-center">
                        <p className="text-3xl md:text-4xl font-bold text-[#068a1f]">50+</p>
                        <p className="text-gray-600 mt-1">Happy Clients</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
