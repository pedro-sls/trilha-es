import Link from "next/link";
import { AccountMenu } from "../progress/account-menu";
import { SearchDialog } from "../search/search-dialog";
import { SITE_NAME } from "../site";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="border-line bg-surface border-b">
      <div className="mx-auto flex max-w-[96rem] flex-wrap items-center gap-x-6 gap-y-2 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-2 text-lg font-extrabold">
          <svg aria-hidden="true" viewBox="0 0 32 32" className="size-7">
            <rect width="32" height="32" rx="7" fill="#1d7532" />
            <path
              d="M8 23h7V9h9"
              fill="none"
              stroke="#fff"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="8" cy="23" r="3.500" fill="#fff" />
            <circle cx="24" cy="9" r="4" fill="#cd191e" stroke="#fff" strokeWidth="2" />
          </svg>
          {SITE_NAME}
        </Link>
        <nav aria-label="Principal" className="flex gap-4 text-sm font-semibold">
          <Link href="/" className="hover:text-primary py-2">
            Mapa
          </Link>
          <Link href="/sobre/" className="hover:text-primary py-2">
            Sobre
          </Link>
        </nav>
        <div className="ml-auto flex flex-wrap items-center gap-2">
          <SearchDialog />
          <ThemeToggle />
          <AccountMenu />
        </div>
      </div>
    </header>
  );
}
