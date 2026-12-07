import { buttonStyles } from "@/components/buttonStyles"
import ExternalLink from "@/components/ExternalLink"
import type { LiveShow } from "@/lib/bandsintown"

type DateRowProps = {
  show: LiveShow
  /** The /live page uses a slightly tighter column minimum than home. */
  variant?: "home" | "live"
}

/*
  Markup is unchanged from the placeholder build — the intrinsic grid is what
  absorbs variable-length venue names, and Bandsintown venue names are far
  longer and less predictable than the stand-ins were.
*/
const DateRow = ({ show, variant = "home" }: DateRowProps) => {
  const gridClass = `grid items-center gap-x-6 gap-y-2 border-t border-[rgba(20,18,13,0.16)] py-[clamp(20px,3vh,30px)] ${
    variant === "live" ? "grid-date-live" : "grid-date"
  }`

  const cells = (
    <>
      <span className="text-row font-medium tracking-[0.14em] uppercase">
        {show.date}
      </span>
      <span className="text-row font-light tracking-[0.06em]">
        {show.city}
      </span>
      <span className="text-row font-light tracking-[0.06em] text-[rgba(20,18,13,0.62)]">
        {show.venue}
      </span>
      {/* Same slot, same rhythm — sold out stays muted text; available tickets use the outline button style. */}
      {show.soldOut ? (
        <span className="text-[11px] font-medium tracking-[0.22em] text-[rgba(20,18,13,0.45)] uppercase">
          Sold out
        </span>
      ) : show.href ? (
        <span className={`${buttonStyles.outline} justify-self-start`}>
          Tickets
          <span aria-hidden="true" className="text-xs leading-none">
            &#8599;
          </span>
        </span>
      ) : (
        <button
          className={`${buttonStyles.outline} pointer-events-none cursor-not-allowed justify-self-start opacity-45`}
          disabled
          type="button"
        >
          Coming soon
        </button>
      )}
    </>
  )

  // No ticket link yet: a static row, no hover indent, nothing to click.
  if (!show.href) return <div className={gridClass}>{cells}</div>

  return (
    <ExternalLink
      className={`${gridClass} transition-[padding] duration-600 ease-cove hover:pl-3.5 hover:text-inherit`}
      href={show.href}
    >
      {cells}
    </ExternalLink>
  )
}

export default DateRow
