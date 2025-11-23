import React, { useState } from 'react';
import { Link as LinkIcon, Shield, AlertOctagon, CheckCircle, Search, ExternalLink } from 'lucide-react';

const PhishingAssassin = () => {
    const [url, setUrl] = useState('');
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState(null);

    const handleScan = async (e) => {
        e.preventDefault();
        if (!url) return;

        setLoading(true);
        setResult(null);

        try {
            const response = await fetch('http://localhost:8000/api/phishing-check', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ url }),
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
        <div className="max-w-4xl mx-auto space-y-8">
            {/* Header Section */}
            <div className="bg-notion-card border border-notion-border p-8 rounded-xl">
                <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-notion-purple/10 rounded-lg">
                        <LinkIcon size={24} className="text-notion-purple" />
                    </div>
                    <div>
                        <h2 className="text-xl font-bold text-notion-text">Phishing Assassin</h2>
                        <p className="text-notion-muted text-sm">Real-time Malicious URL Scanner</p>
                    </div>
                </div>

                <form onSubmit={handleScan} className="flex gap-4">
                    <div className="flex-1 relative">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-notion-muted" size={16} />
                        <input
                            type="text"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="Paste suspicious link here (e.g., http://login-secure-bank.com)..."
                            className="w-full bg-notion-bg border border-notion-border rounded-lg pl-10 pr-6 py-3 text-notion-text focus:outline-none focus:border-notion-purple transition-all text-sm font-mono"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-notion-purple hover:bg-purple-600 text-white font-semibold px-6 py-3 rounded-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 text-sm shadow-lg shadow-purple-900/20"
                    >
                        {loading ? (
                            <span className="flex items-center gap-2">
                                <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                Scanning...
                            </span>
                        ) : (
                            <>
                                <Shield size={16} />
                                Analyze Link
                            </>
                        )}
                    </button>
                </form>
            </div>

            {/* Results Section */}
            {result && (
                <div className={`p-8 rounded-xl border animate-in fade-in slide-in-from-bottom-4 ${result.status === 'malicious' ? 'bg-red-500/5 border-red-500/20' :
                        result.status === 'suspicious' ? 'bg-orange-500/5 border-orange-500/20' :
                            result.status === 'safe' ? 'bg-green-500/5 border-green-500/20' :
                                'bg-notion-card border-notion-border'
                    }`}>
                    <div className="flex items-start justify-between mb-8">
                        <div className="flex items-center gap-4">
                            {result.status === 'malicious' ? <AlertOctagon size={40} className="text-red-500" /> :
                                result.status === 'suspicious' ? <AlertOctagon size={40} className="text-orange-500" /> :
                                    result.status === 'safe' ? <CheckCircle size={40} className="text-green-500" /> :
                                        <AlertOctagon size={40} className="text-notion-muted" />}

                            <div>
                                <h3 className={`text-2xl font-bold mb-1 ${result.status === 'malicious' ? 'text-red-400' :
                                        result.status === 'suspicious' ? 'text-orange-400' :
                                            result.status === 'safe' ? 'text-green-400' :
                                                'text-notion-text'
                                    }`}>
                                    {result.status === 'malicious' ? 'MALICIOUS' :
                                        result.status === 'suspicious' ? 'SUSPICIOUS' :
                                            result.status === 'safe' ? 'SAFE' : 'ERROR'}
                                </h3>
                                <p className="text-notion-muted text-sm">{result.summary}</p>
                            </div>
                        </div>

                        {result.score > 0 && (
                            <div className="text-right">
                                <div className="text-xs text-notion-muted uppercase tracking-wider mb-1">Threat Score</div>
                                <div className={`text-3xl font-black ${result.score > 80 ? 'text-red-500' :
                                        result.score > 40 ? 'text-orange-500' : 'text-green-500'
                                    }`}>
                                    {result.score}/100
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="bg-notion-bg p-4 rounded-lg border border-notion-border">
                            <div className="text-notion-muted text-xs mb-1">Engines Detected</div>
                            <div className="text-xl font-bold text-notion-text">
                                {result.engines_detected} <span className="text-notion-muted text-sm font-normal">/ {result.total_engines}</span>
                            </div>
                        </div>
                        <div className="bg-notion-bg p-4 rounded-lg border border-notion-border">
                            <div className="text-notion-muted text-xs mb-1">Threat Type</div>
                            <div className="text-xl font-bold text-notion-text">{result.threat_type}</div>
                        </div>
                        <div className="bg-notion-bg p-4 rounded-lg border border-notion-border flex items-center justify-between group cursor-pointer hover:border-notion-purple transition-colors">
                            <div>
                                <div className="text-notion-muted text-xs mb-1">Full Report</div>
                                <div className="text-notion-text font-medium text-sm">View Analysis</div>
                            </div>
                            <ExternalLink size={16} className="text-notion-muted group-hover:text-notion-purple transition-colors" />
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PhishingAssassin;
