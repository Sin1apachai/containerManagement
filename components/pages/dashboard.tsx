'use client';

import { useEffect, useState } from 'react';
import { Package, Layers, Image, FolderOpen } from 'lucide-react';
import { mockData } from '@/lib/mock-data';

export default function Dashboard() {
    const [stats, setStats] = useState({
        containers: { total: 0, running: 0, stopped: 0 },
        pods: { total: 0, running: 0, pending: 0 },
        images: { total: 0, size: '0 GB' },
        volumes: { total: 0, size: '0 GB' },
    });

    const [resources, setResources] = useState({
        cpu: 0,
        memory: 0,
        disk: 0,
    });

    useEffect(() => {
        // Load mock data
        const runningContainers = mockData.dockerContainers.filter(c => c.status === 'running').length;
        const stoppedContainers = mockData.dockerContainers.filter(c => c.status === 'stopped').length;
        const runningPods = mockData.kubePods.filter(p => p.status === 'Running').length;
        const pendingPods = mockData.kubePods.filter(p => p.status === 'Pending').length;

        setStats({
            containers: {
                total: mockData.dockerContainers.length,
                running: runningContainers,
                stopped: stoppedContainers,
            },
            pods: {
                total: mockData.kubePods.length,
                running: runningPods,
                pending: pendingPods,
            },
            images: {
                total: mockData.images.length,
                size: '1.0 GB',
            },
            volumes: {
                total: mockData.volumes.length,
                size: '4.3 GB',
            },
        });

        // Simulate resource updates
        const interval = setInterval(() => {
            setResources({
                cpu: Math.floor(Math.random() * 30) + 20,
                memory: Math.floor(Math.random() * 20) + 40,
                disk: Math.floor(Math.random() * 15) + 65,
            });
        }, 5000);

        // Initial values
        setResources({
            cpu: 28,
            memory: 43,
            disk: 69,
        });

        return () => clearInterval(interval);
    }, []);

    return (
        <div>
            {/* Stats Grid */}
            <div className="stats-grid">
                <div className="stat-card">
                    <div className="stat-icon docker">
                        <Package size={24} />
                    </div>
                    <div className="stat-content">
                        <h3>Docker Containers</h3>
                        <div className="stat-value">{stats.containers.total}</div>
                        <div className="stat-detail">
                            <span className="running">{stats.containers.running} running</span>
                            <span className="stopped">{stats.containers.stopped} stopped</span>
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon kube">
                        <Layers size={24} />
                    </div>
                    <div className="stat-content">
                        <h3>Kubernetes Pods</h3>
                        <div className="stat-value">{stats.pods.total}</div>
                        <div className="stat-detail">
                            <span className="running">{stats.pods.running} running</span>
                            <span className="pending">{stats.pods.pending} pending</span>
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon images">
                        <Image size={24} />
                    </div>
                    <div className="stat-content">
                        <h3>Images</h3>
                        <div className="stat-value">{stats.images.total}</div>
                        <div className="stat-detail">
                            <span>{stats.images.size} total</span>
                        </div>
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-icon volumes">
                        <FolderOpen size={24} />
                    </div>
                    <div className="stat-content">
                        <h3>Volumes</h3>
                        <div className="stat-value">{stats.volumes.total}</div>
                        <div className="stat-detail">
                            <span>{stats.volumes.size} used</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Grid */}
            <div className="content-grid">
                {/* Recent Containers */}
                <div className="card">
                    <div className="card-header">
                        <h3>Recent Containers</h3>
                        <button className="btn-text">View All</button>
                    </div>
                    <div className="card-content">
                        <div className="container-list">
                            {mockData.dockerContainers.slice(0, 5).map((container) => (
                                <div key={container.id} className="container-item">
                                    <div className="container-info">
                                        <div className={`container-status ${container.status}`}></div>
                                        <div>
                                            <div className="container-name">{container.name}</div>
                                            <div className="container-image">{container.image}</div>
                                        </div>
                                    </div>
                                    <span className="stat-detail">{container.status}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* System Resources */}
                <div className="card">
                    <div className="card-header">
                        <h3>System Resources</h3>
                    </div>
                    <div className="card-content">
                        <div className="resource-monitor">
                            <div className="resource-item">
                                <div className="resource-label">
                                    <span>CPU Usage</span>
                                    <span className="resource-value">{resources.cpu}%</span>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill cpu" style={{ width: `${resources.cpu}%` }}></div>
                                </div>
                            </div>

                            <div className="resource-item">
                                <div className="resource-label">
                                    <span>Memory Usage</span>
                                    <span className="resource-value">{resources.memory}%</span>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill memory" style={{ width: `${resources.memory}%` }}></div>
                                </div>
                            </div>

                            <div className="resource-item">
                                <div className="resource-label">
                                    <span>Disk Usage</span>
                                    <span className="resource-value">{resources.disk}%</span>
                                </div>
                                <div className="progress-bar">
                                    <div className="progress-fill disk" style={{ width: `${resources.disk}%` }}></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
