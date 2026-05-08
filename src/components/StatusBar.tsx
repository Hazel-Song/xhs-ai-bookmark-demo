export default function StatusBar() {
  return (
    <div className="flex items-center justify-between px-6 pt-3 pb-1 h-[54px] relative">
      {/* 时间 */}
      <span className="text-[14px] font-semibold text-gray-900">9:41</span>

      {/* 灵动岛 */}
      <div className="absolute left-1/2 -translate-x-1/2 top-3 w-[120px] h-[34px] bg-black rounded-[17px]" />

      {/* 右侧图标 */}
      <div className="flex items-center gap-1.5">
        {/* 信号 */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <rect x="0" y="8" width="3" height="4" rx="1" fill="#1A1A1A" />
          <rect x="4.5" y="5" width="3" height="7" rx="1" fill="#1A1A1A" />
          <rect x="9" y="2" width="3" height="10" rx="1" fill="#1A1A1A" />
          <rect x="13.5" y="0" width="3" height="12" rx="1" fill="#1A1A1A" />
        </svg>
        {/* WiFi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M8 10.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" fill="#1A1A1A" />
          <path d="M4.5 7.5a5 5 0 017 0" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M2 5a8 8 0 0112 0" stroke="#1A1A1A" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
        {/* 电池 */}
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x="0.5" y="0.5" width="21" height="11" rx="2.5" stroke="#1A1A1A" strokeOpacity="0.35" />
          <rect x="2" y="2" width="18" height="8" rx="1.5" fill="#1A1A1A" />
          <path d="M23 4v4a2 2 0 000-4z" fill="#1A1A1A" fillOpacity="0.4" />
        </svg>
      </div>
    </div>
  )
}
