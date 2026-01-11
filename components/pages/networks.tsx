'use client';

import { useState } from 'react';
import { Search, Plus, Search as SearchIcon, Trash2 } from 'lucide-react';
import { mockData } from '@/lib/mock-data';

export default function NetworksPage() {
    const [networks, setNetworks] = useState(mockData.networks);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredNetworks = networks.filter(n =>
        n.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleRemove = (id: string, name: string) => {
        if (name === 'bridge' || name === 'host') {
            alert('Cannot remove default networks');
            return;
        }
        if (confirm(`Are you sure you want to remove network ${name}?`)) {
            setNetworks(prev => prev.filter(n => n.id !== id));
        }
    };

    return (
        <div>
            <div className="page-header">
                <div className="search-bar">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search networks..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <button className="btn-primary">
                    <Plus size={20} />
                    Create Network
                </button>
            </div>

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Driver</th>
                            <th>Scope</th>
                            <th>Subnet</th>
                            <th>Gateway</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredNetworks.length === 0 ? (
                            <tr>
                                <td colSpan={6}>
                                    <div className="empty-state">
                                        <SearchIcon size={48} strokeWidth={1.5} />
                                        <p>No networks found</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            filteredNetworks.map((network) => (
                                <tr key={network.id}>
                                    <td><strong>{network.name}</strong></td>
                                    <td>{network.driver}</td>
                                    <td>{network.scope}</td>
                                    <td><span className="text-mono">{network.subnet}</span></td>
                                    <td><span className="text-mono">{network.gateway}</span></td>
                                    <td>
                                        <div className="action-buttons">
                                            <button className="action-btn" title="Inspect">
                                                <SearchIcon size={16} />
                                            </button>
                                            {network.name !== 'bridge' && network.name !== 'host' && (
                                                <button
                                                    onClick={() => handleRemove(network.id, network.name)}
                                                    className="action-btn danger"
                                                    title="Remove"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            )}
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
