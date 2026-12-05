import {
  AppProvider,
  useAppDispatch,
  useAppState,
} from './context/AppProvider.jsx';
import EvidencePage from './features/evidence/EvidencePage.jsx';
import RealtimeRoomPage from './features/messages/RealtimeRoomPage.jsx';
import ReelsPage from './features/reels/ReelsPage.jsx';

const tabs = [
  { id: 'reels', label: 'Reels' },
  { id: 'evidence', label: 'Evidence' },
  { id: 'messages', label: 'Messages' },
];

function ThemeToggle() {
  const dispatch = useAppDispatch();

  return (
    <button
      className="theme-toggle"
      type="button"
      onClick={() => dispatch({ type: 'TOGGLE_THEME' })}
    >
      Chuyển giao diện
    </button>
  );
}

function TabNavigation() {
  const { activeTab } = useAppState();
  const dispatch = useAppDispatch();

  return (
    <nav className="tabs" aria-label="Khu vực nội dung">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          className="tab"
          type="button"
          aria-current={activeTab === tab.id ? 'page' : undefined}
          onClick={() => dispatch({ type: 'SET_ACTIVE_TAB', payload: tab.id })}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  );
}

function ActivePanel() {
  const { activeTab } = useAppState();

  if (activeTab === 'evidence') {
    return <EvidencePage />;
  }

  if (activeTab === 'reels') {
    return <ReelsPage />;
  }

  if (activeTab === 'messages') {
    return <RealtimeRoomPage />;
  }

  const label = tabs.find((tab) => tab.id === activeTab)?.label ?? 'Reels';

  return (
    <main className="panel" aria-live="polite">
      <p className="eyebrow">EXERCISE 0.1 · STATE MANAGEMENT</p>
      <h1>{label}</h1>
      <p className="intro">
        Bộ khung useReducer thuần với context state và dispatch được tách riêng.
      </p>
    </main>
  );
}

function DashboardShell() {
  return (
    <div className="welcome">
      <header className="topbar">
        <p className="eyebrow">UIT · S3T · LAB 05</p>
        <ThemeToggle />
      </header>
      <TabNavigation />
      <ActivePanel />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <DashboardShell />
    </AppProvider>
  );
}
