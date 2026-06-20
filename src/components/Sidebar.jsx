import { useState } from 'react';
import { Icon } from '@iconify/react';
import logoImg from '../assets/images/HeyAnne Logo Wordmark.png';

const navLinks = [
  { label: 'Home',       icon: 'solar:home-angle-outline',                  path: 'home' },
  { label: 'Accounts',   icon: 'solar:user-rounded-outline',                path: 'accounts' },
  { label: 'Business',   icon: 'solar:case-round-minimalistic-outline',     path: 'business' },
  { label: 'Attendance', icon: 'solar:clock-circle-outline',                path: 'attendance' },
  { label: 'Payroll',    icon: 'solar:wallet-outline',                      path: 'payroll' },
  { label: 'Reports',    icon: 'solar:chart-outline',                       path: 'reports' },
  { label: 'Audit Log',  icon: 'solar:rounded-magnifer-outline',            path: 'audit-log' },
];

export default function Sidebar({ activePage = 'home', onNavigate, onLogout }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className="flex flex-col h-screen flex-shrink-0 transition-all duration-300 ease-in-out"
      style={{
        width: collapsed ? '80px' : '240px',
        backgroundColor: '#F7F7F7',
        border: '1px solid #E6E6E6',
        borderTopRightRadius: '32px',
        borderBottomRightRadius: '32px',
        borderLeft: 'none',
      }}
    >

      <div className={`flex items-center ${collapsed ? 'justify-center' : 'justify-between'} px-5 pt-6 pb-4`}>
        {!collapsed && (
          <img
            src={logoImg}
            alt="HeyAnne Logo"
            className="h-10 w-auto object-contain transition-all duration-300"
          />
        )}
        <button
          onClick={() => setCollapsed((prev) => !prev)}
          className={`flex items-center justify-center w-8 h-8 rounded-full hover:bg-[#E6E6E6] transition-all duration-200${!collapsed ? ' ml-auto' : ''}`}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          <Icon
            icon="solar:sidebar-minimalistic-linear"
            width="20"
            height="20"
            color="#838383"
            style={{ transform: collapsed ? 'rotate(180deg)' : 'rotate(0deg)', transition: 'transform 0.3s ease' }}
          />
        </button>
      </div>

      {!collapsed && (
        <p
          className="px-6 pt-3 pb-1 uppercase tracking-widest"
          style={{ fontFamily: "'SF Pro Text', -apple-system, sans-serif", fontSize: '12px', fontWeight: 400, color: '#1B1B1B' }}
        >
          Menu
        </p>
      )}

      <nav className="flex flex-col gap-1 px-3 mt-1 flex-1">
        {navLinks.map(({ label, icon, path }) => {
          const isActive = activePage === path;
          return (
            <button
              key={path}
              onClick={() => onNavigate?.(path)}
              title={collapsed ? label : undefined}
              className="flex items-center gap-3 w-full text-left transition-all duration-200 group"
              style={{
                padding: collapsed ? '6px' : '5px 12px',
                borderRadius: '10px',
                justifyContent: collapsed ? 'center' : 'flex-start',
                backgroundColor: isActive ? '#FFFFFF' : 'transparent',
                border: isActive ? '1px solid #DEDEDE' : '1px solid transparent',
                color: isActive ? '#1B1B1B' : '#696969',
              }}
            >
              <Icon
                icon={icon}
                width="20"
                height="20"
                color={isActive ? '#1B1B1B' : '#696969'}
                style={{ flexShrink: 0 }}
              />
              {!collapsed && (
                <span
                  style={{
                    fontFamily: "'SF Pro Text', -apple-system, sans-serif",
                    fontSize: '14px',
                    fontWeight: 500,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                  }}
                >
                  {label}
                </span>
              )}
            </button>
          );
        })}
      </nav>


      <div className="px-3 pb-6 mt-auto">
        <button
          onClick={onLogout}
          title={collapsed ? 'Log Out' : undefined}
          className="flex items-center gap-3 w-full text-left transition-all duration-200"
          style={{
            padding: collapsed ? '10px' : '9px 12px',
            borderRadius: '10px',
            justifyContent: collapsed ? 'center' : 'flex-start',
            backgroundColor: 'transparent',
            border: '1px solid transparent',
            color: '#696969',
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.backgroundColor = '#FFFFFF';
            e.currentTarget.style.border = '1px solid #DEDEDE';
            e.currentTarget.style.color = '#1B1B1B';
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.border = '1px solid transparent';
            e.currentTarget.style.color = '#696969';
          }}
        >
          <Icon
            icon="solar:logout-2-outline"
            width="20"
            height="20"
            color="currentColor"
            style={{ flexShrink: 0 }}
          />
          {!collapsed && (
            <span
              style={{
                fontFamily: "'SF Pro Text', -apple-system, sans-serif",
                fontSize: '14px',
                fontWeight: 400,
                whiteSpace: 'nowrap',
              }}
            >
              Log Out
            </span>
          )}
        </button>
      </div>
    </aside>
  );
}
