// Demo calendar, people, pricing constants and the edge cases planted in the sample data.
export interface DemoCalendar { today: string; fiscalYear: string }
export const demoCalendar: DemoCalendar = { today: "2026-12-16", fiscalYear: '2026-27' }
export const demoPeople: string[] = ["R. Malhotra","A. Kapoor","S. Srivastava","P. Iyer","N. Agarwal","K. Rastogi","M. Tandon","V. Mehrotra","D. Chauhan","H. Saxena","T. Khanna","J. Bajpai"]
/** Records that carry a deliberate edge case (used by the walker and the demo guide). */
export const demoEdge: Record<string, string> = {"reraBooking":"SO4100129","cancelBooking":"SO4100022","releasedUnit":"CR-A-1101","holdLive":"CR-A-104","holdExpired":"CR-A-201","areaBooking":"SO4100006","dupLead":"LD240021","pendingSlab":"ACT-B-40"}
export const preSalesTeam: string[] = ["R. Malhotra","A. Kapoor","S. Srivastava","P. Iyer","N. Agarwal","K. Rastogi"]
export const salesManagers: string[] = ["M. Tandon","V. Mehrotra","D. Chauhan"]
export const months: string[] = ['Jul-26', 'Aug-26', 'Sep-26', 'Oct-26', 'Nov-26', 'Dec-26']
