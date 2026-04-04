'use client';
import {
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarTrigger,
  SidebarMenuSkeleton,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Button } from '@/components/ui/button';
import { FolderKanban, Plus } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import type { Workspace } from '@/lib/types';
import { getWorkspaces } from '@/lib/data/workspaces';

export default function AppSidebar() {
  const pathname = usePathname();
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadWorkspaces() {
      setLoading(true);
      try {
        const fetchedWorkspaces = await getWorkspaces();
        setWorkspaces(fetchedWorkspaces);
      } catch (error) {
        console.error("Failed to load workspaces", error);
      } finally {
        setLoading(false);
      }
    }
    loadWorkspaces();
  }, [pathname]);

  return (
    <>
      <SidebarHeader>
        <div className="flex justify-between items-center">
          <Logo />
          <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {loading ? (
            <>
              <SidebarMenuSkeleton showIcon />
              <SidebarMenuSkeleton showIcon />
              <SidebarMenuSkeleton showIcon />
            </>
          ) : (
            workspaces.map((workspace) => (
              <SidebarMenuItem key={workspace.id}>
                <SidebarMenuButton asChild isActive={pathname.startsWith(`/workspace/${workspace.id}`)}>
                  <Link href={`/workspace/${workspace.id}`}>
                    <FolderKanban />
                    <span>{workspace.name}</span>
                  </Link>
                </SidebarMenuButton>
              </SidebarMenuItem>
            ))
          )}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <Button asChild className="w-full">
          <Link href="/new">
            <Plus />
            New Project
          </Link>
        </Button>
      </SidebarFooter>
    </>
  );
}
