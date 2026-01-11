'use client';

import { useState } from 'react';
import { Search, Plus, Search as SearchIcon, Trash2 } from 'lucide-react';
import { mockData } from '@/lib/mock-data';

export default function VolumesPage() {
    const [volumes, setVolumes] = useState(mockData.volumes);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredVolumes = volumes.filter(v =>
        v.name.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleRemove = (name: string) => {
        if (confirm(`Are you sure you want to remove volume ${name}?`)) {
            setVolumes(prev => prev.filter(v => v.name !== name));
        }
    };

    return (
        <div>
            <div className="page-header">
                <div className="search-bar">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search volumes..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <button className="btn-primary">
                    <Plus size={20} />
                    Create Volume
                </button>
            </div>

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Name</th>
                            <th>Driver</th>
                            <th>Mountpoint</th>
                            <th>Size</th>
                            <th>Created</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredVolumes.length === 0 ? (
                            <tr>
                                <td colSpan={6}>
                                    <div className="empty-state">
                                        <SearchIcon size={48} strokeWidth={1.5} />
                                        <p>No volumes found</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            filteredVolumes.map((volume) => (
                                <tr key={volume.name}>
                                    <td><strong>{volume.name}</strong></td>
                                    <td>{volume.driver}</td>
                                    <td>
                                        <span className="text-mono truncate" style={{ maxWidth: '300px', display: 'inline-block' }}>
                                            {volume.mountpoint}
                                        </span>
                                    </td>
                                    <td>{volume.size}</td>
                                    <td>{volume.created}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button className="action-btn" title="Inspect">
                                                <SearchIcon size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleRemove(volume.name)}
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
