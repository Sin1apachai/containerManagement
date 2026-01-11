'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, User, AlertCircle } from 'lucide-react';

export default function LoginPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password }),
            });

            const data = await res.json();

            if (!res.ok) {
                setError(data.error || 'Login failed');
                return;
            }

            // Redirect to dashboard
            router.push('/');
            router.refresh();
        } catch (err) {
            setError('Something went wrong. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--spacing-md)',
            position: 'relative',
        }}>
            {/* Background Effects */}
            <div className="bg-gradient"></div>
            <div className="bg-grid"></div>

            <div style={{
                maxWidth: '420px',
                width: '100%',
                position: 'relative',
                zIndex: 10,
            }}>
                {/* Logo & Title */}
                <div style={{
                    textAlign: 'center',
                    marginBottom: 'var(--spacing-xl)',
                }}>
                    <div style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 'var(--spacing-md)',
                        marginBottom: 'var(--spacing-md)',
                    }}>
                        <svg width="48" height="48" viewBox="0 0 32 32" fill="none">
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
                    </div>
                    <h1 style={{
                        fontSize: '2rem',
                        fontWeight: 700,
                        marginBottom: 'var(--spacing-xs)',
                    }}>
                        Container<span style={{
                            background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
                            WebkitBackgroundClip: 'text',
                            WebkitTextFillColor: 'transparent',
                            backgroundClip: 'text',
                        }}>Hub</span>
                    </h1>
                    <p style={{
                        color: 'var(--color-text-secondary)',
                        fontSize: '0.875rem',
                    }}>
                        Docker & Kubernetes Management
                    </p>
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="card">
                    <div className="card-header-center">
                        <h2>Sign In</h2>
                    </div>
                    <div className="card-content">
                        {error && (
                            <div style={{
                                display: 'flex',
                                alignItems: 'center',
                                gap: 'var(--spacing-sm)',
                                padding: 'var(--spacing-md)',
                                background: 'hsla(0, 84%, 60%, 0.1)',
                                border: '1px solid var(--color-error)',
                                borderRadius: 'var(--radius-md)',
                                color: 'var(--color-error)',
                                marginBottom: 'var(--spacing-lg)',
                                fontSize: '0.875rem',
                            }}>
                                <AlertCircle size={18} />
                                {error}
                            </div>
                        )}

                        <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: 'var(--spacing-sm)',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                color: 'var(--color-text-secondary)',
                            }}>
                                Username
                            </label>
                            <div className="search-bar" style={{ maxWidth: '100%' }}>
                                <User size={20} />
                                <input
                                    type="text"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="Enter username"
                                    required
                                    autoFocus
                                    style={{
                                        border: 'none',
                                        background: 'transparent',
                                    }}
                                />
                            </div>
                        </div>

                        <div style={{ marginBottom: 'var(--spacing-xl)' }}>
                            <label style={{
                                display: 'block',
                                marginBottom: 'var(--spacing-sm)',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                color: 'var(--color-text-secondary)',
                            }}>
                                Password
                            </label>
                            <div className="search-bar" style={{ maxWidth: '100%' }}>
                                <Lock size={20} />
                                <input
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter password"
                                    required
                                    style={{
                                        border: 'none',
                                        background: 'transparent',
                                    }}
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="btn-primary btn-text-center"
                            style={{
                                width: '100%',
                                opacity: loading ? 0.7 : 1,
                                cursor: loading ? 'not-allowed' : 'pointer',
                            }}
                        >
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>

                        {/* Demo Credentials */}
                        <div style={{
                            marginTop: 'var(--spacing-lg)',
                            padding: 'var(--spacing-md)',
                            background: 'var(--color-bg-tertiary)',
                            borderRadius: 'var(--radius-md)',
                            fontSize: '0.75rem',
                            color: 'var(--color-text-tertiary)',
                            textAlign: 'center',
                        }}>
                            <strong>Demo Credentials:</strong><br />
                            Username: <code style={{ color: 'var(--color-primary)' }}>admin</code> |
                            Password: <code style={{ color: 'var(--color-primary)' }}>admin</code>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
}
