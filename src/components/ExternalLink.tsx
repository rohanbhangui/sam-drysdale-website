import type { AnchorHTMLAttributes, ReactNode } from "react"

import { withUtm } from "@/lib/site"

type ExternalLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string
  children: ReactNode
}

/** Every off-site link opens in a new tab with `rel="noopener"` and site UTM params. */
const ExternalLink = ({ href, children, ...rest }: ExternalLinkProps) => (
  <a
    href={withUtm(href)}
    target="_blank"
    rel="noopener"
    {...rest}
  >
    {children}
  </a>
)

export default ExternalLink
