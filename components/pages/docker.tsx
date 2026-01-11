'use client';

import { useState } from 'react';
import { Search, Plus, Play, Square, RotateCw, Trash2, FileText } from 'lucide-react';
import { mockData } from '@/lib/mock-data';

export default function DockerPage() {
    const [containers, setContainers] = useState(mockData.dockerContainers);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredContainers = containers.filter(c =>
        c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        c.image.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleStart = (id: string) => {
        setContainers(prev => prev.map(c =>
            c.id === id ? { ...c, status: 'running' } : c
        ));
    };

    const handleStop = (id: string) => {
        setContainers(prev => prev.map(c =>
            c.id === id ? { ...c, status: 'stopped' } : c
        ));
    };

    const handleRemove = (id: string) => {
        if (confirm('Are you sure you want to remove this container?')) {
            setContainers(prev => prev.filter(c => c.id !== id));
        }
    };

    return (
        <div>
            {/* Page Header */}
            <div className="page-header">
                <div className="search-bar">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search containers..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <button className="btn-primary">
                    <Plus size={20} />
                    New Container
                </button>
            </div>

            {/* Table */}
            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Image</th>
                            <th>Status</th>
                            <th>Ports</th>
                            <th>Created</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredContainers.length === 0 ? (
                            <tr>
                                <td colSpan={6}>
                                    <div className="empty-state">
                                        <FileText size={48} strokeWidth={1.5} />
                                        <p>No Docker containers found</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            filteredContainers.map((container) => (
                                <tr key={container.id}>
                                    <td><strong>{container.name}</strong></td>
                                    <td><span className="text-mono">{container.image}</span></td>
                                    <td>
                                        <span className={`status-badge ${container.status}`}>
                                            {container.status}
                                        </span>
                                    </td>
                                    <td>{container.ports}</td>
                                    <td>{container.created}</td>
                                    <td>
                                        <div className="action-buttons">
                                            {container.status === 'running' ? (
                                                <>
                                                    <button
                                                        onClick={() => handleStop(container.id)}
                                                        className="action-btn"
                                                        title="Stop"
                                                    >
                                                        <Square size={16} />
                                                    </button>
                                                    <button
                                                        className="action-btn"
                                                        title="Restart"
                                                    >
                                                        <RotateCw size={16} />
                                                    </button>
                                                </>
                                            ) : (
                                                <button
                                                    onClick={() => handleStart(container.id)}
                                                    className="action-btn success"
                                                    title="Start"
                                                >
                                                    <Play size={16} />
                                                </button>
                                            )}
                                            <button
                                                className="action-btn"
                                                title="Logs"
                                            >
                                                <FileText size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleRemove(container.id)}
                                                className="action-btn danger"
                                                title="Remove"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
