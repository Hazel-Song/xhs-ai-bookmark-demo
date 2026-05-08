interface BottomNavProps {
  activeTab?: string
}

export default function BottomNav({ activeTab = "me" }: BottomNavProps) {
  const tabs = [
    { id: "home", label: "首页", icon: "home" },
    { id: "discover", label: "发现", icon: "search" },
    { id: "post", label: "", icon: "plus" },
    { id: "shop", label: "购物", icon: "shop" },
    { id: "me", label: "我", icon: "me" },
  ]

  return (
    <div className="flex items-end justify-around px-4 pt-2 pb-[34px] h-[83px] border-t border-gray-300/50 bg-white">
      {tabs.map((tab) => (
        <div key={tab.id} className="flex flex-col items-center gap-0.5">
          {tab.id === "post" ? (
            <div className="w-[44px] h-[28px] bg-xhs-red rounded-[8px] flex items-center justify-center -mt-1">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M9 3v12M3 9h12" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
            </div>
          ) : (
            <>
              <div className="w-6 h-6 flex items-center justify-center">
                {tab.icon === "home" && (
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <path d="M3 9l8-6 8 6v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" stroke={activeTab === tab.id ? "#1A1A1A" : "#999"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                {tab.icon === "search" && (
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <circle cx="10" cy="10" r="6" stroke={activeTab === tab.id ? "#1A1A1A" : "#999"} strokeWidth="1.8" />
                    <path d="M14.5 14.5L18 18" stroke={activeTab === tab.id ? "#1A1A1A" : "#999"} strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                )}
                {tab.icon === "shop" && (
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <path d="M4 7h14l-1.5 10H5.5L4 7z" stroke={activeTab === tab.id ? "#1A1A1A" : "#999"} strokeWidth="1.8" strokeLinejoin="round" />
                    <path d="M8 7V5a3 3 0 016 0v2" stroke={activeTab === tab.id ? "#1A1A1A" : "#999"} strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                )}
                {tab.icon === "me" && (
                  <svg width="22" height="22" viewBox="0 0 22 22" fill="none">
                    <circle cx="11" cy="8" r="3.5" stroke={activeTab === tab.id ? "#1A1A1A" : "#999"} strokeWidth="1.8" />
                    <path d="M4 19c0-3.5 3-6 7-6s7 2.5 7 6" stroke={activeTab === tab.id ? "#1A1A1A" : "#999"} strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                )}
              </div>
              <span className={`text-[10px] ${activeTab === tab.id ? "text-gray-900 font-medium" : "text-gray-500"}`}>
                {tab.label}
              </span>
            </>
          )}
        </div>
      ))}
    </div>
  )
}
