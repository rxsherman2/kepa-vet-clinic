import type { ReactNode } from 'react'

/** Wrapper for the unique content of a page; flex-1 pushes the footer to the bottom. */
export default function Main({ children }: { children: ReactNode }) {
  return <main className="flex-1">{children}</main>
}
