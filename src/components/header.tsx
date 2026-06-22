"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { company } from "@/content/company";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Header() {
  const pathname = usePathname();
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/95 backdrop-blur">
      <div className="container flex h-20 items-center justify-between gap-5">
        <Link href="/" aria-label="B&BTech LLC home" className="shrink-0">
          <Image
            src="/brand/logo-horizontal.svg"
            alt="B&BTech LLC"
            width={210}
            height={46}
            priority
            className="h-11 w-auto"
          />
        </Link>
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-1 xl:flex"
        >
          {company.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "rounded-full px-3 py-2 text-sm font-semibold text-slate-600 hover:bg-slate-100 hover:text-navy",
                pathname === item.href && "bg-blue-50 text-brand-blue",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="hidden items-center gap-2 sm:flex">
          <ButtonLink href={company.ctas.hire.href} variant="secondary">
            Hire Talent
          </ButtonLink>
          <ButtonLink href={company.ctas.project.href}>
            Start a Project
          </ButtonLink>
        </div>
        <Dialog.Root>
          <Dialog.Trigger
            className="flex size-11 items-center justify-center rounded-full border bg-white xl:hidden"
            aria-label="Open menu"
          >
            <Menu aria-hidden="true" />
          </Dialog.Trigger>
          <Dialog.Portal>
            <Dialog.Overlay className="fixed inset-0 z-50 bg-navy/45 backdrop-blur-sm" />
            <Dialog.Content
              className="fixed inset-y-0 right-0 z-50 flex w-[min(90vw,26rem)] flex-col bg-white p-6 shadow-2xl"
              aria-describedby={undefined}
            >
              <div className="flex items-center justify-between">
                <Dialog.Title className="font-bold text-navy">
                  Menu
                </Dialog.Title>
                <Dialog.Close
                  className="flex size-11 items-center justify-center rounded-full border"
                  aria-label="Close menu"
                >
                  <X />
                </Dialog.Close>
              </div>
              <nav
                className="mt-8 flex flex-col"
                aria-label="Mobile navigation"
              >
                {company.nav.map((item) => (
                  <Dialog.Close asChild key={item.href}>
                    <Link
                      href={item.href}
                      className="border-b py-4 text-lg font-bold text-navy"
                    >
                      {item.label}
                    </Link>
                  </Dialog.Close>
                ))}
              </nav>
              <div className="mt-auto grid gap-3 pt-8">
                <Dialog.Close asChild>
                  <ButtonLink href={company.ctas.hire.href} variant="secondary">
                    Hire Talent
                  </ButtonLink>
                </Dialog.Close>
                <Dialog.Close asChild>
                  <ButtonLink href={company.ctas.project.href}>
                    Start a Project
                  </ButtonLink>
                </Dialog.Close>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
