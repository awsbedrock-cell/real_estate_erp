// Hand-written business rules, each traced to its BPML L5 origin. id|module|class|title|logic|origin|where
export const RCLASS = ['numbering', 'field validation', 'status flow', 'completeness / maker-checker', 'computed / derived', 'cross-entity effects', 'ledger / settlement', 'time-based jobs', 'access', 'audit / versioning', 'referential integrity', 'idempotency / duplicates']
const TXT = `
R-CR-01|CRM|idempotency / duplicates|One lead per mobile number|A new lead whose mobile already exists is not created; the inquiry is merged into the existing lead and the source is added to its history.|CR01B01-01|Leads, lead inbox
R-CR-02|CRM|cross-entity effects|Round-robin allocation|New leads go to the next pre-sales executive in turn who is on shift and below the open-lead cap; skipped people are logged.|CR01C01-01|Lead inbox
R-CR-03|CRM|time-based jobs|First contact within 15 minutes|Digital leads must be called within 15 minutes; breach escalates to the team lead and shows red.|CR01D01-01|Leads
R-CR-04|CRM|completeness / maker-checker|Prospect needs budget, timeline and configuration|Lead cannot move to Prospect or beyond without budget, timeline and configuration.|CR01E01-01|Leads
R-CR-05|CRM|computed / derived|Auto temperature|Hot = budget fits stock and timeline ≤ 3 months; Warm = 3–12 months; Cold = investor or no budget.|CR01E02-01|Leads
R-CR-06|CRM|time-based jobs|Three-attempt workflow|After an unanswered call, 2nd and 3rd attempts are auto-scheduled at 24 and 48 hours; after 3 failed attempts the lead goes to Future prospect.|CR01F01-01|Leads
R-CR-07|CRM|time-based jobs|Future prospect reactivation|Leads in Future prospect get a follow-up task every 30 days.|CR01F02-01|Leads
R-CR-08|CRM|status flow|Site visit done locks pre-sales|Marking Site visit done notifies sales and locks the lead for pre-sales editing.|CR01H01-01|Site visits
R-CR-09|CRM|access|Channel conflict|If the same mobile is registered by a channel partner and by the direct team, the first registration within 90 days owns the lead; both owners are alerted.|CR01I01-01|Leads
R-CR-10|CRM|cross-entity effects|Real-time unit availability|A unit can be quoted or booked only if it is Available, or on Hold for the same lead; Booked, Sold, Blocked or another person's Hold is rejected.|CR01J01-01|Booking desk, inventory
R-CR-11|CRM|time-based jobs|60-day dormancy release|Not-interested leads with no activity for 60 days are released to the common pool.|CR01L01-01|Leads
R-CR-12|CRM|time-based jobs|Complaint SLA|P1 24 h, P2 48 h, P3 72 h; breach escalates and is reported.|CR02A01-03|Tickets
R-SD-01|SD|time-based jobs|Hold expires|A unit on Hold returns to Available when Hold till passes; maximum hold 48 hours, one hold per lead.|SD01A10-01|Inventory
R-SD-02|SD|computed / derived|Cost sheet from price master|Basic = super area × BSP; PLC by facing; floor rise ₹50/sq.ft. per floor above 4th; parking per slot; club and power back-up lump sum; IFMS at possession (no GST).|SD01A04-01|Booking desk, cost sheet
R-SD-03|SD|access|Discount authority|Discount on basic ≤ 1% Sales Manager, ≤ 3% Sales Head, above 3% MD. Higher discount goes to Approvals before the order is saved.|SD01A04-01|Booking desk
R-SD-04|SD|computed / derived|GST by housing type|Residential non-affordable 5% (no ITC); affordable 1%; plotted villas: GST 18% only on the development share (20%), land share exempt → 3.6% effective. IFMS outside GST.|SD01A09-01|Booking desk, demands
R-SD-05|SD|completeness / maker-checker|RERA: max 10% before agreement|No demand or receipt beyond 10% of the agreement value until the agreement for sale is executed (RERA s.13).|SD01B01-09|Demands, receipts, booking desk
R-SD-06|SD|status flow|Milestones billed in sequence|A milestone can be invoiced only after every earlier milestone of the same order is invoiced.|SD01B01-02|Demands, mass invoice
R-SD-07|SD|cross-entity effects|Stage demand only after QC-approved slab|A construction milestone is billed only when the PS milestone is Achieved and the QC checklist of that activity is Approved.|SD01B01-28|Mass invoice
R-SD-08|SD|computed / derived|TDS 194IA by buyer|If consideration ≥ ₹50 lakh the buyer deducts 1% of each payment (excluding GST); the receipt records TDS receivable and expects Form 16B.|SD01B01-10|Receipts, TDS reconciliation
R-SD-09|SD|ledger / settlement|RERA 70% to escrow|70% of every customer collection is moved to the project RERA escrow account the same day.|FI03C05-03|Receipts, bank
R-SD-10|SD|computed / derived|Interest on delayed payment|12% p.a. simple interest on the overdue amount (excluding GST) from the due date to the payment date, plus 18% GST on the interest.|SD01B01-13|Collections
R-SD-11|SD|access|Interest waiver by role|Waiver up to ₹1 lakh by Sales Head, above by CFO; the requester cannot approve.|SD01B01-14|Collections, approvals
R-SD-12|SD|time-based jobs|Dunning levels|L1 at 7 days overdue, L2 at 30, L3 at 60, L4 (final notice before cancellation) at 90; L4 needs Sales Head approval.|FI03G01-01|Collections
R-SD-13|SD|computed / derived|Cancellation refund formula|Refund = received − forfeiture (10% of agreement value) − brokerage paid − interest due; GST on received amount reversed by credit note; never negative.|SD01B01-18|Cancellation
R-SD-14|SD|cross-entity effects|Cancellation releases unit|Approved cancellation posts the credit note, claws back brokerage, makes the refund payable and sets the unit Available.|SD01B01-18|Cancellation
R-SD-15|SD|computed / derived|Area change revalues the order|New super area × agreed rate; billed milestones get a debit / credit note, open milestones are recalculated. Change above 3% needs customer consent.|SD01B01-11|Customer changes
R-SD-16|SD|completeness / maker-checker|Transfer needs no dues|Transfer of ownership only when overdue and interest are nil; transfer charges billed; balance moved to new customer.|SD01B01-20|Customer changes
R-SD-17|SD|cross-entity effects|Brokerage after 20% collection|Brokerage becomes payable only after 20% of the agreement value is received; clawed back on cancellation.|SD01B02-01|Brokerage
R-SD-18|SD|status flow|Possession only after OC|Offer of possession only after the occupancy / completion certificate is received for that tower or phase.|SD01B01-29|Possession
R-SD-19|SD|completeness / maker-checker|Handover checklist|Handover only when dues and interest are nil, pre-possession snags are closed and the registry is done.|CR02C02-01|Possession
R-SD-20|SD|field validation|PAN mandatory for buyer|Every applicant needs a valid PAN (AAAAA9999A); NRI buyers need overseas address and NRE/NRO account.|SD01A01-01|Customers
R-SD-21|SD|idempotency / duplicates|One active booking per unit|A unit can carry only one active sales order; cancelled orders do not count.|SD01B01-01|Booking desk
R-SD-22|SD|computed / derived|Facility GST threshold|CAM attracts 18% GST only when the monthly CAM + parking per member exceeds ₹7,500; electricity and DG are outside GST.|SD04C01-02|Facility billing
R-SD-23|SD|field validation|Meter reading sanity|Current reading below previous, or units above 3× the flat's average, goes to Suspect and puts a billing block on the invoice.|SD04C01-01|Facility billing
R-SD-24|SD|computed / derived|Late payment interest (facility)|18% p.a. on unpaid facility dues from due date; shown on the next invoice.|SD04C01-02|Facility billing
R-SD-25|SD|computed / derived|Infra RA deductions|RA invoice = certified + GST − 5% retention − 10% mobilisation advance recovery.|SD03B01-04|Infra RA billing
R-SD-26|SD|field validation|Certified not above submitted|Client-certified value cannot exceed the submitted RA value; executed qty cannot exceed contract qty unless a variation (V2) is approved.|SD03B01-03|Infra RA billing
R-CL-01|CLM|computed / derived|Turnover rent|Minimum guarantee: max(MG rent, share % × sales); MG + PRS: MG rent + share % × sales; pure revenue share: share % × sales.|CM02C01-04|Leasing
R-CL-02|CLM|computed / derived|Rent escalation|Rent rises by the escalation % every n years from the start date.|CM02A01-04|Leasing
R-CL-03|CLM|completeness / maker-checker|Missing POS sales|If the tenant's monthly sales are missing, turnover rent is not billed; tenant is flagged and the invoice carries MG only.|CM03C01-01|Leasing
R-CL-04|CLM|computed / derived|Delayed interest on tenant dues|18% p.a. on overdue rent and CAM from the due date.|CM03E01-01|Leasing
R-CL-05|CLM|completeness / maker-checker|Lock-in on notice|Notice inside the lock-in period makes rent for the remaining lock-in payable.|CM04A01-01|Leasing
R-CL-06|CLM|field validation|Security deposit received before handover|Rental unit handed over for fit-out only after the security deposit is fully received.|CM02B01-01|Leasing
R-CL-07|CLM|idempotency / duplicates|One active contract per rental unit|A rental unit can have only one active lease for any date.|CM02A01-03|Leasing
R-PS-01|PS|completeness / maker-checker|Budget availability control|Commitment + actual + new PO above the WBS budget is blocked; warning at 90%.|PS02B01-01|Projects, PO
R-PS-02|PS|completeness / maker-checker|Supplementary budget approval|Extra budget for scope change needs CFO approval before it is added to the WBS.|PS02B01-02|Projects
R-PS-03|PS|computed / derived|Cost per sq.ft.|Planned and actual cost ÷ built-up and saleable area, per project.|PS04A01-02|Projects
R-PS-04|PS|field validation|RFI quantity|RFI quantity = No × L × B × H; it cannot exceed the BOQ balance of the activity.|PS03B01-01|RFI
R-PS-05|PS|cross-entity effects|DPR updates progress|Approved DPR quantity updates activity progress and the executed qty in the BOQ.|PS03B01-02|DPR
R-MM-01|MM|completeness / maker-checker|PR approval by value|PR up to ₹25 lakh by Project Manager, above by CFO; approver gets a mail on release.|MM02A01-02|Procure to pay
R-MM-02|MM|field validation|Same project on all PO lines|Every PO line must carry the project of line 1, else "PO plant mismatch".|MM02B01-01|Procure to pay
R-MM-03|MM|access|PO release by value|L1 up to ₹25 lakh Project Manager, L2 up to ₹2 Cr CFO, L3 above MD.|MM02B01-02|Procure to pay
R-MM-04|MM|completeness / maker-checker|Gate entry before GRN|No GRN without an open gate entry with vehicle no. and challan.|MM03A01-01|Procure to pay
R-MM-05|MM|field validation|Posting date control|Back-dated GRN only for users allowed for that movement.|MM03A01-02|Procure to pay
R-MM-06|MM|idempotency / duplicates|Challan used once|The same vendor challan cannot be received twice.|MM03A01-01|Procure to pay
R-QM-01|QM|status flow|Category A approval chain|General material: QC engineer then QC head approve the usage decision.|QM01A01-03|Material approval
R-QM-02|QM|status flow|Category B approval chain|Electrical, plumbing, HVAC, fire, lifts and interiors: user-department QC first, then QC head.|QM01A01-04|Material approval
R-QM-03|QM|field validation|Deviation needs remark|Accept with deviation needs a remark; reject moves stock to blocked.|QM01A01-05|Material approval
R-QM-04|QM|time-based jobs|Approval SLA 48 hours|Pending usage decisions older than 48 hours escalate to the project head.|QM01A01-06|Material approval
R-QM-05|QM|completeness / maker-checker|Checklist complete before submit|Every checklist point OK / Not OK / NA; any Not OK needs a photo; QC head approval sets the activity quality status.|QM02A01-01|Construction quality
R-QM-06|QM|audit / versioning|Revision history on resubmission|A rejected checklist resubmitted keeps the earlier revision and photos.|QM02A01-02|Construction quality
R-FI-01|FI|field validation|PAN–GSTIN consistency|Characters 3–12 of GSTIN must equal PAN; PAN must match AAAAA9999A.|FI01A02-07|Vendors, tenants, customers
R-FI-02|FI|field validation|MSME needs Udyam|MSME vendor must carry a Udyam number; flagged for 45-day payment.|FI01A02-07|Vendors
R-FI-03|FI|completeness / maker-checker|Bank change needs second approver|Changed vendor bank blocks payment until another user verifies.|FI01A02-07|Vendors, payment run
R-FI-04|FI|field validation|3-way match tolerance|Invoice price above PO by more than 1% or qty above GRN → invoice blocked for payment.|FI02A01-01|Vendor invoices
R-FI-05|FI|field validation|GST code by place of supply|Same state CGST+SGST, other state IGST, unregistered no GST code; wrong code blocked.|FI07B01-06|Vendor invoices, billing
R-FI-06|FI|computed / derived|Retention and advance recovery|Contractor RA bill: retention 5% and mobilisation advance recovery 10% deducted; TDS 194C 1% / 2%.|FI02A04-01|Vendor invoices
R-FI-07|FI|computed / derived|TDS 194Q threshold|0.1% TDS on purchases from a vendor once the year's purchases cross ₹50 lakh.|FI07A01-11|Vendor invoices
R-FI-08|FI|time-based jobs|MSME 45 days|MSME invoices must be paid within 45 days; payment run proposes them first.|FI10D09-01|Payment run
R-FI-09|FI|completeness / maker-checker|Payment maker ≠ checker|The person who proposed the run cannot approve it; above ₹50 lakh needs CFO.|FI02D02-04|Payment run
R-FI-10|FI|access|Blocked vendor not paid|Blocked vendors and blocked invoices are excluded from the payment proposal.|FI01A02-04|Payment run
R-FI-11|FI|completeness / maker-checker|Land payment guard|Land advance stays blocked until Legal approves the DDR and every owner's PAN, Aadhaar and bank name match the DDR.|FI12B01-03|Land acquisition
R-FI-12|FI|field validation|Owner shares total 100%|DDR owner shares must add up to exactly 100%.|FI12B01-01|Land acquisition
R-FI-13|FI|status flow|DDR flow|Draft → Legal review → Legal approved / Sent back → Owner check → Advance paid → Deed registered.|FI12B01-02|Land acquisition
R-FI-14|FI|ledger / settlement|Land treatment|Stock in trade: cost to land GL 130100; capitalised: asset class Land; seller under advance grouping.|FI12A01-02|Land acquisition
R-FI-15|FI|computed / derived|Revenue by POC with thresholds|Revenue = POC × value of units with executed agreements, only when POC ≥ 25% (cost) and ≥ 10% of each unit's value is realised (ICAI guidance); villas on possession.|FI11A02-01|Revenue recognition
R-FI-16|FI|time-based jobs|Posting period open|No posting into a closed period.|FI09A06-01|All postings
R-FI-17|FI|completeness / maker-checker|Close checklist|Period closes only when every close task is Done.|FI09A04-01|Financial statements
R-FI-18|FI|ledger / settlement|Unidentified receipt in suspense|Money without a known customer stays in suspense GL until identified; no RERA split until mapped.|FI03C02-02|Receipts
R-FI-19|FI|field validation|TDS 194IA reconciliation|Books TDS vs 26AS / Form 16B by customer; short or missing TDS raises a follow-up with the buyer.|FI07A02-01|TDS reconciliation
`
export const RULES = TXT.trim().split('\n').map(l => { const [id, m, c, t, logic, o, where] = l.split('|'); return { id, m, c, t, logic, o, where } })
