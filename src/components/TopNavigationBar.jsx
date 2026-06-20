import { Icon } from '@iconify/react';

const pageIconMap = {
  home: 'solar:home-angle-outline',
  accounts: 'solar:user-rounded-outline',
  business: 'solar:case-round-minimalistic-outline',
  attendance: 'solar:clock-circle-outline',
  payroll: 'solar:wallet-outline',
  reports: 'solar:chart-outline',
  'audit-log': 'solar:rounded-magnifer-outline',
};

function getInitials(name = '') {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((n) => n[0].toUpperCase())
    .join('');
}

function formatBreadcrumb(page = 'home') {
  const label = page.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  return label;
}

export default function TopNavigationBar({ activePage = 'home', userName = 'Anne Gallosa', notificationCount = 0 }) {
  const initials = getInitials(userName);
  const breadcrumb = formatBreadcrumb(activePage);
  const pageIcon = pageIconMap[activePage];

  return (
    <header
      className="sticky top-0 z-50 flex items-center justify-between px-6 py-3"
      style={{
        backgroundColor: '#F7F7F7',
        borderTopLeftRadius: '24px',
        borderTopRightRadius: '24px',
        border: '1px solid #E6E6E6',
        borderBottom: 'none',
        minHeight: '64px',
      }}
    >
      <div className="flex items-center gap-1.5">
        <span
          style={{
            fontFamily: "'SF Pro Text', -apple-system, sans-serif",
            fontSize: '14px',
            fontWeight: 400,
            color: '#ABABAB',
          }}
        >
          <Icon icon="solar:alt-arrow-right-outline" width="18" height="18" color="#ABABAB" style={{ marginRight: '4px' }} />
        </span>
        {pageIcon && (
          <Icon icon={pageIcon} width="18" height="18" color="#696969" style={{ marginRight: '4px' }} />
        )}
        <span
          style={{
            fontFamily: "'SF Pro Text', -apple-system, sans-serif",
            fontSize: '14px',
            fontWeight: 500,
            color: '#696969',
          }}
        >
          {breadcrumb}
        </span>
      </div>

      <div className="flex items-center gap-2">
        <button
          className="relative flex items-center justify-center w-14 h-12 rounded-full hover:bg-[#F5F5F5] transition-colors duration-200"
          aria-label="Notifications"
        >
          <svg icon="mage:notification-bell" width="30" height="30" viewBox="0 0 24 24" style={{ color: '#696969' }}>
            <g fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1">
              <path d="M11.962 17.986h6.81a1.555 1.555 0 0 0 1.512-2.175c-.36-1.088-1.795-2.393-1.795-3.677c0-2.85 0-3.6-1.404-5.276a5 5 0 0 0-1.653-1.283l-.783-.38a1.1 1.1 0 0 1-.511-.73a2.023 2.023 0 0 0-2.176-1.707a2.023 2.023 0 0 0-2.12 1.707a1.09 1.09 0 0 1-.567.73l-.783.38A5 5 0 0 0 6.84 6.858c-1.403 1.676-1.403 2.426-1.403 5.276c0 1.284-1.37 2.458-1.73 3.611c-.217.697-.337 2.241 1.48 2.241z"></path>
              <path d="M15.225 17.986a3.2 3.2 0 0 1-3.263 3.263A3.195 3.195 0 0 1 8.7 17.986"></path>
            </g>
          </svg>
          {notificationCount > 0 && (
            <span
              className="absolute w-2.5 h-2.5 rounded-full"
              style={{ backgroundColor: '#F8706C', top: '10px', right: '14px' }}
            />
          )}
        </button>

        {/* Avatar + Name */}
        <div className="flex items-center gap-4">
          <div
            className="w-11 h-11 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ backgroundColor: '#D0EEAD' }}
          >
            <span
              style={{
                fontFamily: "'SF Pro Display'",
                fontVariationSettings: '"wdth" 125',
                fontSize: '15px',
                fontWeight: 400,
                color: '#1D372A',
                lineHeight: 1,
                display: 'inline-block',
                transform: 'scaleX(1.22)',
                transformOrigin: 'center',
              }}
            >
              AR
            </span>
          </div>

          <span
            style={{
              fontFamily: "'SF Pro Text', -apple-system, sans-serif",
              fontSize: '14px',
              fontWeight: 500,
              color: '#1B1B1B',
              whiteSpace: 'nowrap',
            }}
          >
            {userName}
          </span>
        </div>
      </div>
    </header>
  );
}
