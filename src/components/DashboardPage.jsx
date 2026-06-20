import { useState } from 'react';
import Sidebar from './Sidebar';
import TopNavigationBar from './TopNavigationBar';

export default function DashboardPage({ onLogout, userName = 'Anne Reyes' }) {
  const [activePage, setActivePage] = useState('home');

  return (
    <div className="flex h-screen w-screen overflow-hidden" style={{ backgroundColor: '#F8F9FE' }}>
      {/* Sidebar */}
      <Sidebar
        activePage={activePage}
        onNavigate={setActivePage}
        onLogout={onLogout}
      />

      {/* Main content area */}
      <div className="flex flex-col flex-1 overflow-hidden" style={{ margin: '17px' }}>
        {/* Top Nav Bar */}
        <TopNavigationBar activePage={activePage} userName={userName} notificationCount={3} />

        {/* Page content scrollable area */}
        <main className="flex-1 overflow-y-auto">
          {/* Placeholder content */}
          <div
            className="w-full h-full min-h-[400px] flex items-center justify-center"
            style={{ backgroundColor: '#F7F7F7', border: '1px solid #E6E6E6' }}
          >
            <p
              style={{
                fontFamily: "'SF Pro Text', -apple-system, sans-serif",
                fontSize: '15px',
                color: '#ABABAB',
              }}
            >
              {activePage.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase())} page contents coming soon.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
