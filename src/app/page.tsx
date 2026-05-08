"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "framer-motion"
import PhoneFrame from "@/components/PhoneFrame"
import BookmarkScreen from "@/components/screens/BookmarkScreen"
import AlbumScreen from "@/components/screens/AlbumScreen"
import TripLoadingScreen from "@/components/screens/TripLoadingScreen"
import TripSelectScreen from "@/components/screens/TripSelectScreen"
import TripMapScreen from "@/components/screens/TripMapScreen"
import { smoothTransition } from "@/lib/animations"

export type ScreenName =
  | "bookmark"
  | "album"
  | "tripLoading"
  | "tripSelect"
  | "tripMap"

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<ScreenName>("bookmark")
  const [direction, setDirection] = useState<"forward" | "backward">("forward")

  const navigate = (screen: ScreenName, dir: "forward" | "backward" = "forward") => {
    setDirection(dir)
    setCurrentScreen(screen)
  }

  const variants = {
    initial: (dir: "forward" | "backward") => ({
      x: dir === "forward" ? "100%" : "-100%",
      opacity: 0,
    }),
    animate: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: "forward" | "backward") => ({
      x: dir === "forward" ? "-30%" : "30%",
      opacity: 0,
    }),
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case "bookmark":
        return <BookmarkScreen onNavigate={navigate} />
      case "album":
        return <AlbumScreen onNavigate={navigate} />
      case "tripLoading":
        return <TripLoadingScreen onNavigate={navigate} />
      case "tripSelect":
        return <TripSelectScreen onNavigate={navigate} />
      case "tripMap":
        return <TripMapScreen onNavigate={navigate} />
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#fff8f8] via-[#f5f0f0] to-[#fff5f5] p-8 relative overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[10%] left-[5%] w-[300px] h-[300px] rounded-full bg-[#FF2442]/[0.03] blur-[80px]" />
        <div className="absolute bottom-[15%] right-[8%] w-[250px] h-[250px] rounded-full bg-[#FF6B81]/[0.04] blur-[80px]" />
        <div className="absolute top-[60%] left-[15%] w-[200px] h-[200px] rounded-full bg-[#FF2442]/[0.02] blur-[60px]" />
      </div>

      {/* 左侧说明文案 */}
      <div className="hidden lg:flex flex-col items-end mr-16 max-w-[280px] relative z-10">
        <h1 className="text-[28px] font-bold text-gray-900 leading-tight mb-3">
          收藏，不止是存起来
        </h1>
        <p className="text-[15px] text-gray-700 leading-relaxed text-right">
          AI 帮你把收藏夹变成生活决策助手。自动归类、生成专辑、规划行程，让每一次收藏都有意义。
        </p>
        <div className="mt-6 flex items-center gap-2 text-[13px] text-gray-500">
          <span className="w-2 h-2 rounded-full ai-gradient" />
          小红书 AI 收藏助手 · 概念演示
        </div>
      </div>

      {/* 手机模拟器 */}
      <div className="relative z-10">
        <PhoneFrame showBottomNav={currentScreen !== "tripLoading"}>
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={currentScreen}
              custom={direction}
              variants={variants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={smoothTransition}
              className="absolute inset-0"
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </PhoneFrame>
      </div>

      {/* 右侧功能说明 */}
      <div className="hidden lg:flex flex-col ml-16 max-w-[240px] relative z-10">
        <div className="space-y-5">
          {[
            { step: "01", title: "AI 智能分类", desc: "自动识别收藏主题", active: currentScreen === "bookmark" },
            { step: "02", title: "生成专辑", desc: "一键整理成可编辑合集", active: currentScreen === "album" },
            { step: "03", title: "行程规划", desc: "收藏变成可执行方案", active: currentScreen === "tripLoading" || currentScreen === "tripSelect" || currentScreen === "tripMap" },
          ].map((item) => (
            <div
              key={item.step}
              className={`flex items-start gap-3 p-3 rounded-[12px] transition-all duration-300 ${
                item.active ? "bg-white/80 shadow-[0_2px_12px_rgba(255,36,66,0.08)]" : ""
              }`}
            >
              <span className={`text-[12px] font-bold mt-0.5 transition-colors ${
                item.active ? "text-[#FF2442]" : "text-[#FF2442]/40"
              }`}>{item.step}</span>
              <div>
                <p className={`text-[14px] font-medium transition-colors ${
                  item.active ? "text-gray-900" : "text-gray-500"
                }`}>{item.title}</p>
                <p className="text-[12px] text-gray-500 mt-0.5">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  )
}
