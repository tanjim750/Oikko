"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { ArrowUp, Heart, MapPin } from "lucide-react";
import { BrandLogo } from "@/components/brand-logo";
import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
} from "@/components/icons/social-icons";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

export function Footer() {
  const pathname = usePathname();
  const { data: session } = useSession();
  const user = session?.user?.email === "admin@oikko.com" ? null : session?.user;
  const userRole = (user as { role?: string } | null | undefined)?.role || "volunteer";
  const [currentYear, setCurrentYear] = React.useState(2026);

  React.useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  if (pathname?.startsWith("/admin")) return null;

  return (
    <footer className="mt-auto pb-10 sm:pb-12 px-4 sm:px-6">
      <div className="container mx-auto max-w-5xl rounded-[32px] glass p-8 sm:p-12 shadow-xs transition-colors">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand & Mission (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <BrandLogo showTagline scrollToTop />
            <p className="text-[14px] text-muted-foreground leading-relaxed max-w-sm pt-1">
              Oikko connects communities across Bangladesh to organize,
              discover, and participate in grassroots relief, environment, and
              educational initiatives.
            </p>

            {/* Social Links with Custom Tooltips and Non-Inverting Hover */}
            <TooltipProvider delayDuration={100}>
              <div className="flex items-center gap-3 pt-2">
                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href="https://facebook.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full glass border border-border/60 text-foreground/80 hover:text-foreground hover:bg-foreground/10 hover:border-foreground/30 hover:scale-110 active:scale-95 transition-all shadow-xs"
                      aria-label="Follow Oikko on Facebook"
                    >
                      <FacebookIcon className="h-4 w-4" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <span>Facebook</span>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full glass border border-border/60 text-foreground/80 hover:text-foreground hover:bg-foreground/10 hover:border-foreground/30 hover:scale-110 active:scale-95 transition-all shadow-xs"
                      aria-label="Follow Oikko on Instagram"
                    >
                      <InstagramIcon className="h-4 w-4" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <span>Instagram</span>
                  </TooltipContent>
                </Tooltip>

                <Tooltip>
                  <TooltipTrigger asChild>
                    <a
                      href="https://x.com"
                      target="_blank"
                      rel="noreferrer"
                      className="flex h-9 w-9 items-center justify-center rounded-full glass border border-border/60 text-foreground/80 hover:text-foreground hover:bg-foreground/10 hover:border-foreground/30 hover:scale-110 active:scale-95 transition-all shadow-xs"
                      aria-label="Follow Oikko on X (Twitter)"
                    >
                      <XIcon className="h-3.5 w-3.5" />
                    </a>
                  </TooltipTrigger>
                  <TooltipContent side="top">
                    <span>X (Twitter)</span>
                  </TooltipContent>
                </Tooltip>
              </div>
            </TooltipProvider>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="text-[14px] font-semibold text-foreground uppercase tracking-wider">
              Platform
            </h4>
            <ul className="space-y-2 text-[14px] text-muted-foreground">
              {userRole !== "organizer" && (
                <>
                  <li>
                    <Link
                      href="/events"
                      className="hover:text-foreground transition-colors"
                    >
                      Upcoming Events
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/events/joined"
                      className="hover:text-foreground transition-colors"
                    >
                      Joined Activities
                    </Link>
                  </li>
                </>
              )}
              {userRole === "organizer" && (
                <>
                  <li>
                    <Link
                      href="/events/create"
                      className="hover:text-foreground transition-colors"
                    >
                      Start an Initiative
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/events/manage"
                      className="hover:text-foreground transition-colors"
                    >
                      Manage Events
                    </Link>
                  </li>
                </>
              )}
              <li>
                <Link
                  href="/profile"
                  className="hover:text-foreground transition-colors"
                >
                  Volunteer Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Coverage & Community */}
          <div className="space-y-3">
            <h4 className="text-[14px] font-semibold text-foreground uppercase tracking-wider">
              Community
            </h4>
            <div className="space-y-2 text-[14px] text-muted-foreground">
              <div className="flex items-start gap-2 pb-1 text-foreground/80">
                <MapPin className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs">Nationwide Initiatives, Bangladesh</span>
              </div>
              <ul className="space-y-1.5 text-xs text-muted-foreground pt-1 border-t border-foreground/5">
                <li>
                  <Link
                    href="/terms"
                    className="hover:text-foreground transition-colors flex items-center gap-1.5"
                  >
                    <span>Terms of Service</span>
                  </Link>
                </li>
                <li>
                  <Link
                    href="/privacy"
                    className="hover:text-foreground transition-colors flex items-center gap-1.5"
                  >
                    <span>Privacy Policy</span>
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 pt-6 border-t border-foreground/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {currentYear} Oikko. One community, One Bangladesh.</p>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="flex items-center gap-1.5 font-medium text-foreground/80 cursor-pointer select-none"
              aria-label="Scroll back to top"
            >
              <span>Oikko, ekshathe poth chola</span>
              <Heart className="h-3.5 w-3.5 text-foreground fill-foreground" />
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-medium glass border border-border/60 hover:bg-foreground/10 text-foreground/80 hover:text-foreground transition-all shadow-xs cursor-pointer active:scale-95 select-none"
              aria-label="Back to top"
            >
              <ArrowUp className="h-3 w-3" />
              <span>Top</span>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
