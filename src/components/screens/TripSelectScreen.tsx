"use client"

import { useState, useRef } from "react"
import { motion } from "framer-motion"
import { mockPlans } from "@/data/mock"
import type { ScreenName } from "@/app/page"

interface Props {
  onNavigate: (screen: ScreenName, dir?: "forward" | "backward") => void
}

export default function TripSelectScreen({ onNavigate }: Props) {
  const [selected, setSelected] = useState<string[]>(["plan1"])
  const [activeIndex, setActiveIndex] = useState(0)
  const scrollRef = useRef<HTMLDivElement>(null)

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id]
    )
  }

  const handleScroll = () => {
    if (!scrollRef.current) return
    const el = scrollRef.current
    const cardWidth = el.scrollWidth / mockPlans.length
    const index = Math.round(el.scrollLeft / cardWidth)
    setActiveIndex(index)
  }

  return (
    <div className="h-full flex flex-col bg-white">
      {/* 顶部 */}
      <div className="px-4 pt-2 pb-3">
        <button onClick={() => onNavigate("album", "backward")}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M13 4l-6 6 6 6" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <h2 className="text-[18px] font-bold mt-3 text-center">选择你的行程方案</h2>
        <p className="text-[13px] text-gray-500 mt-1 text-center">
          AI 根据你的收藏生成了 {mockPlans.length} 个方案，可多选组合
        </p>
      </div>

      {/* 卡片轮播区域 */}
      <div className="flex-1 flex flex-col justify-center overflow-hidden">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory px-[60px] py-4 hide-scrollbar"
        >
          {mockPlans.map((plan) => {
            const isSelected = selected.includes(plan.id)
            return (
              <div
                key={plan.id}
                className="flex-shrink-0 w-[260px] snap-center"
              >
                <motion.div
                  whileTap={{ scale: 0.97 }}
                  onClick={() => toggleSelect(plan.id)}
                  className={`relative rounded-[20px] overflow-hidden cursor-pointer transition-all ${
                    isSelected
                      ? "ring-2 ring-[#FF2442] shadow-[0_4px_20px_rgba(255,36,66,0.2)]"
                      : "ring-1 ring-gray-200"
                  }`}
                >
                  {/* 卡片封面图 */}
                  <div className="h-[320px] relative overflow-hidden">
                    {plan.image ? (
                      <img
                        src={plan.image}
                        alt={plan.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="placeholder-image w-full h-full flex items-center justify-center">
                        <svg width="32" height="32" viewBox="0 0 24 24" fill="none" opacity="0.2">
                          <rect x="3" y="3" width="18" height="18" rx="2" stroke="#999" strokeWidth="1.5" />
                          <circle cx="8.5" cy="8.5" r="2" stroke="#999" strokeWidth="1.5" />
                          <path d="M3 16l4-4 3 3 4-4 7 7v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-3z" stroke="#999" strokeWidth="1.5" />
                        </svg>
                      </div>
                    )}

                    {/* 选中角标 */}
                    {isSelected && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute top-3 right-3 w-7 h-7 rounded-full ai-gradient flex items-center justify-center shadow-md"
                      >
                        <svg width="14" height="14" viewBox="0 0 12 12" fill="none">
                          <path d="M2 6l3 3 5-5" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </motion.div>
                    )}

                    {/* 时长标签 */}
                    <div className="absolute bottom-3 left-3 bg-black/50 backdrop-blur-sm text-white text-[11px] px-2.5 py-1 rounded-full">
                      {plan.duration}
                    </div>
                  </div>
                </motion.div>

                {/* 卡片下方文字 */}
                <div className="mt-3 px-1">
                  <h3 className="text-[15px] font-semibold text-gray-900 leading-tight">
                    {plan.title}
                  </h3>
                  <p className="text-[12px] text-gray-500 mt-1 line-clamp-2">
                    {plan.description}
                  </p>
                </div>
              </div>
            )
          })}
        </div>

        {/* 分页指示器 */}
        <div className="flex justify-center gap-1.5 mt-2">
          {mockPlans.map((_, i) => (
            <div
              key={i}
              className={`h-[5px] rounded-full transition-all duration-300 ${
                activeIndex === i
                  ? "w-4 bg-[#FF2442]"
                  : "w-[5px] bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>

      {/* 底部固定按钮 */}
      <div className="px-4 pb-8 pt-4">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => onNavigate("tripMap")}
          disabled={selected.length === 0}
          className={`w-full h-[48px] rounded-full text-[15px] font-medium flex items-center justify-center gap-2 transition-all ${
            selected.length > 0
              ? "ai-gradient text-white shadow-[0_4px_12px_rgba(255,36,66,0.25)]"
              : "bg-gray-200 text-gray-400"
          }`}
        >
          生成我的行程
          {selected.length > 0 && (
            <span className="bg-white/20 px-1.5 py-0.5 rounded-full text-[12px]">
              {selected.length}
            </span>
          )}
        </motion.button>
      </div>
    </div>
  )
}
