"use client";

import { AppSidebar } from "@/app/components/sidebar/app-sidebar";
import { ProfileHeader } from "@/app/components/profile/profile-header";
import { SidebarProvider } from "@/components/ui/sidebar";
import { Container, Flex } from "@radix-ui/themes";
import { useEffect } from "react";
import { useUserStore } from "@/store/userStore";
import axios from "axios";

export default function Template({ children }: { children: React.ReactNode }) {
  const user = useUserStore((state) => state.user);
  const setUser = useUserStore((state) => state.setUser);
  const setCurrentUserId = useUserStore((state) => state.setCurrentUserId);

  useEffect(() => {
    if(user) return;

    const fetchUser = async () => {
      const base = process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000";
      try {
        const id = crypto.randomUUID();
        const response = await axios.get(`${base}/api/user/${id}`);
        setUser(response.data);
        setCurrentUserId(response.data.id);
      } catch (error) {
        console.error("Failed to fetch user:", error);
      }
    };

    fetchUser();
  }, [user, setUser, setCurrentUserId]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full flex-col items-center justify-between bg-white dark:bg-black sm:items-start">
        <SidebarProvider>
          <AppSidebar />
          <Flex direction="column" className="w-full">
            <ProfileHeader />
            <Container>{children}</Container>
          </Flex>
        </SidebarProvider>
      </main>
    </div>
  );
}
