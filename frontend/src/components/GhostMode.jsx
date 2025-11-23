import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Trash2, CheckCircle, AlertTriangle, Search, Lock } from 'lucide-react';
import AICompanion from './AICompanion';

const BROKERS = [
    { id: 1, name: 'Whitepages', risk: 'High', status: 'pending' },
    { id: 2, name: 'Spokeo', risk: 'High', status: 'pending' },
    { id: 3, name: 'BeenVerified', risk: 'Medium', status: 'pending' },
    { id: 4, name: 'Intelius', risk: 'High', status: 'pending' },
    { id: 5, name: 'Radaris', risk: 'Medium', status: 'pending' },
    { id: 6, name: 'PeopleFinder', risk: 'Low', status: 'pending' },
];

const BrokerRow = ({ broker }) => (
    <motion.div
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className={`flex items-center justify-between p-4 rounded-xl border mb-3 transition-colors ${broker.status === 'scanning' ? 'bg-notion-purple/5 border-notion-purple/30' :
                broker.status === 'found' ? 'bg-red-500/5 border-red-500/20' :
                    broker.status === 'removed' ? 'bg-green-500/5 border-green-500/20' :
                        'bg-notion-card border-notion-border'
            }`}
    >
        <div className="flex items-center gap-4">
            <div className={`p-2 rounded-lg ${broker.status === 'removed' ? 'bg-green-500/10 text-green-500' :
                    broker.status === 'found' ? 'bg-red-500/10 text-red-500' :
                        'bg-notion-bg text-notion-muted'
                }`}>
                {broker.status === 'removed' ? <CheckCircle size={18} /> :
                    broker.status === 'found' ? <AlertTriangle size={18} /> :
                        <Search size={18} />}
            </div>
            <div>
                <h4 className="font-medium text-notion-text">{broker.name}</h4>
                <p className="text-xs text-notion-muted">Risk Level: {broker.risk}</p>
            </div>
        </div>

        <div className="flex items-center gap-3">
            {broker.status === 'scanning' && (
                <span className="text-xs text-notion-purple font-mono animate-pulse">Scanning...</span>
            )}
            {broker.status === 'found' && (
                <span className="text-xs text-red-400 font-medium">Profile Found</span>
            )}
            {broker.status === 'removed' && (
                <span className="text-xs text-green-400 font-medium flex items-center gap-1">
                    <Lock size={12} /> Removed
                </span>
            )}
        </div>
    </motion.div>
);

const GhostMode = () => {
    const [brokers, setBrokers] = useState(BROKERS);
    const [isScanning, setIsScanning] = useState(false);
    const [progress, setProgress] = useState(0);
    const [aiState, setAiState] = useState('idle');

    const startScan = async () => {
        setIsScanning(true);
        setAiState('scanning');
        setProgress(0);

        // Reset brokers
        setBrokers(BROKERS.map(b => ({ ...b, status: 'pending' })));

        for (let i = 0; i < brokers.length; i++) {
            // Set current to scanning
            setBrokers(prev => prev.map((b, idx) => idx === i ? { ...b, status: 'scanning' } : b));

            // Simulate scan time
            await new Promise(r => setTimeout(r, 800 + Math.random() * 1000));

            // Randomly find data
            const found = Math.random() > 0.3;

            setBrokers(prev => prev.map((b, idx) => idx === i ? { ...b, status: found ? 'found' : 'removed' } : b));
            setProgress(((i + 1) / brokers.length) * 100);
        }

        setAiState('success');
        setTimeout(() => setAiState('idle'), 3000);
        setIsScanning(false);
    };

    const handleRemoveAll = async () => {
        setAiState('thinking');
        const foundIndices = brokers.map((b, i) => b.status === 'found' ? i : -1).filter(i => i !== -1);

        for (const idx of foundIndices) {
            setBrokers(prev => prev.map((b, i) => i === idx ? { ...b, status: 'scanning' } : b));
            await new Promise(r => setTimeout(r, 600));
            setBrokers(prev => prev.map((b, i) => i === idx ? { ...b, status: 'removed' } : b));
        }
        setAiState('success');
        setTimeout(() => setAiState('idle'), 2000);
    };

    const foundCount = brokers.filter(b => b.status === 'found').length;

    return (
        <div className="max-w-4xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-notion-text mb-2">Ghost Mode</h2>
                    <p className="text-notion-muted">Automated Data Broker Removal Service</p>
                </div>
                <AICompanion state={aiState} size={80} />
            </div>

            {/* Control Panel */}
            <div className="bg-notion-card border border-notion-border p-6 rounded-xl mb-8">
                <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-notion-bg border border-notion-border flex items-center justify-center">
                            <Shield size={32} className={foundCount > 0 ? "text-red-500" : "text-green-500"} />
                        </div>
                        <div>
                            <div className="text-2xl font-bold text-notion-text">
                                {isScanning ? `${Math.round(progress)}% Scanned` :
                                    foundCount > 0 ? `${foundCount} Profiles Exposed` : "You are invisible"}
                            </div>
                            <div className="text-sm text-notion-muted">
                                {isScanning ? "Analyzing public records..." :
                                    foundCount > 0 ? "Action required to remove your data." : "No public records found."}
                            </div>
                        </div>
                    </div>

                    <div className="flex gap-3">
                        {foundCount > 0 && !isScanning && (
                            <motion.button
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                onClick={handleRemoveAll}
                                className="bg-notion-text text-notion-bg px-6 py-3 rounded-lg font-semibold flex items-center gap-2"
                            >
                                <Trash2 size={18} />
                                Remove All ({foundCount})
                            </motion.button>
                        )}
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={startScan}
                            disabled={isScanning}
                            className={`px-6 py-3 rounded-lg font-semibold flex items-center gap-2 border ${isScanning ? 'bg-notion-bg text-notion-muted border-notion-border' :
                                    foundCount > 0 ? 'bg-notion-bg text-notion-text border-notion-border hover:bg-notion-card' :
                                        'bg-notion-purple text-white border-transparent hover:bg-purple-600'
                                }`}
                        >
                            {isScanning ? 'Scanning...' : 'Start Scan'}
                        </motion.button>
                    </div>
                </div>

                {/* Progress Bar */}
                {isScanning && (
                    <div className="h-1 bg-notion-bg rounded-full overflow-hidden">
                        <motion.div
                            className="h-full bg-notion-purple"
                            initial={{ width: 0 }}
                            animate={{ width: `${progress}%` }}
                            transition={{ ease: "linear" }}
                        />
                    </div>
                )}
            </div>

            {/* Broker List */}
            <div className="space-y-2">
                <AnimatePresence>
                    {brokers.map(broker => (
                        <BrokerRow key={broker.id} broker={broker} />
                    ))}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default GhostMode;
