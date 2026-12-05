import './styles/main.css';
import { ACCENT_CYCLE_DURATION_MS } from './config/uiConfig.ts';
import { BracketTabsComponent } from './ui/components/BracketTabs.ts';
import { CravingListComponent } from './ui/components/CravingList.ts';
import { DashboardComponent } from './ui/components/Dashboard.ts';
import { FooterComponent } from './ui/components/Footer.ts';
import { HeaderComponent } from './ui/components/Header.ts';
import { InstallModalComponent } from './ui/components/InstallModal.ts';
import { NextUpCravingComponent } from './ui/components/NextUpCraving.ts';
import { ShareModalComponent } from './ui/components/ShareModal.ts';

function initApp() {
  const appEl = document.getElementById('app');
  if (!appEl) return;

  appEl.className = 'app-container';
  document.documentElement.style.setProperty('--accent-cycle-duration', `${ACCENT_CYCLE_DURATION_MS}ms`);

  // Create containers for each component
  const headerContainer = document.createElement('div');
  const nextUpContainer = document.createElement('div');
  const dashboardContainer = document.createElement('div');
  const bracketTabsContainer = document.createElement('div');
  const cravingListContainer = document.createElement('div');
  const footerContainer = document.createElement('div');

  appEl.appendChild(headerContainer);
  appEl.appendChild(nextUpContainer);
  appEl.appendChild(dashboardContainer);
  appEl.appendChild(bracketTabsContainer);
  appEl.appendChild(cravingListContainer);
  appEl.appendChild(footerContainer);

  const shareModal = new ShareModalComponent();
  const installModal = new InstallModalComponent();

  // Instantiate components
  new HeaderComponent(headerContainer, () => shareModal.open(), installModal);
  new NextUpCravingComponent(nextUpContainer);
  new DashboardComponent(dashboardContainer);
  new BracketTabsComponent(bracketTabsContainer);
  new CravingListComponent(cravingListContainer);
  new FooterComponent(footerContainer);

  // Register PWA service worker
  if ('serviceWorker' in navigator && window.location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('./sw.js')
        .then((reg) => {
          reg.update();
          console.log('[PWA] Service Worker registered with scope:', reg.scope);
        })
        .catch((err) => {
          console.warn('[PWA] Service Worker registration failed:', err);
        });
    });
  }
}

document.addEventListener('DOMContentLoaded', initApp);
