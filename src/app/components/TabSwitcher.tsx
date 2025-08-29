// src/components/TabSwitcher.tsx
'use client';

interface TabSwitcherProps {
  tabs: string[];
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const TabSwitcher = ({ tabs, activeTab, setActiveTab }: TabSwitcherProps) => {
  return (
    <div className="border-b border-border-soft">
      <nav className="-mb-px flex gap-6 max-w-md mx-auto px-4" aria-label="Tabs">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`
              shrink-0 border-b-2 px-1 pb-4 text-sm font-medium
              transition-colors duration-200
              ${
                activeTab === tab
                  ? 'border-primary-teal text-primary-teal'
                  : 'border-transparent text-subtle-text hover:border-gray-300 hover:text-dark-text'
              }
            `}
          >
            {tab}
          </button>
        ))}
      </nav>
    </div>
  );
};