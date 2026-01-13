"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import gsap from "gsap";

export default function Hero() {
    const heroRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.from(".hero-title", {
                opacity: 0,
                y: 50,
                duration: 0.8,
                ease: "power3.out",
            });

            gsap.from(".hero-subtitle", {
                opacity: 0,
                y: 30,
                duration: 0.8,
                delay: 0.2,
                ease: "power3.out",
            });

            gsap.from(".hero-cta", {
                opacity: 0,
                y: 20,
                duration: 0.6,
                delay: 0.4,
                stagger: 0.1,
                ease: "power3.out",
            });

            gsap.from(".hero-tags", {
                opacity: 0,
                y: 20,
                duration: 0.6,
                delay: 0.6,
                ease: "power3.out",
            });

            gsap.from(".hero-visual", {
                opacity: 0,
                scale: 0.9,
                duration: 1,
                delay: 0.3,
                ease: "power3.out",
            });
        }, heroRef);

        return () => ctx.revert();
    }, []);

    const categories = [
        "Graphic Design",
        "Video Editing",
        "More coming soon",
    ];

    return (
        <section
            ref={heroRef}
            className="min-h-screen flex items-center pt-20 pb-12 md:pb-0 overflow-hidden"
        >
            <div className="container-custom">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    {/* Left Content */}
                    <div className="max-w-xl">
                        <h1 className="hero-title text-4xl md:text-5xl lg:text-6xl font-extrabold text-gray-900 leading-tight">
                            Keep{" "}
                            <span className="gradient-text">100%</span>{" "}
                            of What You Earn.
                        </h1>

                        <p className="hero-subtitle mt-6 text-lg md:text-xl text-gray-600 leading-relaxed">
                            A platform where freelancers pay only when they succeed.{" "}
                            <span className="font-semibold text-gray-900">Zero commission. Ever.</span>
                        </p>

                        <div className="hero-cta mt-8 flex flex-col sm:flex-row gap-4">
                            <Link href="/signup" className="btn-primary flex items-center justify-center gap-2 text-base">
                                Get Started Free
                                <ArrowRight size={18} />
                            </Link>
                            <Link href="#how-it-works" className="btn-secondary flex items-center justify-center gap-2 text-base">
                                See How It Works
                            </Link>
                        </div>

                        <div className="hero-tags mt-8 flex flex-wrap gap-3">
                            {categories.map((cat, index) => (
                                <span
                                    key={cat}
                                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-medium ${index < 2
                                            ? "bg-[#E8F5E9] text-[#068a1f]"
                                            : "bg-gray-100 text-gray-500"
                                        }`}
                                >
                                    {index < 2 && <Check size={14} className="text-[#068a1f]" />}
                                    {cat}
                                </span>
                            ))}
                        </div>
                    </div>

                    {/* Right Visual */}
                    <div className="hero-visual relative">
                        <div className="relative w-full aspect-square max-w-lg mx-auto">
                            {/* Animated Background */}
                            <div className="absolute inset-0 bg-gradient-to-br from-[#068a1f]/10 via-transparent to-emerald-100/50 rounded-3xl animate-pulse" />

                            {/* Floating Cards */}
                            <motion.div
                                animate={{
                                    y: [0, -10, 0],
                                }}
                                transition={{
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute top-8 right-8 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-[#E8F5E9] rounded-full flex items-center justify-center">
                                        <span className="text-[#068a1f] font-bold">₹</span>
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Earnings</p>
                                        <p className="font-bold text-gray-900">₹1,00,000</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{
                                    y: [0, 10, 0],
                                }}
                                transition={{
                                    duration: 5,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute bottom-12 left-4 bg-white rounded-2xl shadow-xl p-4 border border-gray-100"
                            >
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-[#068a1f] rounded-full flex items-center justify-center">
                                        <Check className="text-white" size={20} />
                                    </div>
                                    <div>
                                        <p className="text-xs text-gray-500">Commission</p>
                                        <p className="font-bold text-[#068a1f]">₹0</p>
                                    </div>
                                </div>
                            </motion.div>

                            <motion.div
                                animate={{
                                    y: [0, -8, 0],
                                    x: [0, 5, 0],
                                }}
                                transition={{
                                    duration: 6,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className="absolute top-1/3 left-1/4 bg-gradient-to-br from-[#068a1f] to-emerald-500 rounded-2xl shadow-xl p-6 text-white"
                            >
                                <p className="text-lg font-bold">0% Fee</p>
                                <p className="text-sm opacity-80">On all earnings</p>
                            </motion.div>

                            {/* Central Illustration */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-48 h-48 md:w-64 md:h-64 rounded-full bg-gradient-to-br from-[#068a1f]/20 to-emerald-100 flex items-center justify-center">
                                    <div className="w-32 h-32 md:w-44 md:h-44 rounded-full bg-white shadow-lg flex items-center justify-center">
                                        <span className="text-5xl md:text-6xl">🎨</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
