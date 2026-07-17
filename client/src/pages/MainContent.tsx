import { AppSidebar } from "@/components/app-sidebar"
import { ChartAreaInteractive } from "@/components/chart-area-interactive"
import { DataTable } from "@/components/data-table"
import { SectionCards } from "@/components/section-cards"
import { SiteHeader } from "@/components/site-header"
import {
  SidebarInset,
  SidebarProvider,
} from "@/components/ui/sidebar"

import data from "@/app/dashboard/data.json"
import { Route, Routes } from "react-router-dom"
import HomePage from "./HomePage"
import ExploreStaysPage from "./ExploreStaysPage"
import LoginPage from "./LoginPage"
import FloatingChatButton from "@/components/FloatingChatButton"
import SavedPropertiesPage from "./SavedPropertiesPage"


export default function MainContent() {
  return (
    <SidebarProvider
      style={
        {
          "--sidebar-width": "calc(var(--spacing) * 72)",
          "--header-height": "calc(var(--spacing) * 12)",
        } as React.CSSProperties
      }
    >
      <AppSidebar variant="inset" />
      <SidebarInset>
        <SiteHeader />
        <Routes>
          <Route path="/" element={<HomePage />} />
            <Route path="/Home" element={<HomePage />} />
            <Route path="/explore-stays" element={<ExploreStaysPage />} />
            <Route path="/saved-properties" element={<SavedPropertiesPage />} />
        </Routes>
        
      </SidebarInset>
    </SidebarProvider>
  )
}
