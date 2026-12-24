"use client";

import Link from "next/link";
import { Disclosure, DisclosureButton, DisclosurePanel } from "@headlessui/react";
import { HiMenu, HiX } from "react-icons/hi";
import { CgDarkMode } from "react-icons/cg";
import { FaGithub } from "react-icons/fa";
import { CONTRIBUTING_URL, REPO_URL, navLinks } from "@/lib/site";

function toggleDark() {
  const root = document.documentElement;
  const dark = !root.classList.contains("dark");
  root.classList.toggle("dark", dark);
  try {
    localStorage.theme = dark ? "dark" : "light";
  } catch {
    // Storage can be unavailable (private mode); the toggle still works for this visit.
  }
}

const iconButton =
  "p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:text-accent dark:hover:text-accent hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150";
const mobileLink =
  "block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:text-accent dark:hover:text-accent hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150";

export default function NavBar() {
  return (
    <Disclosure
      as="nav"
      className="sticky top-0 z-40 backdrop-blur-md bg-white/90 dark:bg-blue/90 border-b border-slate-200 dark:border-slate-700"
    >
      {({ open }) => (
        <>
          <div className="site-container">
            <div className="flex h-16 items-center justify-between gap-4">
              <Link href="/" className="flex-shrink-0 flex items-center gap-2">
                <img className="h-8 w-auto" src="/CforD2.png" alt="ContentForDevelopers" width={32} height={32} />
                <span className="hidden sm:block font-bold text-blue dark:text-white text-sm tracking-wide">C4D</span>
              </Link>

              <div className="hidden lg:flex items-center gap-1 flex-1 justify-center">
                {navLinks.map((link) => (
                  <Link
                    key={link.name}
                    href={link.href}
                    className="px-3 py-2 rounded-lg text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-accent dark:hover:text-accent hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150"
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="flex items-center gap-2">
                <button type="button" onClick={toggleDark} className={iconButton} aria-label="Toggle dark mode">
                  <CgDarkMode className="h-5 w-5" />
                </button>
                <a href={REPO_URL} target="_blank" rel="noreferrer" className={iconButton} aria-label="GitHub repository">
                  <FaGithub className="h-5 w-5" />
                </a>
                <DisclosureButton className="lg:hidden p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors duration-150">
                  <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
                  {open ? <HiX className="h-5 w-5" /> : <HiMenu className="h-5 w-5" />}
                </DisclosureButton>
              </div>
            </div>
          </div>

          <DisclosurePanel
            transition
            className="lg:hidden border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-blue origin-top transition duration-150 ease-out data-[closed]:-translate-y-1 data-[closed]:opacity-0"
          >
            <div className="site-container py-3 space-y-1">
              {navLinks.map((link) => (
                <DisclosureButton key={link.name} as={Link} href={link.href} className={mobileLink}>
                  {link.name}
                </DisclosureButton>
              ))}
              <DisclosureButton as="a" href={CONTRIBUTING_URL} target="_blank" rel="noreferrer" className={mobileLink}>
                Contribute
              </DisclosureButton>
            </div>
          </DisclosurePanel>
        </>
      )}
    </Disclosure>
  );
}
