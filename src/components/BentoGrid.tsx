"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Briefcase, Mail, FileText, Hand } from 'lucide-react';
import Image from 'next/image';

import WorldMap from "./WorldMap";
import NameMarquee from "./NameMarquee";

interface NavItem {
    id: string;
    icon: React.ReactNode;
    label: string;
    sub: string;
    img: string | null;
}

export default function BentoGrid() {
    const [time, setTime] = useState<string>("");
    const [hoveredItem, setHoveredItem] = useState<string | null>(null);

    useEffect(() => {
        const timer = setInterval(() => {
            const now = new Date();
            setTime(now.toLocaleTimeString([], {
                hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: true
            }));
        }, 1000);
        return () => clearInterval(timer);
    }, []);

    const navItems: NavItem[] = [
        { id: "home", icon: <Home size={18} />, label: "Home", sub: `Home sweet homepage -\naka, where I show you what I do...`, img: "/images/home-preview.jpg" },
        { id: "works", icon: <Briefcase size={18} />, label: "Works", sub: "where I keep the evidences of all the\n“Oh daaamns!” I’ve received", img: "/images/works-preview.jpg" },
        { id: "contact", icon: <Mail size={18} />, label: "Contact", sub: "you’ve come all the way..\nmight as well drop a Hey!", img: "/images/contact-preview.jpg" },
        { id: "resume", icon: <FileText size={18} />, label: "My résumé, your move", sub: "A Scroll through what I’ve done,\nand maybe why we should work together", img: null },
    ];

    return (
        <div className="bg-black min-h-screen text-white font-sans p-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-4 items-start">

                {/* --- LEFT SIDEBAR (STICKY) --- */}
                {/* This section stays in place when you scroll */}
                <aside className="md:col-span-3 flex flex-col gap-4 md:sticky md:top-6">
                    {/* Larger Map Section */}
                    <div className="bg-[#111] rounded-[2.5rem] border border-white/5 overflow-hidden h-[380px] flex flex-col relative">
                        <div className="p-6 border-b border-white/5 bg-[#111] z-10">
                            <span className="absolute top-4 right-8 text-red-500 text-[9px] uppercase font-bold tracking-widest">time section</span>
                            <h2 className="text-3xl font-light tabular-nums">{time}</h2>
                            <p className="text-gray-400 text-sm italic">Let&apos;s work together</p>
                        </div>
                        <div className="flex-1 relative bg-black/40">
                            <WorldMap />
                        </div>
                    </div>

                    {/* Navigation Items */}
                    <nav className="bg-[#111] p-3 rounded-[2.5rem] border border-white/5 flex flex-col gap-1">
                        {navItems.map((item) => (
                            <div
                                key={item.id}
                                onMouseEnter={() => setHoveredItem(item.id)}
                                onMouseLeave={() => setHoveredItem(null)}
                                className="flex items-start gap-3 p-3 hover:bg-white/5 rounded-2xl transition-all cursor-pointer group"
                            >
                                <div className="relative w-10 h-10 flex-shrink-0 bg-white/10 rounded-xl overflow-hidden flex items-center justify-center">
                                    <AnimatePresence mode="wait">
                                        {hoveredItem === item.id && item.img ? (
                                            <motion.div key="img" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="absolute inset-0">
                                                <Image src={item.img} alt="" fill className="object-cover" />
                                            </motion.div>
                                        ) : (
                                            <div className="text-gray-300 group-hover:text-white">{item.icon}</div>
                                        )}
                                    </AnimatePresence>
                                </div>
                                <div className="min-w-0">
                                    <p className="font-semibold text-xs leading-tight">{item.label}</p>
                                    <p className="text-[9px] text-gray-500 whitespace-pre-line leading-normal mt-1">{item.sub}</p>
                                </div>
                            </div>
                        ))}
                    </nav>
                </aside>

                {/* --- MAIN CONTENT (SCROLLABLE) --- */}
                <main className="md:col-span-9 grid grid-cols-1 md:grid-cols-9 gap-4">

                    {/* Middle Column: Name & About */}
                    <div className="md:col-span-4 flex flex-col gap-4">
                        <div className="h-[240px] bg-[#111] rounded-[2.5rem] border border-white/5 overflow-hidden relative">
                            <NameMarquee />
                        </div>

                        <div className="bg-[#111] p-8 rounded-[2.5rem] border border-white/5 flex-1 min-h-[300px] flex flex-col justify-center relative">
                            <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-6">
                                <Hand size={24} className="text-gray-300" />
                            </div>
                            <h3 className="text-3xl font-bold mb-4 tracking-tight">Hi, I&apos;m Tanaaz!</h3>
                            <p className="text-sm text-gray-400 leading-relaxed font-light">
                                As a UX/UI Designer, I build intuitive digital experiences across industries. Clean, functional, and user-friendly. My mom says it’s groundbreaking.
                            </p>
                            <span className="absolute bottom-6 right-8 text-red-500 text-[9px] uppercase font-bold tracking-widest">about card</span>
                        </div>
                    </div>

                    {/* Right Column: Hero Image & Status */}
                    <div className="md:col-span-5 flex flex-col gap-4">
                        {/* Much Larger Image Card */}
                        <div className="rounded-[2.5rem] overflow-hidden border border-white/5 relative h-[560px]">
                            <Image
                                src="/images/hero-bg.jpg"
                                alt="Workstation"
                                fill
                                className="object-cover object-top hover:scale-105 transition-transform duration-700"
                                priority
                            />
                            <span className="absolute bottom-6 left-8 text-red-500 text-[9px] uppercase font-bold tracking-widest bg-black/40 px-3 py-1 rounded-full">image card</span>
                        </div>

                        <div className="bg-[#111] p-8 rounded-[2.5rem] border border-white/5 flex items-center gap-4">
                            <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
                                </span>
                            </div>
                            <h3 className="text-3xl font-bold tracking-tight">Open to work</h3>
                        </div>
                    </div>

                    {/* Extra Sections to demonstrate scrolling */}
                    <div className="md:col-span-9 h-[400px] bg-[#111] rounded-[2.5rem] border border-white/5 flex items-center justify-center">
                        <span className="text-red-500 text-[9px] uppercase font-bold tracking-widest">carousel card</span>
                    </div>

                    <div className="md:col-span-9 h-[400px] bg-[#111] rounded-[2.5rem] border border-white/5 flex items-center justify-center">
                        <span className="text-red-500 text-[9px] uppercase font-bold tracking-widest">extra project gallery</span>
                    </div>
                </main>
            </div>
        </div>
    );
}