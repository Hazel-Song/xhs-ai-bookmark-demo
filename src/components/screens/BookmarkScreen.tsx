"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { mockNotes, mockCategories } from "@/data/mock"
import { staggerContainer, staggerItem, slideUp, springTransition } from "@/lib/animations"
import type { ScreenName } from "@/app/page"

interface Props {
  onNavigate: (screen: ScreenName, dir?: "forward" | "backward") => void
}

export default function BookmarkScreen({ onNavigate }: Props) {
  // 一级 Tab：笔记 / 评论 / 收藏 / 赞过
  const primaryTabs = ["笔记", "评论", "收藏", "赞过"]
  const [activePrimaryTab, setActivePrimaryTab] = useState(2) // 默认停留在"收藏"

  // 二级 Tab：笔记 / 专辑 / 合集 / 话题 / 文件（带数字）
  const secondaryTabs = [
    { label: "笔记", count: 1273 },
    { label: "专辑", count: 34 },
    { label: "合集", count: 12 },
    { label: "话题", count: 89 },
    { label: "文件", count: 7 },
  ]
  const [activeSecondaryTab, setActiveSecondaryTab] = useState(0) // 默认停留在"笔记"

  // AI 标签选中状态
  const [activeCategory, setActiveCategory] = useState<string | null>(null)

  // 底部浮层
  const [showSheet, setShowSheet] = useState(false)
  const [browseTimer, setBrowseTimer] = useState<NodeJS.Timeout | null>(null)

  // 当用户选中 AI 标签后，3秒后弹出浮层
  useEffect(() => {
    if (activeCategory) {
      const timer = setTimeout(() => setShowSheet(true), 3000)
      setBrowseTimer(timer)
      return () => clearTimeout(timer)
    } else {
      setShowSheet(false)
      if (browseTimer) clearTimeout(browseTimer)
    }
  }, [activeCategory])

  // 根据选中的 AI 标签筛选笔记
  const filteredNotes = activeCategory
    ? mockNotes.filter((n) => n.category === activeCategory)
    : mockNotes

  const activeCategoryLabel = mockCategories.find((c) => c.id === activeCategory)?.label

  return (
    <div className="h-full flex flex-col bg-white relative">
      {/* 顶部黑色区域 */}
      <div className="bg-black px-4 pt-2 pb-2">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M11 4L6 9l5 5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
          <div className="flex items-center gap-1">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="9" cy="9" r="5.5" stroke="#fff" strokeWidth="1.5" />
              <path d="M13 13l3.5 3.5" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* 一级 Tab 栏：笔记 / 评论 / 收藏 / 赞过 — 居左排列 */}
      <div className="bg-black px-4 flex gap-5 pb-2">
        {primaryTabs.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActivePrimaryTab(i)}
            className={`text-[15px] pb-1.5 relative ${
              activePrimaryTab === i
                ? "font-bold text-white"
                : "font-normal text-white/50"
            }`}
          >
            {tab}
            {activePrimaryTab === i && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-[2.5px] bg-xhs-red rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* 二级 Tab 栏：笔记 / 专辑 / 合集 / 话题 / 文件（带数字） */}
      <div className="px-4 flex gap-4 border-b border-gray-200 mt-0 overflow-x-auto hide-scrollbar">
        {secondaryTabs.map((tab, i) => (
          <button
            key={tab.label}
            onClick={() => setActiveSecondaryTab(i)}
            className={`pb-2.5 pt-3 text-[13px] relative whitespace-nowrap flex items-center gap-1 ${
              activeSecondaryTab === i
                ? "font-semibold text-gray-900"
                : "text-gray-500"
            }`}
          >
            {tab.label}
            <span className={`text-[11px] ${
              activeSecondaryTab === i ? "text-gray-700" : "text-gray-400"
            }`}>
              {tab.count}
            </span>
            {activeSecondaryTab === i && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[2px] bg-xhs-red rounded-full" />
            )}
          </button>
        ))}
      </div>

      {/* AI 推荐标签栏 */}
      <div className="px-4 py-2.5">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          {mockCategories.map((cat) => {
            const isActive = activeCategory === cat.id
            return (
              <motion.button
                key={cat.id}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveCategory(isActive ? null : cat.id)}
                className={`flex-shrink-0 px-3 py-1.5 rounded-full text-[12px] font-medium transition-all ${
                  isActive
                    ? "ai-gradient text-white shadow-[0_2px_8px_rgba(255,36,66,0.25)]"
                    : "bg-gray-100 text-gray-500 border border-gray-200"
                }`}
              >
                {cat.label}
              </motion.button>
            )
          })}
        </div>
        <p className="text-[11px] text-gray-400 mt-2">AI 根据你的收藏内容智能推荐</p>
      </div>

      {/* 筛选状态提示 */}
      <AnimatePresence>
        {activeCategory && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="px-4 pb-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-[12px] text-gray-500">
                已筛选「{activeCategoryLabel}」相关 {filteredNotes.length} 篇
              </span>
              <button
                onClick={() => setActiveCategory(null)}
                className="text-[12px] text-gray-400"
              >
                清除筛选
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 瀑布流笔记 */}
      <motion.div
        variants={staggerContainer}
        initial="initial"
        animate="animate"
        key={activeCategory || "all"}
        className="flex-1 px-4 pb-4 overflow-y-auto hide-scrollbar"
      >
        <div className="columns-2 gap-2">
          {filteredNotes.map((note) => (
            <motion.div
              key={note.id}
              variants={staggerItem}
              className="break-inside-avoid mb-2"
            >
              <div className="bg-white rounded-[12px] overflow-hidden shadow-[var(--shadow-card)] border border-gray-100">
                {/* 封面图 */}
                {note.image ? (
                  <img
                    src={note.image}
                    alt={note.title}
                    className="w-full object-cover"
                    style={{ height: `${note.height}px` }}
                  />
                ) : (
                  <div
                    className="placeholder-image w-full"
                    style={{ height: `${note.height}px` }}
                  >
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" opacity="0.3">
                      <rect x="3" y="3" width="18" height="18" rx="2" stroke="#999" strokeWidth="1.5" />
                      <circle cx="8.5" cy="8.5" r="2" stroke="#999" strokeWidth="1.5" />
                      <path d="M3 16l4-4 3 3 4-4 7 7v1a2 2 0 01-2 2H5a2 2 0 01-2-2v-3z" stroke="#999" strokeWidth="1.5" />
                    </svg>
                  </div>
                )}
                {/* 文字区 */}
                <div className="p-2.5">
                  <p className="text-[13px] font-medium text-gray-900 leading-[1.4] line-clamp-2">
                    {note.title}
                  </p>
                  <div className="flex items-center gap-1.5 mt-2">
                    <div className="w-4 h-4 rounded-full bg-gray-200" />
                    <span className="text-[11px] text-gray-500">{note.author}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* 底部浮层：创建智能专辑 */}
      <AnimatePresence>
        {showSheet && activeCategory && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/20 z-20"
              onClick={() => setShowSheet(false)}
            />
            <motion.div
              variants={slideUp}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={springTransition}
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[20px] px-5 pt-4 pb-8 shadow-[var(--shadow-sheet)] z-30"
            >
              {/* 拖拽条 */}
              <div className="w-9 h-1 bg-gray-300 rounded-full mx-auto mb-5" />

              <div className="text-center">
                <p className="text-[16px] font-semibold text-gray-900 mb-1">
                  把「{activeCategoryLabel}」整理成专辑？
                </p>
                <p className="text-[13px] text-gray-500 mb-5">
                  AI 已为你找到 {filteredNotes.length} 篇相关收藏
                </p>
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={() => onNavigate("album")}
                  className="w-full h-[44px] ai-gradient text-white text-[15px] font-medium rounded-full shadow-[0_4px_12px_rgba(255,36,66,0.25)]"
                >
                  创建智能专辑
                </motion.button>
                <button
                  onClick={() => setShowSheet(false)}
                  className="mt-3 text-[13px] text-gray-400"
                >
                  暂时不用
                </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
