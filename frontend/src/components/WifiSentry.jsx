import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Wifi, Shield, AlertTriangle, Smartphone, Monitor, Server, Globe, Activity, RefreshCw } from 'lucide-react';

const DeviceIcon = ({ vendor }) => {
    const v = vendor.toLowerCase();
    if (v.includes('apple') || v.includes('google') || v.includes('phone')) return <Smartphone size={20} className="text-notion-text" />;
    if (v.includes('gateway') || v.includes('router')) return <Globe size={20} className="text-notion-blue" />;
    return <Monitor size={20} className="text-notion-muted" />;
};

const WifiSentry = () => {
    const [devices, setDevices] = useState([]);
    const [scanning, setScanning] = useState(false);
    const [lastScan, setLastScan] = useState(null);

    const scanNetwork = async () => {
        setScanning(true);
        try {
            const res = await fetch('http://localhost:8000/api/wifi-scan');
            const data = await res.json();
            setDevices(data);
            setLastScan(new Date().toLocaleTimeString());
        } catch (e) {
            console.error("Scan failed", e);
        } finally {
            setScanning(false);
        }
    };

    useEffect(() => {
        scanNetwork();
    }, []);

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-2xl font-bold text-notion-text flex items-center gap-3">
                        <Wifi className="text-notion-purple" />
                        Network Topology
                    </h2>
                    <p className="text-notion-muted text-sm">Real-time Local Network Surveillance</p>
                </div>
                <button
                    onClick={scanNetwork}
                    disabled={scanning}
                    className="flex items-center gap-2 px-4 py-2 bg-notion-card border border-notion-border rounded-lg text-sm font-medium hover:bg-notion-border transition-colors disabled:opacity-50"
                >
                    <RefreshCw size={16} className={scanning ? "animate-spin" : ""} />
                    {scanning ? "Scanning Spectrum..." : "Refresh Scan"}
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Radar Visualization */}
                <div className="lg:col-span-1 bg-notion-card border border-notion-border rounded-xl p-6 relative overflow-hidden flex flex-col items-center justify-center min-h-[400px]">
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-notion-purple/5 to-transparent"></div>

                    {/* Radar Circles */}
                    <div className="relative w-64 h-64">
                        <div className="absolute inset-0 border border-notion-border rounded-full opacity-30"></div>
                        <div className="absolute inset-4 border border-notion-border rounded-full opacity-30"></div>
                        <div className="absolute inset-8 border border-notion-border rounded-full opacity-30"></div>
                        <div className="absolute inset-1/2 w-2 h-2 bg-notion-purple rounded-full -translate-x-1/2 -translate-y-1/2 shadow-[0_0_10px_rgba(168,85,247,0.8)]"></div>

                        {/* Scanning Line */}
                        {scanning && (
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                className="absolute inset-0 w-full h-full origin-center"
                            >
                                <div className="w-1/2 h-full bg-gradient-to-r from-transparent to-notion-purple/20 border-r border-notion-purple/50"></div>
                            </motion.div>
                        )}

                        {/* Device Dots */}
                        {!scanning && devices.map((d, i) => (
                            <motion.div
                                key={i}
                                initial={{ scale: 0, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ delay: i * 0.1 }}
                                className="absolute w-3 h-3 bg-notion-blue rounded-full shadow-[0_0_8px_rgba(59,130,246,0.8)]"
                                style={{
                                    top: `${50 + Math.sin(i) * 30}%`,
                                    left: `${50 + Math.cos(i) * 30}%`,
                                }}
                            />
                        ))}
                    </div>

                    <div className="mt-8 text-center z-10">
                        <h3 className="text-xl font-bold text-notion-text">{devices.length} Devices Online</h3>
                        <p className="text-xs text-notion-muted">Subnet: 192.168.1.0/24</p>
                    </div>
                </div>

                {/* Device List */}
                <div className="lg:col-span-2 bg-notion-card border border-notion-border rounded-xl overflow-hidden">
                    <div className="p-4 border-b border-notion-border bg-notion-bg/50 flex justify-between items-center">
                        <span className="text-xs font-semibold text-notion-muted uppercase tracking-wider">Connected Peers</span>
                        <span className="text-xs text-notion-muted">Last update: {lastScan || 'Never'}</span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-notion-bg text-notion-muted font-medium">
                                <tr>
                                    <th className="px-6 py-3">Device / Vendor</th>
                                    <th className="px-6 py-3">IP Address</th>
                                    <th className="px-6 py-3">MAC Address</th>
                                    <th className="px-6 py-3">Status</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-notion-border">
                                {devices.map((device, idx) => (
                                    <tr key={idx} className="hover:bg-notion-bg/50 transition-colors group">
                                        <td className="px-6 py-4 flex items-center gap-3">
                                            <div className="p-2 bg-notion-bg rounded-lg border border-notion-border group-hover:border-notion-purple/50 transition-colors">
                                                <DeviceIcon vendor={device.vendor} />
                                            </div>
                                            <div>
                                                <div className="font-medium text-notion-text">{device.vendor}</div>
                                                <div className="text-xs text-notion-muted">Generic Host</div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 font-mono text-notion-muted">{device.ip}</td>
                                        <td className="px-6 py-4 font-mono text-xs text-notion-muted">{device.mac}</td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-green-500/10 text-green-400 border border-green-500/20">
                                                <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></span>
                                                Online
                                            </span>
                                        </td>
                                    </tr>
                                ))}
                                {devices.length === 0 && !scanning && (
                                    <tr>
                                        <td colSpan="4" className="px-6 py-8 text-center text-notion-muted">
                                            No devices detected. Click "Refresh Scan" to begin.
                                        </td>
                                    </tr>
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WifiSentry;
