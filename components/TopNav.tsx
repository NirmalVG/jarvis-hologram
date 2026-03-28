import type { Tab } from "@/app/page"

interface Props {
  activeTab: Tab
  onTabChange: (tab: Tab) => void
}

const tabs: Tab[] = ["DIAGNOSTICS", "TACTICAL", "ARMOR", "NETWORK"]

export default function TopNav({ activeTab, onTabChange }: Props) {
  return (
    <div className="absolute top-0 left-0 right-0 h-10 border-b border-stark-border flex items-center px-4 z-50 bg-stark-bg/90 backdrop-blur-sm">
      {/* System ID — hidden on small screens to save space */}
      <div className="font-orbitron text-xs font-bold text-stark-cyan tracking-widest whitespace-nowrap hidden sm:block">
        SYS_ID: J.A.R.V.I.S. // KERNEL V4.2.1
      </div>

      {/* Short version on mobile */}
      <div className="font-orbitron text-xs font-bold text-stark-cyan tracking-widest sm:hidden">
        J.A.R.V.I.S.
      </div>

      {/* Nav tabs */}
      <div className="flex items-center gap-4 sm:gap-8 ml-4 sm:ml-10 overflow-x-auto">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => onTabChange(tab)}
            className={`font-mono text-xs tracking-widest whitespace-nowrap transition-colors pb-0.5 ${
              activeTab === tab
                ? "text-stark-cyan border-b-2 border-stark-cyan"
                : "text-stark-textdim hover:text-stark-text"
            }`}
          >
            {/* Shorter labels on mobile */}
            <span className="sm:hidden">{tab.slice(0, 4)}</span>
            <span className="hidden sm:inline">{tab}</span>
          </button>
        ))}
      </div>

      {/* Right icons — hidden on mobile */}
      <div className="ml-auto hidden sm:flex items-center gap-4 text-stark-text">
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <rect x="0" y="0" width="6" height="6" />
          <rect x="10" y="0" width="6" height="6" />
          <rect x="0" y="10" width="6" height="6" />
          <rect x="10" y="10" width="6" height="6" />
        </svg>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor">
          <rect x="0" y="10" width="3" height="6" />
          <rect x="4.5" y="7" width="3" height="9" />
          <rect x="9" y="4" width="3" height="12" />
          <rect x="13.5" y="1" width="3" height="15" />
        </svg>
        <svg width="14" height="16" viewBox="0 0 14 16" fill="currentColor">
          <path d="M7 0C4.2 0 2 2.2 2 5c0 4 5 11 5 11s5-7 5-11c0-2.8-2.2-5-5-5zm0 7.5C5.6 7.5 4.5 6.4 4.5 5S5.6 2.5 7 2.5 9.5 3.6 9.5 5 8.4 7.5 7 7.5z" />
        </svg>
      </div>
    </div>
  )
}
