'use client';

import { useState } from 'react';
import { Search, FileText, Info, Trash2 } from 'lucide-react';
import { mockData } from '@/lib/mock-data';

export default function KubernetesPage() {
    const [pods, setPods] = useState(mockData.kubePods);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredPods = pods.filter(p =>
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.namespace.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleDelete = (name: string) => {
        if (confirm(`Are you sure you want to delete pod ${name}?`)) {
            setPods(prev => prev.filter(p => p.name !== name));
        }
    };

    return (
        <div>
            <div className="page-header">
                <div className="search-bar">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search pods..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <select className="search-bar" style={{ maxWidth: '200px', paddingLeft: '1rem' }}>
                    <option>All Namespaces</option>
                    <option>default</option>
                    <option>kube-system</option>
                </select>
            </div>

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Namespace</th>
                            <th>Status</th>
                            <th>Restarts</th>
                            <th>Age</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredPods.length === 0 ? (
                            <tr>
                                <td colSpan={6}>
                                    <div className="empty-state">
                                        <FileText size={48} strokeWidth={1.5} />
                                        <p>No Kubernetes pods found</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            filteredPods.map((pod) => (
                                <tr key={pod.name}>
                                    <td><strong>{pod.name}</strong></td>
                                    <td><span className="text-mono">{pod.namespace}</span></td>
                                    <td>
                                        <span className={`status-badge ${pod.status.toLowerCase()}`}>
                                            {pod.status}
                                        </span>
                                    </td>
                                    <td>{pod.restarts}</td>
                                    <td>{pod.age}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button className="action-btn" title="Logs">
                                                <FileText size={16} />
                                            </button>
                                            <button className="action-btn" title="Describe">
                                                <Info size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleDelete(pod.name)}
                                                className="action-btn danger"
                                                title="Delete"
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
