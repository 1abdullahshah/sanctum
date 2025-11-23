import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, ChevronRight, Check } from 'lucide-react';
import AICompanion from './AICompanion';

const STEPS = [
    {
        title: "Welcome to Sanctum",
        desc: "Your personal digital fortress. We monitor, detect, and neutralize threats to your privacy.",
        icon: <Shield size={48} className="text-notion-purple" />
    },
    {
        title: "Breach Radar",
        desc: "We continuously scan the dark web for your leaked passwords and emails.",
        icon: <div className="text-4xl">🕵️‍♂️</div>
    },
    {
        title: "Ghost Mode",
        desc: "Automatically remove your personal info from data brokers like Spokeo and Whitepages.",
        icon: <div className="text-4xl">👻</div>
    }
];

const Onboarding = ({ onComplete }) => {
    const [step, setStep] = useState(0);

    const handleNext = () => {
        if (step < STEPS.length - 1) {
            setStep(step + 1);
        } else {
            onComplete();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-notion-card border border-notion-border w-full max-w-md rounded-2xl p-8 relative overflow-hidden shadow-2xl"
            >
                {/* Background Gradient */}
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-notion-purple to-notion-blue" />

                <div className="flex flex-col items-center text-center mb-8">
                    <div className="mb-6 relative">
                        {step === 0 ? <AICompanion state="idle" size={80} /> :
                            <motion.div
                                key={step}
                                initial={{ scale: 0, rotate: -180 }}
                                animate={{ scale: 1, rotate: 0 }}
                                className="w-20 h-20 bg-notion-bg rounded-full flex items-center justify-center border border-notion-border"
                            >
                                {STEPS[step].icon}
                            </motion.div>
                        }
                    </div>

                    <AnimatePresence mode="wait">
                        <motion.div
                            key={step}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.2 }}
                        >
                            <h2 className="text-2xl font-bold text-white mb-2">{STEPS[step].title}</h2>
                            <p className="text-notion-muted">{STEPS[step].desc}</p>
                        </motion.div>
                    </AnimatePresence>
                </div>

                <div className="flex items-center justify-between mt-8">
                    <div className="flex gap-1">
                        {STEPS.map((_, i) => (
                            <div
                                key={i}
                                className={`w-2 h-2 rounded-full transition-colors ${i === step ? 'bg-notion-purple' : 'bg-notion-border'}`}
                            />
                        ))}
                    </div>

                    <button
                        onClick={handleNext}
                        className="bg-notion-text text-notion-bg px-6 py-2 rounded-lg font-semibold flex items-center gap-2 hover:bg-gray-200 transition-colors"
                    >
                        {step === STEPS.length - 1 ? 'Get Started' : 'Next'}
                        {step === STEPS.length - 1 ? <Check size={16} /> : <ChevronRight size={16} />}
                    </button>
                </div>
            </motion.div>
        </div>
    );
};

export default Onboarding;
