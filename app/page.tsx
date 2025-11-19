"use client"

import { useState } from "react"
import { LandingPage } from "@/components/arcana/landing-page"
import { ProfileSetup } from "@/components/arcana/profile-setup"
import { MainMenu } from "@/components/arcana/main-menu"
import { CampaignSetup } from "@/components/arcana/campaign-setup"
import { WaitingRoom } from "@/components/arcana/waiting-room"
import { WorldCreation } from "@/components/arcana/world-creation"
import { CharacterCreation } from "@/components/arcana/character-creation"
import { GameRoom } from "@/components/arcana/game-room"

export type Screen =
  | "landing"
  | "profile-setup"
  | "main-menu"
  | "campaign-setup"
  | "waiting-room"
  | "world-creation"
  | "character-creation"
  | "game-room"

export default function Home() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("landing")
  const [userData, setUserData] = useState<any>(null)
  const [campaignData, setCampaignData] = useState<any>(null)

  const navigateTo = (screen: Screen, data?: any) => {
    setCurrentScreen(screen)
    if (data) {
      if (data.user) setUserData(data.user)
      if (data.campaign) setCampaignData(data.campaign)
    }
  }

  return (
    <main className="min-h-screen bg-[#0A0A0A]">
      {currentScreen === "landing" && <LandingPage onNavigate={navigateTo} />}
      {currentScreen === "profile-setup" && <ProfileSetup onNavigate={navigateTo} />}
      {currentScreen === "main-menu" && <MainMenu onNavigate={navigateTo} userData={userData} />}
      {currentScreen === "campaign-setup" && <CampaignSetup onNavigate={navigateTo} />}
      {currentScreen === "waiting-room" && <WaitingRoom onNavigate={navigateTo} campaignData={campaignData} />}
      {currentScreen === "world-creation" && <WorldCreation onNavigate={navigateTo} />}
      {currentScreen === "character-creation" && <CharacterCreation onNavigate={navigateTo} />}
      {currentScreen === "game-room" && <GameRoom onNavigate={navigateTo} userData={userData} />}
    </main>
  )
}
