export const mockData = {
    dockerContainers: [
        {
            id: 'c1a2b3c4d5e6',
            name: 'nginx-web',
            image: 'nginx:latest',
            status: 'running',
            ports: '80:80, 443:443',
            created: '2 days ago'
        },
        {
            id: 'f7g8h9i0j1k2',
            name: 'postgres-db',
            image: 'postgres:15',
            status: 'running',
            ports: '5432:5432',
            created: '5 days ago'
        },
        {
            id: 'l3m4n5o6p7q8',
            name: 'redis-cache',
            image: 'redis:alpine',
            status: 'stopped',
            ports: '6379:6379',
            created: '1 week ago'
        },
        {
            id: 'r9s0t1u2v3w4',
            name: 'mongodb',
            image: 'mongo:6.0',
            status: 'running',
            ports: '27017:27017',
            created: '3 days ago'
        }
    ],

    kubePods: [
        {
            name: 'frontend-deployment-7d9f8c6b5a-x4k2m',
            namespace: 'default',
            status: 'Running',
            restarts: 0,
            age: '2d'
        },
        {
            name: 'backend-api-5c8d7b6a9f-p9h3n',
            namespace: 'default',
            status: 'Running',
            restarts: 1,
            age: '5d'
        },
        {
            name: 'coredns-6d4b75cb6d-8x7w2',
            namespace: 'kube-system',
            status: 'Running',
            restarts: 0,
            age: '10d'
        },
        {
            name: 'metrics-server-7b4f6c9d8a-k5m9p',
            namespace: 'kube-system',
            status: 'Pending',
            restarts: 0,
            age: '1h'
        }
    ],

    images: [
        {
            repository: 'nginx',
            tag: 'latest',
            imageId: 'a1b2c3d4e5f6',
            size: '142 MB',
            created: '2 weeks ago'
        },
        {
            repository: 'postgres',
            tag: '15',
            imageId: 'g7h8i9j0k1l2',
            size: '376 MB',
            created: '1 month ago'
        },
        {
            repository: 'redis',
            tag: 'alpine',
            imageId: 'm3n4o5p6q7r8',
            size: '32 MB',
            created: '3 weeks ago'
        },
        {
            repository: 'mongo',
            tag: '6.0',
            imageId: 's9t0u1v2w3x4',
            size: '693 MB',
            created: '2 weeks ago'
        },
        {
            repository: 'node',
            tag: '18-alpine',
            imageId: 'y5z6a7b8c9d0',
            size: '174 MB',
            created: '1 week ago'
        }
    ],

    networks: [
        {
            id: 'net1',
            name: 'bridge',
            driver: 'bridge',
            scope: 'local',
            subnet: '172.17.0.0/16',
            gateway: '172.17.0.1'
        },
        {
            id: 'net2',
            name: 'host',
            driver: 'host',
            scope: 'local',
            subnet: '-',
            gateway: '-'
        },
        {
            id: 'net3',
            name: 'app-network',
            driver: 'bridge',
            scope: 'local',
            subnet: '172.18.0.0/16',
            gateway: '172.18.0.1'
        }
    ],

    volumes: [
        {
            name: 'postgres_data',
            driver: 'local',
            mountpoint: '/var/lib/docker/volumes/postgres_data/_data',
            size: '2.3 GB',
            created: '5 days ago'
        },
        {
            name: 'mongodb_data',
            driver: 'local',
            mountpoint: '/var/lib/docker/volumes/mongodb_data/_data',
            size: '1.8 GB',
            created: '3 days ago'
        },
        {
            name: 'redis_data',
            driver: 'local',
            mountpoint: '/var/lib/docker/volumes/redis_data/_data',
            size: '156 MB',
            created: '1 week ago'
        }
    ]
};
