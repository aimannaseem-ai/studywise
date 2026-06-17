import React, { useState } from 'react';
import Navbar from './Navbar';
import Sidebar from './Sidebar';

const Layout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <div>
      <Navbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <Sidebar open={sidebarOpen} />
      <main style={{
        marginTop: 64,
        marginLeft: sidebarOpen ? 240 : 0,
        transition: 'margin-left 0.3s ease',
        minHeight: 'calc(100vh - 64px)',
        background: '#f0f4f8',
        padding: 0
      }}>
        {children}
      </main>
    </div>
  );
};

export default Layout;