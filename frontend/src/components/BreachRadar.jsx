import React, { useState } from 'react';
import { Search, ShieldAlert, CheckCircle, AlertTriangle } from 'lucide-react';

function BreachRadar() {
    const [email, setEmail] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleScan = async (e) => {
        e.preventDefault();
        if (!email) return;

        setLoading(true);
        setResult(null);

        try {
            const response = await fetch('http://localhost:8000/api/breach-check', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email }),
            });
            const data = await response.json();
            setResult(data);
        } catch (error) {
            console.error("Error scanning:", error);
            setResult({ status: 'error', summary: "Failed to connect to server." });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="bg-notion-card border border-notion-border p-8 rounded-xl">
                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-notion-purple/10 rounded-lg">
                        <Search size={24} className="text-notion-purple" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-notion-text">Breach Radar</h2>
                        <p className="text-notion-muted text-sm">Deep Dark Web Search Engine</p>
                    </div>
                </div>

                <form onSubmit={handleScan} className="flex gap-4">
                    <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Enter email address to scan..."
                        className="flex-1 bg-notion-bg border border-notion-border rounded-lg px-4 py-3 text-notion-text focus:outline-none focus:border-notion-purple transition-all text-sm"
                    />
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-notion-text text-notion-bg font-semibold px-6 py-3 rounded-lg hover:bg-gray-200 transition-colors disabled:opacity-50 flex items-center gap-2 text-sm"
                    >
                        {loading ? 'Scanning...' : 'Initiate Scan'}
                    </button>
                </form>
            </div>

            {result && (
                <div className={`p-8 rounded-xl border animate-in fade-in slide-in-from-bottom-4 ${result.status === 'breached' ? 'bg-red-500/5 border-red-500/20' :
                        result.status === 'safe' ? 'bg-green-500/5 border-green-500/20' :
                            'bg-notion-card border-notion-border'
                    }`}>
                    <div className="flex items-center gap-4 mb-4">
                        {result.status === 'breached' ? <ShieldAlert size={32} className="text-red-500" /> :
                            result.status === 'safe' ? <CheckCircle size={32} className="text-green-500" /> :
                                <AlertTriangle size={32} className="text-notion-muted" />}

                        <div>
                            <h3 className={`text-lg font-bold ${result.status === 'breached' ? 'text-red-400' :
                                    result.status === 'safe' ? 'text-green-400' :
                                        'text-notion-text'
                                }`}>
                                {result.status === 'breached' ? 'CRITICAL THREAT DETECTED' :
                                    result.status === 'safe' ? 'NO THREATS FOUND' : 'ERROR'}
                            </h3>
                            <p className="text-notion-muted text-sm">{result.summary}</p>
                        </div>
                    </div>

                    {result.breaches && result.breaches.length > 0 && (
                        <div className="mt-6 grid gap-3">
                            <h4 className="text-xs font-semibold text-notion-muted uppercase tracking-wider">Compromised Databases:</h4>
                            {result.breaches.map((breach, idx) => (
                                <div key={idx} className="bg-notion-bg p-4 rounded-lg border border-notion-border flex justify-between items-center">
                                    <div>
                                        <span className="font-medium text-notion-text text-sm block">{breach.name}</span>
                                        <span className="text-xs text-red-400">Compromised: {breach.data.join(', ')}</span>
                                    </div>
                                    <span className="text-xs text-notion-muted font-mono">{breach.date}</span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
    );
}

export default BreachRadar;
