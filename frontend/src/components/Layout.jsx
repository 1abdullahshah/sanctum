import React from 'react';
import { Shield, LayoutDashboard, Radar, Link as LinkIcon, Ghost, Wifi, Settings, Bell, User, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
    <motion.div
        whileHover={{ x: 4, backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
        whileTap={{ scale: 0.98 }}
        onClick={onClick}
        className={`flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer transition-colors text-sm font-medium ${active
                ? 'bg-notion-card text-notion-text'
                : 'text-notion-muted hover:text-notion-text'
            }`}
    >
        <Icon size={18} className={active ? 'text-notion-purple' : ''} />
        <span>{label}</span>
    </motion.div>
);

const Layout = ({ children, activeView, setActiveView }) => {
    return (
        <div className="flex h-screen bg-notion-bg text-notion-text overflow-hidden font-sans">
            {/* Sidebar */}
            <div className="w-60 h-full flex flex-col border-r border-notion-border bg-notion-bg">
                <div className="px-5 py-6 mb-2">
                    <div className="flex items-center gap-2 mb-1">
                        <div className="p-1 bg-notion-purple rounded-md">
                            <Shield className="text-white" size={16} />
                        </div>
                        <span className="font-semibold tracking-tight">Sanctum</span>
                    </div>
                    <p className="text-xs text-notion-muted pl-8">Personal Workspace</p>
                </div>

                <nav className="flex-1 px-3 space-y-1">
                    <div className="px-3 py-2 text-xs font-semibold text-notion-muted uppercase tracking-wider">Defense Modules</div>
                    <SidebarItem icon={LayoutDashboard} label="Command Center" active={activeView === 'home'} onClick={() => setActiveView('home')} />
                    <SidebarItem icon={Radar} label="Breach Radar" active={activeView === 'breach-radar'} onClick={() => setActiveView('breach-radar')} />
                    <SidebarItem icon={LinkIcon} label="Phishing Assassin" active={activeView === 'phishing'} onClick={() => setActiveView('phishing')} />
                    <SidebarItem icon={Wifi} label="WiFi Sentry" active={activeView === 'wifi'} onClick={() => setActiveView('wifi')} />

                    <div className="px-3 py-2 mt-6 text-xs font-semibold text-notion-muted uppercase tracking-wider">Privacy Tools</div>
                    <SidebarItem icon={Ghost} label="Ghost Mode" active={activeView === 'ghost'} onClick={() => setActiveView('ghost')} />
                </nav>

                <div className="p-3 border-t border-notion-border">
                    <SidebarItem icon={Settings} label="Settings" />
                    <div className="mt-2 flex items-center gap-3 px-3 py-2 rounded-md hover:bg-notion-card cursor-pointer transition-colors">
                        <div className="w-6 h-6 rounded-full bg-gradient-to-tr from-notion-purple to-notion-blue flex items-center justify-center text-[10px] font-bold">
                            AI
                        </div>
                        <span className="text-sm font-medium">Pro Plan Active</span>
                    </div>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex flex-col h-full overflow-hidden relative bg-notion-bg">
                {/* Header */}
                <header className="h-14 border-b border-notion-border flex items-center justify-between px-8 bg-notion-bg/80 backdrop-blur-sm sticky top-0 z-10">
                    <div className="flex items-center gap-2 text-sm text-notion-muted">
                        <span>Sanctum</span>
                        <span>/</span>
                        <span className="text-notion-text font-medium">
                            {activeView === 'home' ? 'Command Center' :
                                activeView === 'breach-radar' ? 'Breach Radar' :
                                    activeView === 'phishing' ? 'Phishing Assassin' :
                                        activeView === 'wifi' ? 'WiFi Sentry' : 'Ghost Mode'}
                        </span>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="flex items-center gap-1 px-2 py-1 rounded hover:bg-notion-card cursor-pointer text-notion-muted hover:text-notion-text transition-colors">
                            <Sparkles size={14} />
                            <span className="text-xs">Ask AI</span>
                        </div>
                        <Bell size={16} className="text-notion-muted hover:text-notion-text cursor-pointer" />
                    </div>
                </header>

                {/* Content Area */}
                <main className="flex-1 overflow-y-auto p-0 scrollbar-hide">
                    <div className="max-w-5xl mx-auto p-10">
                        {children}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
