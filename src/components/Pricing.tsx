"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Check, Gift, Shield, Zap } from "lucide-react";
import { motion } from "framer-motion";

gsap.registerPlugin(ScrollTrigger);

export default function Pricing() {
    const sectionRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".pricing-title", {
                scrollTrigger: {
                    trigger: ".pricing-title",
                    start: "top 80%",
                },
                opacity: 0,
                y: 40,
                duration: 0.8,
                ease: "power3.out",
            });

            gsap.from(".pricing-card", {
                scrollTrigger: {
                    trigger: ".pricing-card",
                    start: "top 75%",
                },
                opacity: 0,
                y: 60,
                scale: 0.95,
                duration: 0.8,
                ease: "power3.out",
            });

            gsap.from(".pricing-feature", {
                scrollTrigger: {
                    trigger: ".pricing-features",
                    start: "top 80%",
                },
                opacity: 0,
                x: -20,
                duration: 0.5,
                stagger: 0.1,
                ease: "power3.out",
            });
        }, sectionRef);

        return () => ctx.revert();
    }, []);

    const features = [
        "Unlimited portfolio uploads",
        "Direct client messaging",
        "Community access & networking",
        "Project management tools",
        "Analytics dashboard",
        "0% commission on earnings - FOREVER",
    ];

    const guarantees = [
        { icon: Shield, text: "Secure payments" },
        { icon: Zap, text: "Instant payouts" },
        { icon: Gift, text: "Cancel anytime" },
    ];

    return (
        <section ref={sectionRef} className="section" id="pricing">
            <div className="container-custom">
                <div className="text-center max-w-2xl mx-auto">
                    <h2 className="pricing-title text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                        Simple, <span className="gradient-text">Success-Based</span> Pricing
                    </h2>
                    <p className="pricing-title mt-4 text-lg text-gray-600">
                        Pay only when you succeed. If you don&apos;t earn, you don&apos;t pay.
                    </p>
                </div>

                <div className="mt-12 md:mt-16 flex justify-center">
                    <motion.div
                        whileHover={{ y: -5 }}
                        className="pricing-card relative bg-white rounded-3xl shadow-xl border-2 border-[#068a1f] overflow-hidden max-w-md w-full"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-[#068a1f] to-emerald-500 p-6 text-white text-center">
                            <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-4 py-1.5 mb-4">
                                <Gift size={16} />
                                <span className="text-sm font-medium">First Month FREE</span>
                            </div>
                            <h3 className="text-2xl font-bold">Freelancer Pro</h3>
                        </div>

                        {/* Pricing */}
                        <div className="p-8 text-center border-b border-gray-100">
                            <div className="flex items-baseline justify-center gap-1">
                                <span className="text-5xl font-bold text-gray-900">₹499</span>
                                <span className="text-gray-500">/month</span>
                            </div>
                            <div className="mt-4 inline-flex items-center gap-2 bg-[#E8F5E9] rounded-full px-4 py-2">
                                <Check className="text-[#068a1f]" size={16} />
                                <span className="text-sm font-medium text-[#068a1f]">
                                    Charged only if you earn more than ₹499
                                </span>
                            </div>
                            <p className="mt-4 text-gray-600 text-sm">
                                If your earnings are less than ₹499 this month,<br />
                                <span className="font-semibold text-gray-900">you pay nothing!</span>
                            </p>
                        </div>

                        {/* Features */}
                        <div className="pricing-features p-8">
                            <ul className="space-y-4">
                                {features.map((feature, index) => (
                                    <li key={index} className="pricing-feature flex items-start gap-3">
                                        <div className="w-5 h-5 rounded-full bg-[#E8F5E9] flex items-center justify-center flex-shrink-0 mt-0.5">
                                            <Check className="text-[#068a1f]" size={12} />
                                        </div>
                                        <span className={`text-gray-700 ${index === features.length - 1 ? 'font-bold text-[#068a1f]' : ''}`}>
                                            {feature}
                                        </span>
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="/signup"
                                className="mt-8 w-full btn-primary flex items-center justify-center gap-2 text-lg py-4"
                            >
                                Start Free Trial
                            </Link>

                            <p className="mt-4 text-center text-sm text-gray-500">
                                No credit card required
                            </p>
                        </div>

                        {/* Guarantees */}
                        <div className="px-8 pb-8">
                            <div className="flex justify-center gap-6 pt-6 border-t border-gray-100">
                                {guarantees.map((item) => (
                                    <div key={item.text} className="flex items-center gap-2 text-gray-500 text-sm">
                                        <item.icon size={16} />
                                        <span>{item.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Quote */}
                <p className="mt-12 text-center text-xl md:text-2xl font-medium text-gray-700">
                    &ldquo;If you don&apos;t win, we don&apos;t charge.&rdquo;
                </p>
            </div>
        </section>
    );
}
