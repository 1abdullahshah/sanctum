import React from 'react';
import { motion } from 'framer-motion';

const AICompanion = ({ state = 'idle', size = 64, className = '' }) => {
    // Abstract "Core" Animation - No Faces, Pure Tech

    const coreVariants = {
        idle: {
            scale: [1, 1.05, 1],
            opacity: [0.8, 1, 0.8],
            boxShadow: ["0 0 10px rgba(168,85,247,0.3)", "0 0 20px rgba(168,85,247,0.6)", "0 0 10px rgba(168,85,247,0.3)"],
            transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
        },
        thinking: {
            scale: [1, 0.9, 1.1, 1],
            rotate: [0, 90, 180, 270, 360],
            transition: { duration: 2, repeat: Infinity, ease: "linear" }
        },
        scanning: {
            scale: [1, 1.2, 0.8, 1],
            transition: { duration: 0.5, repeat: Infinity }
        },
        success: {
            scale: 1.2,
            boxShadow: "0 0 30px rgba(34,197,94,0.6)",
            transition: { type: "spring", stiffness: 200 }
        }
    };

    const ringVariants = {
        idle: {
            rotate: 360,
            transition: { duration: 20, repeat: Infinity, ease: "linear" }
        },
        thinking: {
            rotate: -360,
            scale: [1, 1.1, 1],
            transition: { rotate: { duration: 2, repeat: Infinity, ease: "linear" }, scale: { duration: 1, repeat: Infinity } }
        }
    };

    return (
        <div className={`relative flex items-center justify-center ${className}`} style={{ width: size, height: size }}>
            {/* Outer Tech Ring */}
            <motion.div
                className="absolute inset-0 border border-notion-border rounded-full opacity-50"
                variants={ringVariants}
                animate={state}
                style={{ borderStyle: 'dashed', borderWidth: '1px' }}
            />

            {/* Inner Tech Ring */}
            <motion.div
                className="absolute inset-2 border border-notion-purple/30 rounded-full"
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                style={{ borderTopColor: 'transparent', borderBottomColor: 'transparent' }}
            />

            {/* The Core */}
            <motion.div
                className={`w-1/2 h-1/2 rounded-full ${state === 'success' ? 'bg-green-500' :
                        state === 'scanning' ? 'bg-notion-blue' :
                            'bg-notion-purple'
                    }`}
                variants={coreVariants}
                animate={state}
            />

            {/* Data Particles */}
            {(state === 'thinking' || state === 'scanning') && (
                <div className="absolute inset-0 animate-spin-slow">
                    <div className="absolute top-0 left-1/2 w-1 h-1 bg-white rounded-full"></div>
                    <div className="absolute bottom-0 left-1/2 w-1 h-1 bg-white rounded-full"></div>
                </div>
            )}
        </div>
    );
};

export default AICompanion;
