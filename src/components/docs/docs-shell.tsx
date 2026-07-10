"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import auraLogo from "@/aura_logo.svg";
import { AuraClearableInput } from "@/components/aura/aura-clearable-input";
import { navGroups } from "@/content/docs";

type DocsShellProps = {
  children: ReactNode;
  sectionLabel: string;
  description: string;
};

export function DocsShell({
  children,
  sectionLabel,
  description,
}: DocsShellProps) {
  const pathname = usePathname();

  return (
    <div className="docs-layout">
      <aside className="doc-sidebar">
        <Link className="brand" href="/" aria-label="Aura Design home">
          <Image
            alt=""
            aria-hidden="true"
            className="brand__logo"
            height={28}
            priority
            src={auraLogo}
            width={28}
          />
          <span>
            <strong>Aura</strong>
            <small>Design System</small>
          </span>
        </Link>

        <nav className="sidebar-nav" aria-label="Documentation">
          {navGroups.map((group) => (
            <div className="sidebar-nav__group" key={group.title}>
              <p>{group.title}</p>
              {group.items.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname === item.href || pathname.startsWith(`${item.href}/`);

                return (
                  <Link
                    aria-current={isActive ? "page" : undefined}
                    className={isActive ? "is-active" : undefined}
                    href={item.href}
                    key={item.href}
                  >
                    <span>{item.label}</span>
                    {item.status ? <em>{item.status}</em> : null}
                  </Link>
                );
              })}
            </div>
          ))}
        </nav>
      </aside>

      <main className="doc-main">
        <header className="doc-topbar">
          <div>
            <span className="doc-kicker">{sectionLabel}</span>
            <p>{description}</p>
          </div>
          <AuraClearableInput
            className="doc-search"
            label="Search Aura documentation"
            placeholder="Search Aura"
            shortcut={["⌘", "K"]}
          />
        </header>

        <article className="doc-content">{children}</article>
      </main>
    </div>
  );
}
