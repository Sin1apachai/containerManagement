'use client';

import { useState } from 'react';
import { Search, Download, Search as SearchIcon, Trash2 } from 'lucide-react';
import { mockData } from '@/lib/mock-data';

export default function ImagesPage() {
    const [images, setImages] = useState(mockData.images);
    const [searchQuery, setSearchQuery] = useState('');

    const filteredImages = images.filter(i =>
        i.repository.toLowerCase().includes(searchQuery.toLowerCase()) ||
        i.tag.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleRemove = (id: string) => {
        if (confirm('Are you sure you want to remove this image?')) {
            setImages(prev => prev.filter(i => i.imageId !== id));
        }
    };

    return (
        <div>
            <div className="page-header">
                <div className="search-bar">
                    <Search size={20} />
                    <input
                        type="text"
                        placeholder="Search images..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                </div>

                <button className="btn-primary">
                    <Download size={20} />
                    Pull Image
                </button>
            </div>

            <div className="table-container">
                <table className="data-table">
                    <thead>
                        <tr>
                            <th>Repository</th>
                            <th>Tag</th>
                            <th>Image ID</th>
                            <th>Size</th>
                            <th>Created</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredImages.length === 0 ? (
                            <tr>
                                <td colSpan={6}>
                                    <div className="empty-state">
                                        <SearchIcon size={48} strokeWidth={1.5} />
                                        <p>No images found</p>
                                    </div>
                                </td>
                            </tr>
                        ) : (
                            filteredImages.map((image) => (
                                <tr key={image.imageId}>
                                    <td><strong>{image.repository}</strong></td>
                                    <td><span className="text-mono">{image.tag}</span></td>
                                    <td><span className="text-mono">{image.imageId}</span></td>
                                    <td>{image.size}</td>
                                    <td>{image.created}</td>
                                    <td>
                                        <div className="action-buttons">
                                            <button className="action-btn" title="Inspect">
                                                <SearchIcon size={16} />
                                            </button>
                                            <button
                                                onClick={() => handleRemove(image.imageId)}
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
