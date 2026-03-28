"use client"
import { useState } from "react"
import TopNav from "@/components/TopNav"
import PanelLeft from "@/components/PanelLeft"
import PanelRight from "@/components/PanelRight"
import BottomBar from "@/components/BottomBar"
import CentreStage from "@/components/CentreStage"

export type Tab = "DIAGNOSTICS" | "TACTICAL" | "ARMOR" | "NETWORK"

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>("DIAGNOSTICS")

  return (
    <div className="relative w-screen h-screen bg-stark-bg overflow-hidden">
      <TopNav activeTab={activeTab} onTabChange={setActiveTab} />

      {/* ── Desktop layout ── */}
      <div className="absolute inset-0 top-10 bottom-14 hidden lg:flex">
        <PanelLeft />
        <CentreStage />
        <PanelRight />
      </div>

      {/* ── Mobile layout ── */}
      <div className="absolute inset-0 top-10 bottom-14 flex flex-col lg:hidden overflow-y-auto">
        {activeTab === "DIAGNOSTICS" && <PanelLeft mobile />}
        {activeTab === "TACTICAL" && <PanelRight mobile />}
        {activeTab === "ARMOR" && (
          <div className="flex-1 flex items-center justify-center">
            <CentreStage />
          </div>
        )}
        {activeTab === "NETWORK" && (
          <div className="flex-1 flex items-center justify-center font-mono text-xs text-stark-textdim tracking-widest">
            NETWORK_FEED_COMING_SOON
          </div>
        )}
      </div>

      {/* ── Bottom bar — always visible ── */}
      <div className="absolute bottom-0 left-0 right-0">
        <BottomBar />
      </div>
    </div>
  )
}
