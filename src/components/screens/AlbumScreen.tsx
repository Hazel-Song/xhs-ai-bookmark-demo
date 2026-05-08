"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { mockNotes, albumData } from "@/data/mock"
import { staggerContainer, staggerItem, slideUp, springTransition } from "@/lib/animations"
import type { ScreenName } from "@/app/page"

interface Props {
  onNavigate: (screen: ScreenName, dir?: "forward" | "backward") => void
}

export default function AlbumScreen({ onNavigate }: Props) {
  const [showEdit, setShowEdit] = useState(false)
  const shanghaiNotes = mockNotes.filter((n) => n.category === "shanghai")

  return (
    <div className="h-full flex flex-col bg-white relative">
      {/* 顶部导航 */}
      <div className="px-4 pt-2 pb-3 flex items-center justify-between">
        <button onClick={() => onNavigate("bookmark", "backward")}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <path d="M13 4l-6 6 6 6" stroke="#1A1A1A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
        <span className="text-[14px] font-medium">智能专辑</span>
        <button
          onClick={() => setShowEdit(true)}
          className="text-[13px] text-[#FF2442] font-medium"
        >
          编辑
        </button>
      </div>

      {/* 专辑内容 - 可滚动 */}
      <div className="flex-1 overflow-y-auto hide-scrollbar">
        {/* 标题 + 简介（置顶） */}
        <div className="px-4 pb-3">
          <h2 className="text-[20px] font-bold text-gray-900">{albumData.title}</h2>
          <p className="text-[13px] text-gray-500 mt-2 leading-relaxed">
            {albumData.description}
          </p>
          <span className="inline-block mt-2 text-[11px] text-gray-400 bg-gray-100 px-2 py-0.5 rounded-full">
            AI 生成
          </span>
        </div>

        {/* AI 生成图片 + 一键生成行程规划（合并） */}
        <div className="mx-4 rounded-[16px] overflow-hidden relative">
          <img
            src="/images/album-cover.jpg"
            alt="专辑封面"
            className="w-full h-[140px] object-cover"
          />
          {/* 底部渐变遮罩 + 按钮 */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/50 to-transparent pt-10 pb-3 px-4">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => onNavigate("tripLoading")}
              className="w-full h-[40px] ai-gradient text-white text-[14px] font-medium rounded-full shadow-[0_4px_12px_rgba(255,36,66,0.25)] flex items-center justify-center gap-2"
            >
              <svg width="16" height="16" viewBox="0 0 18 18" fill="none">
                <path d="M9 1.5l2 4 4.5.5-3.25 3 .75 4.5L9 11.5l-4 2.5.75-4.5L2.5 6.5 7 6l2-4.5z" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
              一键生成行程规划
            </motion.button>
          </div>
        </div>

        {/* 收录笔记 - 瀑布流卡片 */}
        <div className="mt-4 px-4 pb-4 bg-[#f9fafa]">
          <div className="flex items-center justify-between py-3">
            <h3 className="text-[15px] font-semibold">收录笔记</h3>
            <span className="text-[12px] text-gray-500">{shanghaiNotes.length} 篇</span>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            animate="animate"
          >
            <div className="columns-2 gap-2">
              {shanghaiNotes.map((note) => (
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
        </div>
      </div>

      {/* 编辑面板 */}
      <AnimatePresence>
        {showEdit && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/20"
              onClick={() => setShowEdit(false)}
            />
            <motion.div
              variants={slideUp}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={springTransition}
              className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[20px] px-5 pt-4 pb-8 shadow-[var(--shadow-sheet)]"
            >
              <div className="w-9 h-1 bg-gray-300 rounded-full mx-auto mb-5" />
              <h3 className="text-[16px] font-semibold mb-4">编辑专辑</h3>
              <div className="space-y-3">
                {["修改标题", "修改简介", "调整顺序", "移除笔记", "添加更多收藏"].map((item) => (
                  <button
                    key={item}
                    className="w-full text-left px-4 py-3 rounded-[10px] bg-gray-100/80 text-[14px] text-gray-700 active:bg-gray-200 transition-colors"
                  >
                    {item}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
