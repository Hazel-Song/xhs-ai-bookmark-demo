"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { loadingTexts, mockNotes } from "@/data/mock"
import type { ScreenName } from "@/app/page"

interface Props {
  onNavigate: (screen: ScreenName, dir?: "forward" | "backward") => void
}

export default function TripLoadingScreen({ onNavigate }: Props) {
  const [textIndex, setTextIndex] = useState(0)
  const [progress, setProgress] = useState(0)

  // 获取上海旅行的图片
  const shanghaiImages = mockNotes
    .filter((n) => n.category === "shanghai" && n.image)
    .map((n) => n.image!)
    .slice(0, 8)

  useEffect(() => {
    // 文案轮播
    const textTimer = setInterval(() => {
      setTextIndex((prev) => (prev + 1) % loadingTexts.length)
    }, 1500)

    // 进度条
    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) return 100
        return prev + 2
      })
    }, 80)

    // 4.5秒后跳转
    const navTimer = setTimeout(() => {
      onNavigate("tripSelect")
    }, 4500)

    return () => {
      clearInterval(textTimer)
      clearInterval(progressTimer)
      clearTimeout(navTimer)
    }
  }, [onNavigate])

  // 8张卡片围绕中心旋转
  const cards = shanghaiImages.map((img, i) => ({
    id: i,
    image: img,
    angle: (360 / shanghaiImages.length) * i,
  }))

  return (
    <div className="h-full flex flex-col items-center justify-center relative overflow-hidden">
      {/* 背景图片 */}
      <div className="absolute inset-0">
        <img
          src="/images/notes/25.jpg"
          alt=""
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm" />
      </div>

      {/* 旋转卡片组 */}
      <div className="relative w-[260px] h-[260px] mb-12">
        <motion.div
          className="w-full h-full relative"
          animate={{ rotate: 360 }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          {cards.map((card) => {
            const radian = (card.angle * Math.PI) / 180
            const radius = 95
            const x = Math.cos(radian) * radius + 130 - 36
            const y = Math.sin(radian) * radius + 130 - 48

            return (
              <motion.div
                key={card.id}
                className="absolute w-[72px] h-[96px] rounded-[10px] overflow-hidden shadow-lg border-2 border-white"
                style={{
                  left: `${x}px`,
                  top: `${y}px`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: card.id * 0.1, duration: 0.4 }}
              >
                <motion.div
                  className="w-full h-full"
                  animate={{ rotate: -360 }}
                  transition={{
                    duration: 10,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                >
                  <img
                    src={card.image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </motion.div>
            )
          })}
        </motion.div>

        {/* 中心图标 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full ai-gradient flex items-center justify-center shadow-lg z-10">
          <svg width="20" height="20" viewBox="0 0 18 18" fill="none">
            <path d="M9 1.5l2 4 4.5.5-3.25 3 .75 4.5L9 11.5l-4 2.5.75-4.5L2.5 6.5 7 6l2-4.5z" stroke="white" strokeWidth="1.5" strokeLinejoin="round" />
          </svg>
        </div>
      </div>

      {/* 加载文案 */}
      <div className="relative h-[50px] flex items-center justify-center z-10">
        <AnimatePresence mode="wait">
          <motion.p
            key={textIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-[14px] text-gray-700 text-center font-medium"
          >
            {loadingTexts[textIndex]}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* 进度条 */}
      <div className="w-[200px] h-[3px] bg-gray-200 rounded-full mt-4 overflow-hidden z-10">
        <motion.div
          className="h-full ai-gradient rounded-full"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.1 }}
        />
      </div>
      <p className="text-[11px] text-gray-400 mt-2 z-10">{progress}%</p>
    </div>
  )
}
