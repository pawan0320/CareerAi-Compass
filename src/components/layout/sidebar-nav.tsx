'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AppLogo } from '@/components/app-logo';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import {
  Award,
  Bot,
  FileText,
  GitMerge,
  LayoutDashboard,
  LifeBuoy,
  Settings,
  Sparkles,
  ClipboardCheck,
  GraduationCap,
  Briefcase,
  GalleryVertical,
} from 'lucide-react';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from '@/components/ui/tooltip';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/academic-advisor', icon: GraduationCap, label: 'Academic Advisor' },
  { href: '/career-twin', icon: Bot, label: 'Career Twin' },
  { href: '/resume-builder', icon: FileText, label: 'Resume Generator' },
  { href: '/career-tools', icon: Briefcase, label: 'Career Tools' },
  { href: '/day-in-the-life', icon: Sparkles, label: 'Day in the Life' },
  { href: '/placement-predictor', icon: ClipboardCheck, label: 'Readiness Predictor' },
  { href: '/project-showcase', icon: GalleryVertical, label: 'Project Showcase' },
];

export function SidebarNav({ isCollapsed = false }: { isCollapsed?: boolean }) {
  const pathname = usePathname();

  return (
    <TooltipProvider>
      <div className="flex h-full max-h-screen flex-col gap-2">
        <div className="flex h-16 items-center border-b px-4 lg:h-16 lg:px-6">
          <Link href="/dashboard" className="flex items-center gap-2 font-semibold font-headline">
            <AppLogo />
            <span className={cn(isCollapsed && 'hidden')}>CareerAI Compass</span>
          </Link>
        </div>
        <div className="flex-1">
          <nav className={cn('grid items-start px-2 text-sm font-medium lg:px-4', isCollapsed && "px-2")}>
            {navItems.map((item) => {
              const isActive = pathname.startsWith(item.href);
              const linkContent = (
                <>
                  <item.icon className="h-5 w-5" />
                  <span className={cn('sr-only', !isCollapsed && 'not-sr-only')}>{item.label}</span>
                </>
              );
              const linkClasses = cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 transition-all',
                isActive
                  ? 'bg-muted text-primary'
                  : 'text-muted-foreground hover:text-primary',
                isCollapsed && 'justify-center'
              );

              if (isCollapsed) {
                return (
                  <Tooltip key={item.href} delayDuration={0}>
                    <TooltipTrigger asChild>
                      <Link href={item.href} className={linkClasses}>
                        {linkContent}
                      </Link>
                    </TooltipTrigger>
                    <TooltipContent side="right">{item.label}</TooltipContent>
                  </Tooltip>
                );
              }

              return (
                <Link key={item.href} href={item.href} className={linkClasses}>
                  {linkContent}
                </Link>
              );
            })}
          </nav>
        </div>
        <div className="mt-auto p-4">
          <nav className={cn('grid items-start text-sm font-medium', isCollapsed && "px-0")}>
            {[
              { href: '/settings', icon: Settings, label: 'Settings' },
              { href: '/support', icon: LifeBuoy, label: 'Support' },
            ].map((item) => {
                const isActive = pathname.startsWith(item.href);
                const linkContent = (
                  <>
                    <item.icon className="h-5 w-5" />
                    <span className={cn('sr-only', !isCollapsed && 'not-sr-only')}>{item.label}</span>
                  </>
                );
                const linkClasses = cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 transition-all',
                  isActive
                    ? 'bg-muted text-primary'
                    : 'text-muted-foreground hover:text-primary',
                  isCollapsed && 'justify-center'
                );

                if (isCollapsed) {
                  return (
                    <Tooltip key={item.href} delayDuration={0}>
                      <TooltipTrigger asChild>
                        <Link href={item.href} className={linkClasses}>
                          {linkContent}
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="right">{item.label}</TooltipContent>
                    </Tooltip>
                  );
                }
                
                return (
                  <Link key={item.href} href={item.href} className={linkClasses}>
                    {linkContent}
                  </Link>
                )
            })}
          </nav>
        </div>
      </div>
    </TooltipProvider>
  );
}
