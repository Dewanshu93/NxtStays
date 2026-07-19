import * as React from "react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { LayoutDashboardIcon, ListIcon, ChartBarIcon, FolderIcon, UsersIcon, CameraIcon, FileTextIcon, Settings2Icon, CircleHelpIcon, SearchIcon, DatabaseIcon, FileChartColumnIcon, FileIcon, CommandIcon, House, ClipboardCheckIcon, BotIcon, MapIcon, VideoIcon } from "lucide-react"
import { useAuth } from "@/context/AuthContext"
import { Button } from "./ui/button"
import { Link } from "react-router-dom"

const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Home",
      url: "/Home",
      icon: (
        <LayoutDashboardIcon
        />
      ),
    },
    {
      title: "Explore Stays",
      url: "/explore-stays",
      icon: (
        <ListIcon
        />
      ),
    },
    {
      title: "Saved Properties",
      url: "/saved-properties",
      icon: (
        <ChartBarIcon
        />
      ),
    },
    {
      title: "My Applications",
      url: "/applications",
      icon: (
        <ClipboardCheckIcon
        />
      ),
    },
    {
      title: "Smart Match (AI)",
      url: "/smart-match",
      icon: (
        <BotIcon
        />
      ),
    },
  ],
  navClouds: [
    {
      title: "Capture",
      icon: (
        <CameraIcon
        />
      ),
      isActive: true,
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Proposal",
      icon: (
        <FileTextIcon
        />
      ),
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
    {
      title: "Prompts",
      icon: (
        <FileTextIcon
        />
      ),
      url: "#",
      items: [
        {
          title: "Active Proposals",
          url: "#",
        },
        {
          title: "Archived",
          url: "#",
        },
      ],
    },
  ],
  navSecondary: [
    {
      title: "Settings",
      url: "/settings",
      icon: (
        <Settings2Icon
        />
      ),
    },
    {
      title: "Get Help",
      url: "/help",
      icon: (
        <CircleHelpIcon
        />
      ),
    },
    {
      title: "Search",
      url: "/explore-stays",
      icon: (
        <SearchIcon
        />
      ),
    },
  ],
  documents: [
    {
      name: "Roommate Finder",
      url: "/roommates",
      icon: (
        <UsersIcon
        />
      ),
    },
    {
      name: "Local Area Guides",
      url: "/guides",
      icon: (
        <MapIcon
        />
      ),
    },
    {
      name: "Virtual Tours",
      url: "/tours",
      icon: (
        <VideoIcon
        />
      ),
    },
  ],
}




export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const {user, loading}=useAuth();
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<a href="#" />}
            >
              <House className="size-5!" />
              <span className="text-base font-semibold">NXT<span className="text-indigo-500 text-2xl">Stays</span></span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments items={data.documents} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        {user ? (
  <NavUser
      user={{
        name: user.name,
        email: user.email,
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(
          user.name
        )}`,
      }}
    />
) : (
  <div className="space-y-2 p-2">
    <Button asChild variant="outline" className="w-full">
      <Link to="/login">Login</Link>
    </Button>

    <Button asChild className="w-full">
      <Link to="/signup">Sign Up</Link>
    </Button>
  </div>
)}
      </SidebarFooter>
    </Sidebar>
  )
}
