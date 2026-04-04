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
import type { Case } from '@/lib/types';
import { getCases } from '@/lib/data/workspaces';

export default function AppSidebar() {
  const pathname = usePathname();
  const [cases, setCases] = useState<Case[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCases() {
      setLoading(true);
      try {
        const fetchedCases = await getCases();
        setCases(fetchedCases);
      } catch (error) {
        console.error("Failed to load cases", error);
      } finally {
        setLoading(false);
      }
    }
    loadCases();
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
            cases.map((caseItem) => (
              <SidebarMenuItem key={caseItem.id}>
                <SidebarMenuButton asChild isActive={pathname.startsWith(`/workspace/${caseItem.id}`)}>
                  <Link href={`/workspace/${caseItem.id}`}>
                    <FolderKanban />
                    <span>{caseItem.name}</span>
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
            New Case
          </Link>
        </Button>
      </SidebarFooter>
    </>
  );
}
