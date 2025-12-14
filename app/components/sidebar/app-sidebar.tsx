import { User, Home, Compass, Plus, Sparkles, Heart } from "lucide-react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { Card, Flex, Text } from "@radix-ui/themes"
import { SearchPopover } from "./search-popover"
import Image from "next/image"

// Menu items.
const items = [
  {
    title: "Home",
    url: "#",
    icon: Home,
  },
  {
    title: "Create",
    url: "#",
    icon: Sparkles,
  },
  {
    title: "Explore",
    url: "#",
    icon: Compass,
  }
]
const libraryItems = [
  {
    title: "Profile",
    url: "#",
    icon: User,
  },
  {
    title: "Liked",
    url: "#",
    icon: Heart,
  },
  {
    title: "New Playlist",
    url: "#",
    icon: Plus,
  }
]

export function AppSidebar() {
  return (
    <Sidebar collapsible="icon">
      {/* Sidebar Header */}
      <SidebarHeader className="px-4">
        <SidebarMenu>
          <SidebarMenuItem>
            <Flex direction="row" gap="2" align="center" className="w-full p-2">
              <Image src="/musicgpt.webp" width="30" height="30" alt="Logo" />
              <Text>MusicGPT</Text>
            </Flex>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      {/* Sidebar header ends */}
      {/* Sidebar content */}
      <SidebarContent className="px-4">
        {/* Search */}
        <SidebarGroup>
          <SearchPopover />
        </SidebarGroup>
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="w-fit p-3 rounded-2xl">
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {/* Library Items */}
        <SidebarGroup>
          <SidebarGroupLabel className="p-2 text-gray-400">Library</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {libraryItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild className="w-fit p-3 rounded-2xl">
                    <a href={item.url}>
                      <item.icon />
                      <span>{item.title}</span>
                    </a>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {/* Library group ends */}
      </SidebarContent>
      {/* Sidebar content ends */}
      <SidebarFooter>
        <SidebarGroup>
          <SidebarGroupContent>
            <Card
              style={{
                  background: `
                    linear-gradient(
                      233.67deg,
                      rgba(48, 7, 255, 0.29) -2.43%,
                      rgba(209, 40, 150, 0.271346) 58.32%,
                      rgba(255, 86, 35, 0.25) 98.83%
                    )
                  `,
                }}
              >
              <Text as="div" size="1" weight="bold">
                Model v6 Pro is here!
              </Text>
              <Text as="div" color="gray" size="1">
                Pushing boundaries to the world’s best AI music model
              </Text>
            </Card>
          </SidebarGroupContent>
        </SidebarGroup>
        {/* Links */}
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              <SidebarMenuItem>
                <div className="flex flex-row gap-2">
                  <div className="text-gray-400 text-xs">Pricing</div>
                  <div className="text-gray-400 text-xs">Affiliate</div>
                  <div className="text-gray-400 text-xs">API</div>
                  <div className="text-gray-400 text-xs">About</div>
                </div>
                <div className="flex flex-row gap-2">
                  <div className="text-gray-400 text-xs">Terms</div>
                  <div className="text-gray-400 text-xs">Privacy</div>
                </div>
              </SidebarMenuItem>
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
        {/* Links end */}
      </SidebarFooter>
    </Sidebar>
  )
}
