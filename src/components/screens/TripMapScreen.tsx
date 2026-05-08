"use client"

import { useState, useRef, useEffect } from "react"
import { motion } from "framer-motion"
import { mockSpots } from "@/data/mock"
import { staggerContainer, staggerItem } from "@/lib/animations"
import type { ScreenName } from "@/app/page"

interface Props {
  onNavigate: (screen: ScreenName, dir?: "forward" | "backward") => void
}

export default function TripMapScreen({ onNavigate }: Props) {
  const [activeSpot, setActiveSpot] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  // 点击 pin 时滚动到对应卡片
  useEffect(() => {
    if (!scrollRef.current) return
    const container = scrollRef.current
    const cards = container.children
    if (cards[activeSpot]) {
      const card = cards[activeSpot] as HTMLElement
      container.scrollTo({
        left: card.offsetLeft - 16,
        behavior: "smooth",
      })
    }
  }, [activeSpot])

  return (
    <div className="h-full flex flex-col bg-white">
      {/* 顶部导航 */}
      <div className="px-4 pt-2 pb-2 flex items-center justify-between z-10">
        <button onClick={() => onNavigate("tripSelect", "backward")}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M13 4l-6 6 6 6" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="text-[14px] font-semibold">我的行程</span>
        <button className="text-[13px] text-[#FF2442] font-medium">分享</button>
      </div>

      {/* 地图区域 */}
      <div className="relative flex-1 min-h-[320px] bg-[#f0ede8] overflow-hidden">
        {/* 模拟地图底图 */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#f6f3ee] to-[#ebe7e1]" />
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
            {/* 区块填充 - 模拟建筑区域 */}
            <rect x="20" y="80" width="60" height="40" rx="2" fill="#e8e4de" />
            <rect x="100" y="60" width="80" height="50" rx="2" fill="#e8e4de" />
            <rect x="200" y="100" width="70" height="60" rx="2" fill="#e8e4de" />
            <rect x="300" y="80" width="50" height="45" rx="2" fill="#e8e4de" />
            <rect x="40" y="180" width="90" height="55" rx="2" fill="#e8e4de" />
            <rect x="160" y="200" width="60" height="70" rx="2" fill="#e8e4de" />
            <rect x="250" y="180" width="100" height="50" rx="2" fill="#e8e4de" />
            <rect x="60" y="290" width="70" height="50" rx="2" fill="#e8e4de" />
            <rect x="180" y="300" width="80" height="60" rx="2" fill="#e8e4de" />
            <rect x="300" y="270" width="60" height="80" rx="2" fill="#e8e4de" />
            {/* 主要道路 - 横向 */}
            <path d="M0 130 L400 130" stroke="#fff" strokeWidth="4" fill="none" />
            <path d="M0 130 L400 130" stroke="#d9d5cf" strokeWidth="0.5" fill="none" />
            <path d="M0 250 L400 250" stroke="#fff" strokeWidth="3.5" fill="none" />
            <path d="M0 250 L400 250" stroke="#d9d5cf" strokeWidth="0.5" fill="none" />
            <path d="M0 370 L400 370" stroke="#fff" strokeWidth="3" fill="none" />
            {/* 主要道路 - 纵向 */}
            <path d="M120 0 L120 400" stroke="#fff" strokeWidth="3.5" fill="none" />
            <path d="M120 0 L120 400" stroke="#d9d5cf" strokeWidth="0.5" fill="none" />
            <path d="M240 0 L240 400" stroke="#fff" strokeWidth="4" fill="none" />
            <path d="M240 0 L240 400" stroke="#d9d5cf" strokeWidth="0.5" fill="none" />
            <path d="M350 0 L350 400" stroke="#fff" strokeWidth="3" fill="none" />
            {/* 次要道路 */}
            <path d="M0 60 L400 60" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
            <path d="M0 190 L400 190" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
            <path d="M0 310 L400 310" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
            <path d="M60 0 L60 400" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
            <path d="M180 0 L180 400" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
            <path d="M300 0 L300 400" stroke="#fff" strokeWidth="2" fill="none" opacity="0.7" />
            {/* 黄浦江 */}
            <path d="M0 95 Q80 85 140 100 Q200 115 260 105 Q320 95 400 110" stroke="#a8cfe0" strokeWidth="12" fill="none" opacity="0.5" />
            <path d="M0 95 Q80 85 140 100 Q200 115 260 105 Q320 95 400 110" stroke="#c2dff0" strokeWidth="8" fill="none" opacity="0.4" />
            {/* 绿地/公园 */}
            <ellipse cx="80" cy="320" rx="25" ry="20" fill="#d4e8d0" opacity="0.5" />
            <ellipse cx="320" cy="350" rx="30" ry="18" fill="#d4e8d0" opacity="0.5" />
            {/* 地名标注 */}
            <text x="30" y="145" fontSize="6" fill="#999" fontFamily="sans-serif">南京西路</text>
            <text x="245" y="125" fontSize="6" fill="#999" fontFamily="sans-serif">南京东路</text>
            <text x="125" y="255" fontSize="6" fill="#999" fontFamily="sans-serif">淮海中路</text>
            <text x="245" y="255" fontSize="6" fill="#999" fontFamily="sans-serif">延安东路</text>
          </svg>
        </div>

        {/* 路线连线 */}
        <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
          {mockSpots.slice(0, -1).map((spot, i) => {
            const next = mockSpots[i + 1]
            return (
              <motion.line
                key={`line-${i}`}
                x1={`${spot.coordinates[0]}%`}
                y1={`${spot.coordinates[1]}%`}
                x2={`${next.coordinates[0]}%`}
                y2={`${next.coordinates[1]}%`}
                stroke="#FF2442"
                strokeWidth="2"
                strokeDasharray="6 3"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 0.6 }}
                transition={{ delay: 0.3 + i * 0.2, duration: 0.5 }}
              />
            )
          })}
        </svg>

        {/* 地点 Pin */}
        {mockSpots.map((spot, i) => (
          <motion.div
            key={spot.id}
            initial={{ scale: 0, y: -20 }}
            animate={{ scale: 1, y: 0 }}
            transition={{ delay: 0.2 + i * 0.15, type: "spring", damping: 15 }}
            onClick={() => setActiveSpot(i)}
            className="absolute z-10 cursor-pointer"
            style={{
              left: `${spot.coordinates[0]}%`,
              top: `${spot.coordinates[1]}%`,
              transform: "translate(-50%, -100%)",
            }}
          >
            <div
              className={`relative flex flex-col items-center transition-all ${
                activeSpot === i ? "scale-110" : "scale-100"
              }`}
            >
              {/* Pin 主体 */}
              <div
                className={`w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-bold text-white shadow-md transition-all ${
                  activeSpot === i
                    ? "ai-gradient shadow-[0_2px_8px_rgba(255,36,66,0.35)]"
                    : "bg-[#FF2442]/80"
                }`}
              >
                {spot.order}
              </div>
              {/* Pin 尖角 */}
              <div
                className={`w-0 h-0 border-l-[5px] border-r-[5px] border-t-[6px] border-l-transparent border-r-transparent -mt-[1px] ${
                  activeSpot === i ? "border-t-[#FF6B81]" : "border-t-[#FF2442]/80"
                }`}
              />
              {/* 地点名 */}
              {activeSpot === i && (
                <motion.span
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute -top-7 whitespace-nowrap bg-white px-2 py-0.5 rounded-full text-[10px] font-medium text-gray-900 shadow-sm"
                >
                  {spot.name}
                </motion.span>
              )}
            </div>
          </motion.div>
        ))}
      </div>

      {/* 底部卡片轮播 */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        className="px-4 py-3 bg-white border-t border-gray-100"
      >
        <div className="flex items-center justify-between mb-2">
          <span className="text-[13px] font-semibold text-gray-900">
            行程路线 · {mockSpots.length} 个地点
          </span>
          <span className="text-[11px] text-gray-500">
            {activeSpot + 1}/{mockSpots.length}
          </span>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-2 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-1"
        >
          {mockSpots.map((spot, i) => (
            <motion.div
              key={spot.id}
              variants={staggerItem}
              onClick={() => setActiveSpot(i)}
              className={`flex-shrink-0 w-[160px] snap-center rounded-[12px] overflow-hidden cursor-pointer transition-all border ${
                activeSpot === i
                  ? "border-[#FF2442] shadow-[0_2px_8px_rgba(255,36,66,0.15)]"
                  : "border-gray-200"
              }`}
            >
              {/* 封面图 */}
              {spot.image ? (
                <img
                  src={spot.image}
                  alt={spot.name}
                  className="w-full h-[100px] object-cover"
                />
              ) : (
                <div className="w-full h-[100px] placeholder-image flex items-center justify-center">
                  <span className="text-[10px] text-gray-400">{spot.order}</span>
                </div>
              )}
              {/* 文字区 */}
              <div className="p-2">
                <div className="flex items-center gap-1">
                  <span className="w-4 h-4 rounded-full ai-gradient flex items-center justify-center text-[9px] text-white font-bold flex-shrink-0">
                    {spot.order}
                  </span>
                  <p className="text-[12px] font-medium text-gray-900 truncate">
                    {spot.name}
                  </p>
                </div>
                {spot.walkingTime && (
                  <p className="text-[10px] text-gray-400 mt-1 pl-5">
                    {spot.walkingTime}
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
