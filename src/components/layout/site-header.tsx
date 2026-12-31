import Link from "next/link";
import { AccountMenu } from "../progress/account-menu";
import { SearchDialog } from "../search/search-dialog";
import { SITE_NAME } from "../site";
import { MainNav } from "./main-nav";
import { ThemeToggle } from "./theme-toggle";

export function SiteHeader() {
  return (
    <header className="on-band">
      <div className="mx-auto flex max-w-[96rem] items-center gap-x-1.5 px-3 py-2 sm:gap-x-6 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 font-extrabold whitespace-nowrap sm:text-lg"
        >
          <svg aria-hidden="true" viewBox="0 0 32 32" className="size-7">
            <rect width="32" height="32" rx="7" fill="#fff" />
            <path
              d="M8 23h7V9h9"
              fill="none"
              stroke="#14561f"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="8" cy="23" r="3.500" fill="#14561f" />
            <circle cx="24" cy="9" r="4.500" fill="#cd191e" />
          </svg>
          {SITE_NAME}
        </Link>
        <MainNav />
        <div className="ml-auto flex items-center gap-1.5 sm:gap-2">
          <SearchDialog />
          <ThemeToggle />
          <AccountMenu />
        </div>
      </div>
    </header>
  );
}
