"use client";

import { motion } from "framer-motion";
import { UserPlus, Search, Wallet } from "lucide-react";

export default function HowItWorks() {
    const steps = [
        {
            number: "01",
            icon: UserPlus,
            title: "Create Your Profile",
            description: "Build a stunning portfolio showcasing your best work. Add your skills, experience, and set your rates.",
        },
        {
            number: "02",
            icon: Search,
            title: "Get Discovered",
            description: "Clients find you through our marketplace. Apply to projects or let clients come to you.",
        },
        {
            number: "03",
            icon: Wallet,
            title: "Earn 100%",
            description: "Complete projects and keep every rupee you earn. No commission cuts, just a simple subscription.",
        },
    ];

    return (
        <section className="section" id="how-it-works">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900">
                        How It <span className="gradient-text">Works</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-600">
                        Start earning in three simple steps
                    </p>
                </motion.div>

                <div className="mt-12 md:mt-16 relative">
                    {/* Connector Lines (Desktop) */}
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: false }}
                        transition={{ duration: 0.8, delay: 0.5 }}
                        className="hidden md:block absolute top-24 left-1/2 -translate-x-1/2 w-2/3 h-0.5 bg-gradient-to-r from-[#068a1f] via-[#068a1f] to-[#068a1f] origin-left"
                    />

                    <div className="grid md:grid-cols-3 gap-8 md:gap-12">
                        {steps.map((step, index) => (
                            <motion.div
                                key={step.number}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: false, margin: "-50px" }}
                                transition={{ duration: 0.5, delay: index * 0.15 }}
                                className="relative"
                            >
                                <div className="flex flex-col items-center text-center">
                                    {/* Step Number */}
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: false }}
                                        transition={{ duration: 0.4, delay: 0.3 + index * 0.15, type: "spring" }}
                                        className="relative"
                                    >
                                        <div className="w-20 h-20 rounded-full bg-[#E8F5E9] flex items-center justify-center relative z-10">
                                            <step.icon className="text-[#068a1f]" size={32} />
                                        </div>
                                        <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-[#068a1f] text-white text-sm font-bold flex items-center justify-center z-20">
                                            {index + 1}
                                        </span>
                                    </motion.div>

                                    {/* Content */}
                                    <h3 className="mt-6 text-xl font-bold text-gray-900">
                                        {step.title}
                                    </h3>
                                    <p className="mt-3 text-gray-600 leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
