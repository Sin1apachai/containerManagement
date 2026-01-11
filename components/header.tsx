'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { PageType } from '@/app/page';
import { RefreshCw, Sun, Moon, Menu, User, LogOut } from 'lucide-react';

interface HeaderProps {
    currentPage: PageType;
    toggleSidebar: () => void;
}

const pageTitles: Record<PageType, string> = {
    dashboard: 'Dashboard',
    docker: 'Docker Containers',
    kubernetes: 'Kubernetes Pods',
    images: 'Docker Images',
    networks: 'Networks',
    volumes: 'Volumes',
};

export default function Header({ currentPage, toggleSidebar }: HeaderProps) {
    const [theme, setTheme] = useState<'light' | 'dark'>('dark');
    const [mounted, setMounted] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const router = useRouter();

    useEffect(() => {
        setMounted(true);
        const savedTheme = localStorage.getItem('theme') as 'light' | 'dark';
        if (savedTheme) {
            setTheme(savedTheme);
        }
    }, []);

    const toggleTheme = () => {
        const newTheme = theme === 'dark' ? 'light' : 'dark';
        setTheme(newTheme);
        localStorage.setItem('theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);
    };

    const handleRefresh = () => {
        window.location.reload();
    };

    const handleLogout = async () => {
        try {
            await fetch('/api/auth/logout', { method: 'POST' });
            router.push('/login');
            router.refresh();
        } catch (error) {
            console.error('Logout failed:', error);
        }
    };

    return (
        <header className="top-header">
            {/* Left Side */}
            <div className="header-left">
                <button
                    onClick={toggleSidebar}
                    className="sidebar-toggle"
                    style={{ display: 'flex' }}
                >
                    <Menu size={20} />
                </button>

                <div>
                    <h2>{pageTitles[currentPage]}</h2>
                    <div className="breadcrumb">
                        <span>Home</span>
                        <span className="separator">/</span>
                        <span>{pageTitles[currentPage]}</span>
                    </div>
                </div>
            </div>

            {/* Right Side */}
            <div className="header-right">
                <button
                    onClick={handleRefresh}
                    className="icon-btn"
                >
                    <RefreshCw size={20} />
                </button>

                <button
                    onClick={toggleTheme}
                    className="icon-btn"
                >
                    {mounted && (theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />)}
                </button>

                <div style={{ position: 'relative' }}>
                    <div
                        className="avatar"
                        onClick={() => setShowUserMenu(!showUserMenu)}
                    >
                        <User size={20} />
                    </div>

                    {showUserMenu && (
                        <div style={{
                            position: 'absolute',
                            top: 'calc(100% + 8px)',
                            right: 0,
                            background: 'var(--color-surface)',
                            backdropFilter: 'blur(20px)',
                            border: '1px solid var(--color-border)',
                            borderRadius: 'var(--radius-md)',
                            padding: 'var(--spacing-sm)',
                            minWidth: '180px',
                            boxShadow: 'var(--shadow-lg)',
                            zIndex: 1000,
                        }}>
                            <div style={{
                                padding: 'var(--spacing-sm) var(--spacing-md)',
                                borderBottom: '1px solid var(--color-border)',
                                marginBottom: 'var(--spacing-sm)',
                            }}>
                                <div style={{ fontSize: '0.875rem', fontWeight: 600 }}>Administrator</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-tertiary)' }}>admin</div>
                            </div>

                            <button
                                onClick={handleLogout}
                                style={{
                                    width: '100%',
                                    display: 'flex',
                                    alignItems: 'center',
                                    gap: 'var(--spacing-sm)',
                                    padding: 'var(--spacing-sm) var(--spacing-md)',
                                    background: 'transparent',
                                    border: 'none',
                                    borderRadius: 'var(--radius-sm)',
                                    color: 'var(--color-error)',
                                    fontSize: '0.875rem',
                                    cursor: 'pointer',
                                    transition: 'all var(--transition-fast)',
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.background = 'var(--color-bg-tertiary)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.background = 'transparent';
                                }}
                            >
                                <LogOut size={16} />
                                Logout
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
}
