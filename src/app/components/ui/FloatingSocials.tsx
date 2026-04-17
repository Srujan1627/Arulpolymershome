import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, Facebook, Linkedin, Twitter, ChevronLeft, ChevronRight } from 'lucide-react';

export function FloatingSocials() {
    const [isOpen, setIsOpen] = useState(false);

    const socials = [
        { icon: <Phone size={18} />, label: "Call", href: "tel:+919994555845" },
        { icon: <Mail size={18} />, label: "Email", href: "mailto:bdh@arulpolymers.com" },
        { icon: <Facebook size={18} />, label: "Facebook", href: "https://www.facebook.com/people/Arul-Polymers/100069847757821/" },
        { icon: <Twitter size={18} />, label: "X", href: "https://x.com/arulpolymers" },
        { icon: <Linkedin size={18} />, label: "LinkedIn", href: "https://www.linkedin.com/company/arul-group-/" },
    ];

    return (
        <div className="fixed right-0 top-1/2 -translate-y-1/2 z-[100] flex flex-row-reverse items-center origin-right scale-95 md:scale-100">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className={`
                    relative z-[101]
                    py-8 px-3 flex flex-col items-center justify-center transition-all duration-500
                    bg-gradient-to-br from-[#00f0ff] to-[#0055ff] shadow-[0_0_20px_rgba(0,240,255,0.4)]
                    text-[#030617] rounded-l-2xl border border-white/20 border-r-0
                    hover:pl-6 active:scale-95
                `}
            >
                <div className="flex flex-col items-center gap-4">
                    <motion.div
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.4, ease: "anticipate" }}
                    >
                        <ChevronLeft size={14} />
                    </motion.div>
                    
                    <span className="[writing-mode:vertical-rl] text-[9px] font-bt-bold tracking-[0.4em] uppercase select-none">
                        {isOpen ? 'CLOSE' : 'CONNECT'}
                    </span>
                </div>
            </button>

            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ x: 20, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: 20, opacity: 0 }}
                        transition={{ type: "spring", damping: 25, stiffness: 200 }}
                        className="bg-[#050505]/90 backdrop-blur-3xl p-2 rounded-l-2xl shadow-[-15px_0_40px_-5px_rgba(0,240,255,0.15)] border border-r-0 border-[#00f0ff]/20 flex flex-col gap-2 z-[99]"
                    >
                        {socials.map((item, i) => (
                            <motion.a 
                                key={i} 
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                initial={{ scale: 0, x: 10 }}
                                animate={{ scale: 1, x: 0 }}
                                transition={{ delay: i * 0.05, type: "spring" }}
                                whileHover={{ scale: 1.1, x: -5, backgroundColor: '#00f0ff', color: '#030617', boxShadow: '0 0 15px rgba(0,240,255,0.4)' }}
                                className="w-11 h-11 flex items-center justify-center rounded-xl bg-white/5 text-slate-300 transition-all border border-white/5 shadow-sm hover:border-[#00f0ff]/50"
                                title={item.label}
                            >
                                {item.icon}
                            </motion.a>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
