'use client';

import { PageType } from '@/app/page';
import {
    LayoutGrid,
    Package,
    Layers,
    Image,
    Globe,
    FolderOpen,
    Menu
} from 'lucide-react';

interface SidebarProps {
    currentPage: PageType;
    setCurrentPage: (page: PageType) => void;
    isOpen: boolean;
    setIsOpen: (open: boolean) => void;
}

const navItems = [
    { id: 'dashboard' as PageType, label: 'Dashboard', icon: LayoutGrid },
    { id: 'docker' as PageType, label: 'Docker', icon: Package },
    { id: 'kubernetes' as PageType, label: 'Kubernetes', icon: Layers },
    { id: 'images' as PageType, label: 'Images', icon: Image },
    { id: 'networks' as PageType, label: 'Networks', icon: Globe },
    { id: 'volumes' as PageType, label: 'Volumes', icon: FolderOpen },
];

export default function Sidebar({ currentPage, setCurrentPage, isOpen, setIsOpen }: SidebarProps) {
    return (
        <>
            {/* Overlay for mobile */}
            {isOpen && (
                <div
                    style={{
                        position: 'fixed',
                        inset: 0,
                        background: 'rgba(0, 0, 0, 0.6)',
                        backdropFilter: 'blur(4px)',
                        zIndex: 40
                    }}
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar */}
            <aside className={`sidebar ${isOpen ? 'active' : ''}`}>
                {/* Header */}
                <div className="sidebar-header">
                    <div className="logo">
                        {/* Logo SVG */}
                        <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                            <rect x="2" y="2" width="12" height="12" rx="2" fill="url(#gradient1)" opacity="0.8" />
                            <rect x="18" y="2" width="12" height="12" rx="2" fill="url(#gradient1)" opacity="0.6" />
                            <rect x="2" y="18" width="12" height="12" rx="2" fill="url(#gradient1)" opacity="0.6" />
                            <rect x="18" y="18" width="12" height="12" rx="2" fill="url(#gradient1)" opacity="0.9" />
                            <defs>
                                <linearGradient id="gradient1" x1="0" y1="0" x2="32" y2="32">
                                    <stop offset="0%" stopColor="hsl(250, 70%, 65%)" />
                                    <stop offset="100%" stopColor="hsl(280, 60%, 60%)" />
                                </linearGradient>
                            </defs>
                        </svg>

                        <h1>
                            Container<span>Hub</span>
                        </h1>
                    </div>

                    <button
                        className="sidebar-toggle"
                        onClick={() => setIsOpen(false)}
                    >
                        <Menu size={20} />
                    </button>
                </div>

                {/* Navigation */}
                <nav className="nav-menu">
                    {navItems.map((item) => {
                        const Icon = item.icon;
                        const isActive = currentPage === item.id;

                        return (
                            <button
                                key={item.id}
                                onClick={() => {
                                    setCurrentPage(item.id);
                                    setIsOpen(false);
                                }}
                                className={`nav-item ${isActive ? 'active' : ''}`}
                            >
                                <Icon size={20} />
                                <span>{item.label}</span>
                            </button>
                        );
                    })}
                </nav>

                {/* Footer - Connection Status */}
                <div className="sidebar-footer">
                    <div className="connection-status">
                        <div className="status-indicator connected">
                            <span className="status-dot"></span>
                            <span className="status-text">Docker</span>
                        </div>
                        <div className="status-indicator connected">
                            <span className="status-dot"></span>
                            <span className="status-text">Kubernetes</span>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
}
