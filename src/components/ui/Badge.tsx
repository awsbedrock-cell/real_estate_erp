// Status chip — tone derived from the status word.
const OK = /^(Active|Released|Approved|Posted|Closed|Accepted|Accept|Paid|Completed|Matched|Cleared|OK|Yes|Valid|Done|Won|Settled|Submitted|Running|Confirmed|Success|Verified|Registered|Handed over|Achieved|Received|Refunded|Executed|Agreement done|Sold|Possession|Booked|Within spec|Legal approved|Deed registered|Renewed|Fully disbursed|Validated|Approved \(full\)|Unrestricted|Resolved|Hot|Converted|Invoiced|Auto-cleared|Decided)$/i
const BAD = /(Blocked|Rejected|Reject|Overdue|Failed|Expired|Breakdown|Lost|Cancelled|Cancellation requested|Mismatch|Fail|Critical|Escalated|Locked|Disputed|Snags open|Suspect|Not in 26AS|Short in 26AS|Sent back|Not interested|Dormant|Delayed|Billing block|Out of spec|Unidentified|Clawed back|Reversed|No-show)/i
const WARN = /(Draft|Pending|Open|Partial|Partly|Planned|In process|In progress|Parked|Due|Created|Warning|Proposed|Requested|Calculated|Waiver|Offered|Ready|Raised|Inspected|Legal review|Owner check|Notice given|Warm|Hold|Applied|Sanctioned|Disbursing|Accrued|Payable|Scheduled|Negotiation|Quotation|Site visit|Prospect|New|Contacted|Future|Not executed|Fit-out|Vacant|Billing|Idle|Under|Retry|Simulated|Not started|Proposed|Advance paid|Accept with deviation|Send back)/i
export type Tone = 'ok' | 'warn' | 'bad' | 'info' | 'mute'
export const toneOf = (v: string): Tone => (OK.test(v) ? 'ok' : BAD.test(v) ? 'bad' : WARN.test(v) ? 'warn' : 'info')
const cls: Record<Tone, string> = { ok: 'bg-ok/10 text-ok', warn: 'bg-warn/10 text-warn', bad: 'bg-bad/10 text-bad', info: 'bg-info/10 text-info', mute: 'bg-line text-subtle' }
export function Badge({ value, tone }: { value: string | number; tone?: Tone }) {
  const t = tone ?? toneOf(String(value))
  return <span className={`inline-block whitespace-nowrap rounded-pill px-2.5 py-0.5 text-xs font-medium ${cls[t]}`}>{value}</span>
}
const dot: Record<Tone, string> = { ok: 'bg-ok', warn: 'bg-warn', bad: 'bg-bad', info: 'bg-info', mute: 'bg-subtle' }
export function Dot({ tone, title }: { tone: Tone; title?: string }) {
  return <span title={title} className={`inline-block h-2.5 w-2.5 rounded-full ${dot[tone]}`} />
}
export function Pill({ children }: { children: React.ReactNode }) {
  return <span className="inline-flex items-center gap-1.5 rounded-pill bg-peach px-2.5 py-1 text-[12.5px]">{children}</span>
}
