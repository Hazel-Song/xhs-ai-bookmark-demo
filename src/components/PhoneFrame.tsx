"use client"

import { ReactNode } from "react"
import StatusBar from "./StatusBar"
import BottomNav from "./BottomNav"

interface PhoneFrameProps {
  children: ReactNode
  showBottomNav?: boolean
}

export default function PhoneFrame({ children, showBottomNav = true }: PhoneFrameProps) {
  return (
    <div className="relative w-[390px] h-[844px] rounded-[44px] bg-white overflow-hidden shadow-[var(--shadow-phone)] border-[8px] border-gray-900/90">
      {/* 屏幕内容区 */}
      <div className="flex flex-col h-full bg-white rounded-[36px] overflow-hidden">
        <StatusBar />
        <div className="flex-1 overflow-y-auto overflow-x-hidden hide-scrollbar relative">
          {children}
        </div>
        {showBottomNav && <BottomNav />}
      </div>
    </div>
  )
}
