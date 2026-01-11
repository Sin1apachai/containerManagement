# 🐳 ContainerHub - Docker & Kubernetes Management Dashboard

Modern web application built with **Next.js 16**, **Bun**, and **Tailwind CSS** for managing Docker containers and Kubernetes pods with a beautiful, responsive UI.

![Next.js](https://img.shields.io/badge/Next.js-16.1-black?logo=next.js)
![Bun](https://img.shields.io/badge/Bun-1.3-orange?logo=bun)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.1-38bdf8?logo=tailwindcss)

## ✨ Features

### 🐳 Docker Management
- View all containers with real-time status
- Start / Stop / Restart / Remove containers
- View container logs
- Manage Docker images
- Network and volume management
- Search and filter functionality

### ☸️ Kubernetes Management
- List pods across all namespaces
- View pod status and restart counts
- Delete and describe pods
- Filter by namespace
- Real-time status updates

### 🎨 Beautiful UI/UX
- **Dark/Light Theme** with smooth transitions
- **Glassmorphism** effects with backdrop blur
- **Gradient Accents** (Purple/Blue theme)
- **Smooth Animations** on all interactions
- **Responsive Design** (Desktop, Tablet, Mobile)
- **Real-time Updates** every 5 seconds
- **Interactive Stats Cards** with hover effects

## 🚀 Quick Start

### Prerequisites
- **Bun** 1.3+ ([Install Bun](https://bun.sh))
- **Node.js** 18+ (optional, Bun can replace Node)
- **Docker** (for real container management)
- **Kubernetes** (optional, for K8s features)

### Installation

```bash
# Clone or navigate to the project
cd dockermanagement

# Install dependencies with Bun
bun install

# Run development server
bun run dev
```

The app will be available at **http://localhost:3000**

### Build for Production

```bash
# Build the application
bun run build

# Start production server
bun run start
```

## 📁 Project Structure

```
dockermanagement/
├── app/
│   ├── globals.css          # Global styles with design tokens
│   ├── layout.tsx            # Root layout with theme provider
│   └── page.tsx              # Main page with routing logic
├── components/
│   ├── pages/
│   │   ├── dashboard.tsx     # Dashboard with stats
│   │   ├── docker.tsx        # Docker containers page
│   │   ├── kubernetes.tsx    # Kubernetes pods page
│   │   ├── images.tsx        # Docker images page
│   │   ├── networks.tsx      # Networks page
│   │   └── volumes.tsx       # Volumes page
│   ├── background-effects.tsx # Animated background
│   ├── header.tsx            # Top header component
│   ├── sidebar.tsx           # Navigation sidebar
│   ├── stats-card.tsx        # Stats card component
│   └── theme-provider.tsx    # Theme context provider
├── lib/
│   └── mock-data.ts          # Mock data for demo
├── public/                   # Static assets
├── package.json
├── tailwind.config.ts
├── tsconfig.json
└── README.md
```

## 🎨 Design System

### Color Palette
```css
/* Primary Colors */
--color-primary: hsl(250, 70%, 65%)      /* Purple */
--color-secondary: hsl(280, 60%, 60%)    /* Violet */

/* Status Colors */
--color-success: hsl(142, 71%, 45%)      /* Green */
--color-warning: hsl(38, 92%, 50%)       /* Orange */
--color-error: hsl(0, 84%, 60%)          /* Red */
--color-info: hsl(199, 89%, 48%)         /* Blue */
```

### Typography
- **Font Family**: Inter (UI), JetBrains Mono (Code)
- **Font Sizes**: 0.875rem - 2rem
- **Font Weights**: 300 - 800

### Effects
- **Glassmorphism**: `backdrop-filter: blur(20px)`
- **Gradients**: Linear gradients for buttons and accents
- **Shadows**: Multiple levels (sm, md, lg, xl)
- **Animations**: Fade in, slide up, shimmer, pulse

## 🔌 API Integration

Currently using **mock data** for demonstration. To connect to real Docker/Kubernetes APIs:

### Option 1: Docker Socket (Local)

Create `app/api/docker/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import Dockerode from 'dockerode';

const docker = new Dockerode({ socketPath: '/var/run/docker.sock' });

export async function GET() {
  try {
    const containers = await docker.listContainers({ all: true });
    return NextResponse.json(containers);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
```

Install dependencies:
```bash
bun add dockerode @types/dockerode
```

### Option 2: Kubernetes Client

Create `app/api/kubernetes/route.ts`:

```typescript
import { NextResponse } from 'next/server';
import * as k8s from '@kubernetes/client-node';

const kc = new k8s.KubeConfig();
kc.loadFromDefault();
const k8sApi = kc.makeApiClient(k8s.CoreV1Api);

export async function GET() {
  try {
    const { body } = await k8sApi.listPodForAllNamespaces();
    return NextResponse.json(body.items);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
```

Install dependencies:
```bash
bun add @kubernetes/client-node
```

### Update Components

Replace mock data imports with API calls:

```typescript
// In components/pages/docker.tsx
useEffect(() => {
  fetch('/api/docker')
    .then(res => res.json())
    .then(data => setContainers(data));
}, []);
```

## 🛠️ Tech Stack

- **Framework**: [Next.js 16](https://nextjs.org/) with App Router
- **Runtime**: [Bun](https://bun.sh/) - Fast JavaScript runtime
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS 4](https://tailwindcss.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Bundler**: Turbopack (Next.js built-in)

## 📱 Responsive Design

The application is fully responsive with breakpoints:

- **Mobile**: < 768px (Sidebar becomes drawer)
- **Tablet**: 768px - 1024px
- **Desktop**: > 1024px

## 🎯 Features Roadmap

- [ ] Real-time WebSocket updates
- [ ] Container terminal (exec)
- [ ] Docker Compose support
- [ ] Image build functionality
- [ ] Multi-cluster Kubernetes support
- [ ] User authentication
- [ ] Role-based access control (RBAC)
- [ ] Metrics and monitoring
- [ ] Export/Import configurations
- [ ] Toast notifications system

## 🔒 Security Considerations

⚠️ **Important**: This is a demo application. For production use:

- Implement authentication (NextAuth.js, Clerk, etc.)
- Add API rate limiting
- Use HTTPS/TLS
- Implement RBAC
- Validate all inputs
- Add audit logging
- Secure Docker socket access
- Use Kubernetes service accounts

## 🌟 Recommended Alternatives

If you need production-ready solutions:

### Docker Management
- **[Portainer](https://www.portainer.io/)** - Most popular, feature-rich
- **[Yacht](https://yacht.sh/)** - Minimal and elegant
- **[Dockge](https://github.com/louislam/dockge)** - Stack-oriented

### Kubernetes Management
- **[Lens](https://k8slens.dev/)** - Best desktop IDE
- **[K9s](https://k9scli.io/)** - Terminal UI
- **[Rancher](https://rancher.com/)** - Enterprise platform
- **[Kubernetes Dashboard](https://kubernetes.io/docs/tasks/access-application-cluster/web-ui-dashboard/)** - Official

## 🤝 Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest features
- Submit pull requests
- Improve documentation

## 📄 License

MIT License - feel free to use this project for learning or as a starting point.

## 🙏 Acknowledgments

- Next.js team for the amazing framework
- Bun team for the fast runtime
- Tailwind CSS for the utility-first CSS
- Docker and Kubernetes communities

---

**Built with ❤️ using Next.js 16, Bun, and Tailwind CSS**

## 📞 Support

For questions or issues:
- Check the [Next.js Documentation](https://nextjs.org/docs)
- Read [Bun Documentation](https://bun.sh/docs)
- Review [Docker API Docs](https://docs.docker.com/engine/api/)
- Explore [Kubernetes API Docs](https://kubernetes.io/docs/reference/)
