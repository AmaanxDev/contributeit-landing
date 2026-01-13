"use client";

import { motion } from "framer-motion";
import { Palette, Video, Sparkles } from "lucide-react";

export default function Categories() {
    const categories = [
        {
            icon: Palette,
            name: "Graphic Design",
            description: "Logos, branding, social media graphics, print design, UI/UX, and more.",
            skills: ["Logo Design", "Brand Identity", "Social Media", "Print Design"],
            active: true,
            projects: "500+",
        },
        {
            icon: Video,
            name: "Video Editing",
            description: "YouTube videos, ads, reels, documentaries, motion graphics, and more.",
            skills: ["YouTube Videos", "Ad Films", "Reels & Shorts", "Motion Graphics"],
            active: true,
            projects: "300+",
        },
        {
            icon: Sparkles,
            name: "More Coming Soon",
            description: "Web development, content writing, marketing, and many more categories.",
            skills: ["Web Development", "Content Writing", "Marketing", "And More"],
            active: false,
            projects: "—",
        },
    ];

    return (
        <section className="section bg-gradient-to-b from-gray-900 to-gray-800" id="marketplace">
            <div className="container-custom">
                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: false, margin: "-100px" }}
                    transition={{ duration: 0.6 }}
                    className="text-center max-w-2xl mx-auto"
                >
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
                        Browse by <span className="text-[#10B981]">Category</span>
                    </h2>
                    <p className="mt-4 text-lg text-gray-400">
                        Find the perfect talent for your creative projects
                    </p>
                </motion.div>

                <div className="mt-12 md:mt-16 grid md:grid-cols-3 gap-6 md:gap-8">
                    {categories.map((cat, index) => (
                        <motion.div
                            key={cat.name}
                            initial={{ opacity: 0, y: 50, scale: 0.95 }}
                            whileInView={{ opacity: 1, y: 0, scale: 1 }}
                            viewport={{ once: false, margin: "-50px" }}
                            transition={{ duration: 0.5, delay: index * 0.15 }}
                            className={`group relative bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 md:p-8 border transition-all duration-300 ${cat.active
                                ? "border-gray-700 hover:border-[#068a1f] cursor-pointer"
                                : "border-gray-700/50 opacity-60"
                                }`}
                        >
                            {cat.active && (
                                <div className="absolute top-4 right-4 px-3 py-1 bg-[#068a1f] text-white text-xs font-bold rounded-full">
                                    ACTIVE
                                </div>
                            )}

                            <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${cat.active ? "bg-[#068a1f]" : "bg-gray-700"
                                }`}>
                                <cat.icon className="text-white" size={28} />
                            </div>

                            <h3 className="text-xl font-bold text-white mb-2">{cat.name}</h3>
                            <p className="text-gray-400 text-sm mb-6">{cat.description}</p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {cat.skills.map((skill) => (
                                    <span
                                        key={skill}
                                        className={`px-3 py-1 rounded-full text-xs font-medium ${cat.active
                                            ? "bg-gray-700 text-gray-300"
                                            : "bg-gray-800 text-gray-500"
                                            }`}
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>

                            <div className="pt-4 border-t border-gray-700">
                                <div className="flex items-center justify-between">
                                    <span className="text-gray-400 text-sm">Projects</span>
                                    <span className={`font-bold ${cat.active ? "text-[#10B981]" : "text-gray-500"}`}>
                                        {cat.projects}
                                    </span>
                                </div>
                            </div>

                            {cat.active && (
                                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#068a1f]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
