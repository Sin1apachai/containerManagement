'use client';

import { useState } from 'react';
import Sidebar from '@/components/sidebar';
import Header from '@/components/header';
import Dashboard from '@/components/pages/dashboard';
import DockerPage from '@/components/pages/docker';
import KubernetesPage from '@/components/pages/kubernetes';
import ImagesPage from '@/components/pages/images';
import NetworksPage from '@/components/pages/networks';
import VolumesPage from '@/components/pages/volumes';

export type PageType = 'dashboard' | 'docker' | 'kubernetes' | 'images' | 'networks' | 'volumes';

export default function Home() {
  const [currentPage, setCurrentPage] = useState<PageType>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'docker':
        return <DockerPage />;
      case 'kubernetes':
        return <KubernetesPage />;
      case 'images':
        return <ImagesPage />;
      case 'networks':
        return <NetworksPage />;
      case 'volumes':
        return <VolumesPage />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <>
      {/* Background Effects */}
      <div className="bg-gradient"></div>
      <div className="bg-grid"></div>

      <div className="app-container">
        <Sidebar
          currentPage={currentPage}
          setCurrentPage={setCurrentPage}
          isOpen={sidebarOpen}
          setIsOpen={setSidebarOpen}
        />

        <main className="main-content">
          <Header
            currentPage={currentPage}
            toggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          />

          <div className="page-content">
            {renderPage()}
          </div>
        </main>
      </div>
    </>
  );
}
