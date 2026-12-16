# The Borrow Club — Trust & Safety Requirements

**Status:** Proposed product and operational design; not implemented.  
**Audience:** Product, engineering, operations, legal advisers, payment providers, and insurers.  
**Market context:** Peer-to-peer rentals initially focused on Hyderabad, India.  
**Account model:** One account may both borrow and lend.

This specification is a planning document, not legal, insurance, or financial advice. It does not establish that the platform or any user is protected. All policies, thresholds, contracts, verification methods, retention periods, and response targets below require the reviews and decisions identified in this document before implementation or launch.

## 1. Principles and decision status

- Every future rental request requires explicit owner approval. A request is not a confirmed booking.
- Risk decisions should consider replacement value, portability and resale, foreseeable harm, fraud exposure, evidence quality, and the ability to recover an item—not value alone.
- The platform should collect the least sensitive data that can meet a documented purpose. A verified status should not expose identity documents to other users.
- Owner statements, uploaded evidence, provider results, and platform review outcomes are different kinds of information and must be labelled accordingly.
- An overdue return is a contractual/operational incident to assess. It is not automatically theft, fraud, or other criminal conduct.
- Deposits, verification, moderation, or evidence cannot guarantee return, repair, replacement, reimbursement, or safety.
- No monetary tier boundary, service-level target, insurer coverage, or legal duty is established by this document.

## 2. Risk-based rental eligibility

Use the tier with the greatest relevant risk factor. A low replacement value does not make an item eligible if its use is unsafe, restricted, or unlawful. Product and operations must define a reviewable classification rubric. The monetary bands, if any, are a product/legal/operations decision and must not be inferred from these examples.

### Proposed tiers

| Tier | Illustrative examples (not a classification decision) | Proposed renter verification | Ownership/listing evidence | Deposit and handover | Manual review and restriction |
|---|---|---|---|---|---|
| **Low value** | Ordinary household accessories or basic hobby equipment with limited resale and misuse risk | Verified email and phone before a request; identity checks only when a documented risk signal or applicable policy requires them | Owner declaration, listing photos, description, condition, and included accessories; retain provenance for later escalation | Set using documented item risk and expected loss, not an arbitrary multiplier. Two-party condition/accessory checklist and timestamped handover acknowledgement | Usually automated eligibility after basic checks; queue suspicious, inconsistent, or repeatedly reported accounts/listings. Restrict if identity/contact cannot be established or the item violates policy |
| **Medium value** | Consumer appliances, common power tools, or consumer electronics where loss/damage is material | Email and phone plus risk-based identity verification before owner approval; step-up verification for account or transaction anomalies | Owner declaration and item photos; request a redacted purchase record, lawful-possession evidence, make/model/serial, or other corroboration when risk warrants it | Explain the amount, holding party, release/deduction conditions, and dispute route before request. Full handover/return checklist; capture serial/identifiers when present | Manual review for elevated value/risk, mismatched evidence, unusual account activity, or prior unresolved incidents. Restrict unclear ownership or unsafe use |
| **High value** | Professional camera kits, premium electronics, or specialized equipment whose loss would be substantial | Identity verification completed through a reviewed provider before the request can proceed; account recovery/reverification checks and owner approval remain required | Document lawful ownership/possession; record make, model, serial where available, item and damage photographs, accessories, and support for estimated replacement value. Redact unrelated personal/financial details | Deposit must be separately stated and proportionate to a validated risk policy; it is not guaranteed compensation. Require bilateral detailed handover and return evidence | **Manual review required** for listing and rental eligibility. Restrict if evidence, identity, value, custody, safe-use, or recovery path cannot be assessed |
| **Restricted / high risk** | Items prohibited by law or platform policy, weapons, dangerous materials, or items with serious injury, misuse, or exceptional recovery risk | No self-serve eligibility. Any permitted exception would need validated specialist requirements and completed verification | Specialist lawful-possession, safety, and authorization review where relevant; otherwise do not list | No deposit or checklist can make an ineligible item safe or permitted | **Manual review and explicit policy/legal approval required** for any exception. Default to reject or disable categories that cannot be safely and lawfully supported |

### Tier policy decisions required

Before any tier-dependent feature is enabled, product, legal, and operations must decide:

1. Whether tiering is based on declared price, supported replacement value, item type, risk factors, or a combination.
2. Any monetary thresholds and how often they are reviewed. No threshold is specified here.
3. Which categories are prohibited, restricted, or require specialist/manual review.
4. Which evidence is proportionate for each tier and how disputed or unavailable evidence is handled.
5. Who can override a tier, the required reasons/approvals, and how the decision is audited.

## 3. Identity and account verification

### Proposed states

| State | Meaning | Proposed permitted actions |
|---|---|---|
| **Unverified** | Account exists; contact and identity checks incomplete | Browse public listings and maintain a draft profile. No rental request or public listing |
| **Email verified** | Control of the email address was confirmed | Browse and prepare a listing/request draft. No transaction request until required contact checks are complete |
| **Phone verified** | Control of the phone number was confirmed | May request or publish low-tier listings after email verification and policy checks; no high-value eligibility from phone verification alone |
| **Identity verification pending** | A reviewed identity provider has an outstanding check | Low-tier actions only if otherwise eligible; no high-value request/approval until a result is complete. Pending is not a positive result |
| **Identity verified** | Approved provider result meets the platform’s reviewed requirements | May be considered for eligible medium/high-tier activity subject to risk checks, item review, owner approval, and restrictions. It is not a guarantee of trustworthiness |
| **Verification failed** | Check failed, was inconclusive, expired, or could not be completed | No high-value activity; allow a documented retry, correction, or appeal path when appropriate. Do not expose provider failure details to other users |
| **Restricted** | A safety, fraud, legal, or unresolved-case restriction is in force | Block the actions specified by an authorized decision. Preserve access to notices, evidence submission, support, and appeals where appropriate |

Restrictions override other states. Store verification dimensions separately (email, phone, identity) rather than forcing every account into a misleading single ladder. Apply step-up verification when risk, account recovery, unusual activity, or a tier change justifies it.

### Abuse, recovery, privacy, and safeguards

- **Multiple accounts:** One person could evade restrictions or fabricate counterparties using multiple accounts. Define an account policy and risk-based detection process; do not treat shared devices/networks as proof of abuse. Human review and an appeal path are needed before serious restrictions.
- **Recovery and reverification:** Account recovery must verify control using reviewed factors, notify existing contact channels where safe, revoke old sessions/tokens, and flag changes before high-risk activity. Reverify after material identity changes, suspicious takeover signals, provider expiry, or a risk-tier increase.
- **High-value rentals:** Require a reviewed identity-verification result and manual eligibility review before a high-value request proceeds. Owner approval is still mandatory. Identity checks do not prove intent, solvency, ownership, or future return.
- **Data minimization:** Prefer provider attestation/reference, verification method, outcome, timestamps, expiry, and reason codes over copies of identity documents. Do not casually collect or store Aadhaar images. Any identity provider, identifier, or document flow requires applicable Indian legal/privacy review, security assessment, clear purpose/consent, and a retention plan.
- **Retention:** Define purpose-specific retention and deletion schedules with counsel and insurers/payment providers before launch, including legal holds, disputes, account closure, and backups. Never retain evidence indefinitely by default.
- **Security:** Restrict access by role and case assignment; encrypt in transit and at rest; protect secrets; use private evidence storage, short-lived access links, access logging, and incident response. Do not put identity documents, payment details, or evidence URLs in public profiles, client logs, analytics, or ordinary application logs.
- **Provider review:** Validate coverage, accuracy/appeal behavior, data location and subprocessors, breach handling, retention/deletion, accessibility, and whether the provider’s result is suitable for the intended Indian use case.

## 4. Item ownership and listing verification

### Evidence for high-value listings

Collect only what is needed to evaluate eligibility. A reviewer may request:

- Owner attestation that they own the item or have authority to rent it, and an explanation of lawful possession where ownership is not theirs.
- Make, model, serial number or other stable identifier where available; do not require a serial number an item does not have.
- Current photos showing the whole item, identifying marks where appropriate, and relevant sides/angles.
- Owner-declared existing scratches, damage, defects, and functional limitations.
- A complete accessory/included-items inventory.
- Owner-estimated replacement value and supporting evidence such as a redacted receipt, manufacturer details, or comparable-market evidence. A declared estimate is not an independently established value.
- Any safety, operating, age, or handling information needed to decide whether the item can be listed.

Avoid retaining unredacted purchase records or unrelated personal/financial details. If a listing cannot be verified proportionately, pause or reject it and tell the owner what can be corrected.

### Listing review states

Proposed states: `draft` → `submitted` → `under_review` → `approved`, `changes_requested`, or `rejected`; `suspended` may be applied later following a new risk signal or incident. Record actor, timestamp, reason, evidence references, and the version reviewed.

Label data accurately:

- **Owner-provided:** description, condition, accessories, ownership declaration, estimated value, and uploaded evidence.
- **Provider-confirmed:** only the precise result a verification provider attested to, with source and date where display is appropriate.
- **Platform-reviewed:** review status and scope (for example, listing fields/evidence reviewed), not a broad endorsement.
- **Not established:** legal ownership, authenticity, full condition, replacement value, safety in every use, or a future renter’s conduct unless a specific review has established that narrow fact.

Listing edits to identifiers, value, photos, or ownership should create a new reviewable version and may require reapproval.

## 5. Rental agreement and deposits

Before a future request can be approved/confirmed, the renter and owner should be shown an agreement snapshot containing:

- Parties’ account identifiers and the contact/identity details each is authorized to see.
- Item title, category, identifying make/model/serial (if applicable), condition, known damage, and included accessories.
- Rental start/end date and time, timezone, handover/return location arrangement, and minimum duration.
- Daily rate, duration calculation, all platform/payment fees if introduced, and total rental charge.
- Deposit amount, who holds it, when it may be released, evidence required for a proposed deduction, and the dispute process.
- Handover and return checklists and both-party acknowledgements.
- Late return, damage, missing accessory, cancellation, extension, and communication terms.
- Incident reporting channels, evidence submission, response/appeal process, and any payment-provider process.
- Agreement version, acceptance timestamps, and immutable association to the rental record.

Legal advisers must validate enforceability, required disclosures, consumer/payment implications, and terms for the actual operating model and location. The platform must not draft terms that promise legal outcomes.

### Deposit principles

- Set amounts using a documented, risk-based policy; do not invent a universal multiplier or represent the amount as a guarantee.
- Display the deposit separately from daily rent and the rental total. Do not describe a deposit as insurance.
- Explain the holding, release, cancellation, refund, and proposed-deduction process before acceptance.
- Release promptly according to a validated policy when no claim is pending; define holds and notices with payment/legal review.
- Base deductions on specific, time-relevant evidence and the agreement; provide both parties a response opportunity.
- Never forfeit a deposit automatically because a return is late, a party made an allegation, or a case was opened.
- Do not imply the deposit covers the complete replacement value or caps either party’s rights/liability.

## 6. Digital handover and return evidence

The checklist is a record of what participants documented, not a platform-certified inspection.

| Handover record | Return record |
|---|---|
| Rental/agreement ID; item identity and serial/identifier where available | Same rental/item identifiers |
| Photos from useful angles; disclose if a photo was unavailable | Repeat comparable angles and views |
| Existing scratches, damage, defects, and functional condition | Compare against handover; describe new/different condition without presuming cause |
| Included accessories with counts/identifiers | Confirm each accessory; note missing or substituted items |
| Capture date/time with timezone and server receipt timestamp; uploader and capture context where collected | Same timestamp/uploader context |
| Owner and renter separately acknowledge the recorded checklist or indicate disagreement | Both parties acknowledge or record disagreement; provide a dispute/report option |

Do not silently infer consent from non-response. An acknowledgement means the participant accepted the recorded checklist, not necessarily every statement in it. Preserve an explicit “declined to acknowledge” or “disputed” state.

### Evidence storage and access

- Keep originals and metadata associated with the rental and uploader. Store privately, not in public listing storage.
- Record content type, size, upload/receipt time, uploader, record/version, and a file digest if validated for integrity needs. A digest alone does not prove when or how a photo was taken.
- Use private object storage, scoped authorization, encryption, malware/type/size checks, short-lived access links, and logged access. Do not expose a bucket path as public access.
- Do not edit an original evidence object in place. Corrections/additions create a new version with actor, timestamp, and reason; retain the relationship to prior versions.
- Each party may access records relevant to their own rental and any active dispute, subject to redaction of unrelated personal data. Case-assigned staff may access only what is needed for review. Other users and ordinary admins have no general evidence-browsing access.
- Define retention, legal holds, deletion, export, and breach procedures with counsel before collecting evidence. Make no promise that an uploaded image proves condition or causation.

## 7. Incident and dispute management

### Case states and role permissions

Proposed states: `reported` → `triage` → `evidence_requested` → `response_pending` → `investigating` → `escalated` (optional) → `decision_recorded` → `appealed` (optional) → `resolved` / `closed`. A case may be reopened only through a recorded reason and authorized action. Define response windows and escalation targets before launch; this document does not promise a response time.

Roles:

- **Reporter / other rental party:** Submit a report, view notices and relevant case status, provide evidence, respond to allegations, and request review/appeal. Neither party can change the other’s evidence or decide the case.
- **Support triage:** Categorize, check for immediate safety needs, request information, and route cases. Cannot decide high-impact claims or alter evidence.
- **Investigator/moderator:** Review assigned case evidence, request a response from the other party, and recommend a reasoned decision. Cannot silently edit source records.
- **Senior reviewer:** Approve high-impact outcomes, account restrictions, or material financial recommendations under a two-person review policy to be finalized.
- **Payments/finance specialist:** Handle only authorized payment-provider actions and financial records needed for a case; cannot change incident facts.
- **System/service role:** Perform narrowly scoped authenticated operations; actions must be logged. No client-supplied role claim grants admin authority.

### Scenario-specific handling

| Incident | Initial handling and evidence focus | Resolution cautions |
|---|---|---|
| **Late return** | Confirm agreed deadline/timezone, check for an extension or communication, notify both parties, record owner report and renter response | Do not assume deliberate conduct; do not automatically charge, forfeit deposit, suspend, or label theft |
| **Non-return** | Follow the explicit sequence below; preserve communication and agreement/handover evidence | Overdue status is not a criminal finding. Any recovery, insurer, or legal escalation requires validated policy and qualified advice |
| **Accidental damage** | Preserve before/after photos, handover baseline, functional observations, timing, participant statements, and repair estimates where available | Do not assume cause or amount from one party’s estimate; offer response and independent review route |
| **Missing accessories** | Compare signed/contested accessory inventories and return records; request each party’s account | Distinguish not supplied, omitted from record, lost, and intentionally withheld; no automatic deduction |
| **Different returned condition** | Compare original files and timestamps; collect contextual statements and any agreed inspection record | Condition difference alone does not establish who caused it, intent, or liability |
| **Fraudulent listing** | Temporarily pause listing when proportionate; preserve listing versions, owner claims, submitted evidence, and reports; invite response when safe | Do not publicly label an account fraudulent before review; protect complainant identity and avoid exposing sensitive evidence |
| **Identity misuse** | Secure the affected account, preserve authentication/security logs with restricted access, notify through verified channels where safe, and provide recovery route | Avoid disclosing identity evidence to a reporting party; escalate potential compromise through security/legal process |
| **Payment dispute** | Link provider case/reference, agreement, payment status, and relevant messages; coordinate through provider’s prescribed process | Do not promise chargeback outcome, reverse a payment outside authorized provider flow, or conflate a payment dispute with item condition |
| **False or abusive incident report** | Assess evidence and pattern, ask clarifying questions, give a response/appeal opportunity, record any finding and basis | A report that is unsubstantiated or mistaken is not automatically malicious. Restrict only on proportionate evidence and an authorized review |

### Non-return workflow (required sequence)

1. **Return deadline passes:** Record the agreed deadline/timezone and mark the return as overdue for workflow purposes only.
2. **Overdue notification:** Send neutral notices to both parties using approved channels; invite an update/extension request. Avoid accusatory or criminal language.
3. **Owner reports non-return:** Create a case, record the owner’s report and requested outcome, and acknowledge that the report is an allegation.
4. **Evidence collection:** Preserve the agreement, item identifier, handover acknowledgements/photos, due time, extension messages, and relevant communications. Request evidence from both parties.
5. **Renter response opportunity:** Notify the renter and provide a reasonable, policy-defined way to explain, return the item, report an emergency, or dispute facts. Accommodate contact/recovery failures where appropriate.
6. **Investigation and escalation:** A case-assigned reviewer assesses both sides and risk. Escalate imminent safety concerns, suspected account compromise, high-value cases, or unresolved material conflicts to the appropriate senior/security/legal channel. Set timelines only after operations validation.
7. **Applicable recovery, insurance, or legal process:** Follow approved owner-authorized recovery steps and any written insurer/payment-provider process. Obtain qualified legal advice before external legal or law-enforcement escalation; do not imply that every overdue item should be reported as theft.
8. **Case resolution and audit record:** Record findings, evidence considered, actions, rationale, reviewer/approver, notices, appeal route, and closure state. An overdue case alone is not a criminal determination.

### Response and dispute safeguards

- Give the responding party notice of the material allegation and a reasonable opportunity to respond, except where a validated safety/security/legal reason requires controlled disclosure.
- Separate factual findings, policy decisions, payment actions, and external legal determinations.
- Keep claims and counterclaims labelled as claims until reviewed.
- Permit an appeal to a reviewer not solely responsible for the original decision where staffing allows; define eligibility and deadline before launch.
- Use proportionate interim measures (for example, pause a listing or block new high-risk requests) and record why, scope, review date, and notice.
- Define case deadlines and communication templates operationally before launch. Avoid promising a result or timeline in advance.

## 8. Admin and moderation workflow

The future operations console should provide queues for listing review, identity review, high-value rental review, incidents/disputes, appeals, and security events. Queue assignment must be explicit and auditable.

- Reviewers see only the data and evidence needed for their queue/case. Identity documents, if a reviewed provider flow ever requires them, must not be broadly visible to listing moderators.
- Record the subject, decision, policy version, evidence references, actor, timestamp, reason, reviewer, and any second approver.
- Require reasoned decisions for approval, rejection, restriction, evidence requests, and financial recommendations. Preserve earlier decisions rather than overwriting them.
- An administrator may append a correction or superseding decision with a reason; the original decision and its audit history remain available to authorized reviewers.
- Use least privilege, time-limited access where practical, separation of duties for high-impact actions, periodic access review, and monitored emergency access.
- Provide users with an appropriate notice and an appeal route, while withholding other users’ private evidence and security-sensitive details.
- Account restrictions need a defined scope (e.g. new requests, listing publication, or all account access), reason, start/review conditions, and reinstatement process.
- Admin actions and evidence access must be logged and reviewable. Do not offer a silent “edit case outcome” capability.

## 9. Insurance and financial protection — unresolved external dependency

No insurance or platform protection is currently established. Before making any protection statement or launching high-risk rentals, obtain written confirmation from an insurer that explicitly evaluates the actual peer-to-peer rental model, territories, item classes, transaction flow, and exclusions.

Assess these risks separately:

- Ordinary theft by an unrelated third party.
- Accidental damage while an item is rented or in another person’s custody.
- Property entrusted to another person under a rental arrangement.
- Deliberate non-return, conversion, or misappropriation by a renter.
- Loss or damage during pickup, delivery, or other transportation.
- Fraudulent listings, identity misuse, and intentional damage.

Coverage for one risk does not imply coverage for another. A policy may exclude property in the care/custody/control of another person, peer-to-peer commercial activity, specific items, geographic areas, or intentional acts. Confirm who is insured, who may claim, proof/notice requirements, deductibles, limits, settlement basis, subrogation, and cancellation/renewal terms in writing.

Private lending arranged outside a qualifying platform transaction must not be represented as receiving platform protection. Even a qualifying transaction must not be presented as protected until the actual written coverage and eligibility rules are confirmed and approved for user-facing disclosure.

### Pre-launch external questions

**Insurers / brokers**

- Does the policy explicitly cover peer-to-peer rental and entrusted property, including the actual platform’s role?
- Which of the listed loss scenarios are covered, excluded, capped, or subject to special proof?
- Which item types, values, locations, users, and transaction conditions qualify?
- Who is the insured/beneficiary, who submits a claim, and what are the notice, evidence, deductible, valuation, and appeal processes?
- Are deliberate non-return or misappropriation, intentional damage, and transport losses excluded?
- Does coverage apply only to platform-recorded/paid/approved transactions? What exactly qualifies?

**Payment providers**

- Can the provider lawfully support the proposed payment, deposit hold, release, partial deduction, refund, and dispute flows in India?
- What fund-holding, settlement, mandate, chargeback, KYC, recordkeeping, and consumer disclosure requirements apply?
- Can a deposit be held without being described as insurance or guaranteed recovery? What are the provider’s dispute timelines and permitted actions?
- What happens on failed, reversed, disputed, or delayed payments, and which party may initiate each action?

**Legal and privacy advisers**

- What terms, consumer disclosures, tax, platform/intermediary, contract, payment, and dispute requirements apply to this operating model?
- Which identity checks and data fields are lawful, necessary, proportionate, and accessible in the intended Indian market?
- What privacy notices, consent, data-subject rights, retention, deletion, breach, and cross-border/vendor review are required?
- What is the correct process for suspected crime or immediate danger, and what may the platform communicate without making a legal determination?
- Are proposed deposits, deductions, late-return terms, rental agreements, and evidence acknowledgements enforceable and fair?
- What limitation, licensing, or operational requirements apply to restricted categories?

Until these questions are resolved in writing where applicable, do not claim insurance, compensation, guaranteed recovery, guaranteed refunds, or full replacement.

## 10. User-facing trust information

The interface may display only specific, current, supportable facts:

- **Verification:** “Email verified,” “Phone verified,” or a narrowly described provider status, with a clear explanation that verification does not guarantee conduct or safety. Do not expose identity documents or provider failure details.
- **Listing review:** “Listing reviewed” only with scope and review date or current status. Do not imply that every item claim or physical condition has been independently proven.
- **Handover evidence:** Show whether a checklist was recorded and whether each party acknowledged or disputed it. Do not imply the platform inspected the item.
- **Rental terms:** Show the exact owner-provided terms and distinguish them from platform policy.
- **Deposit:** Show amount, who handles it, and the validated release/deduction terms. Do not call it insurance or guaranteed compensation.
- **Incident process:** Explain how to report a problem, what evidence may be requested, and that both parties may be contacted. Do not promise a particular decision or resolution time before operational targets exist.

Do not create fake trust scores, review counts, identity/ownership verification badges, “safe” labels, insurance shields, or safety guarantees. No trust indicator should be generated from illustrative demo data.

## 11. Technical architecture handoff (future Supabase; not implemented)

Use the same `user_id` identity for borrowing and lending. Participant roles belong to a transaction, not separate renter/owner account types. These are conceptual entities, not migrations or finalized schemas.

| Entity | Important fields and relationships | Proposed access |
|---|---|---|
| `verification_records` | `id`, `user_id`, dimension (email/phone/identity), provider/reference, status, reason code, created/updated/expiry timestamps, reviewer, policy version | User reads limited own status; authorized verification staff/service manage sensitive metadata. Never expose raw provider payload by default |
| `listing_verifications` | `id`, `listing_id`, `owner_user_id`, tier/risk factors, review state/version, evidence references, reviewer, reasons, timestamps | Owner sees own listing status and requests for changes; assigned reviewers access evidence; renters see only approved public scope |
| `rental_agreements` | `id`, `listing_id`, `owner_user_id`, `renter_user_id`, item snapshot/identifier, dates/timezone, price, deposit terms, agreement version, acceptance timestamps, request/approval status | Only the two participants and narrowly authorized support can read; parties cannot rewrite an accepted snapshot |
| `handover_records` | `id`, `agreement_id`, kind (`handover`/`return`), checklist snapshot, status (acknowledged/disputed/declined), participant acknowledgements, captured/received timestamps | Both participants can add their own acknowledgement or disagreement; cannot edit the other party’s record |
| `evidence_files` | `id`, `agreement_id`/`incident_id`/`listing_verification_id`, uploader, private object key, type/size/digest, version/parent, timestamps, retention/hold state | Private storage. Parties access only evidence shared for their transaction/case; assigned staff access by case. No public object access |
| `incidents` | `id`, `agreement_id`, reporter, incident type, status, severity, claim summary, assigned reviewer, timestamps, policy version, resolution reference | Participants read relevant case notices/status and submit own evidence; sensitive internal notes are staff-only |
| `disputes` | `id`, `incident_id`, issue type, each party position, evidence references, payment-provider reference if applicable, status, outcome reference | Participants access their own dispute materials and published rationale; internal deliberation remains restricted |
| `admin_decisions` | `id`, subject type/id, case, actor, action, reason, evidence/version references, policy version, prior/superseded decision, approver, timestamp | Append-only to normal application roles; only authorized service/operations can append. No silent updates/deletes |
| `appeals` | `id`, decision/incident reference, appellant, grounds, status, assigned independent reviewer, result reference, timestamps | Appellant submits and reads own appeal status; reviewer reads necessary case records; appeal outcome is separately recorded |
| `audit_logs` | `id`, actor/service identity, action, entity/reference, timestamp, reason, request/correlation ID, limited before/after metadata | Append-only, restricted audit-reader access, monitored access. Avoid sensitive data in event payloads |

### Future Row Level Security and storage requirements

- Enable RLS on every user-facing table and private storage bucket before exposing client access. Deny by default.
- Derive the authenticated user from the trusted Supabase auth context; never accept `user_id`, owner/renter role, reviewer status, or admin status from a client payload as authority.
- Verify participant access through the related agreement/listing and restrict records to the appropriate participant and state. A listing owner must not access a renter’s identity provider records.
- Keep identity-provider references, internal reviewer notes, fraud signals, and unredacted evidence out of public listing/profile queries.
- Implement privileged operations in trusted server-side code or narrowly scoped database functions with authorization checks, validation, and audit entries. Do not ship service-role secrets to the browser.
- Make agreement snapshots, evidence originals, admin decisions, and audit history append-only through normal user paths. Corrections create linked versions/events; privileged access itself is logged and periodically reviewed.
- Use a private storage bucket and policies tied to the related authorized record. Short-lived signed links are issued only after authorization; never treat an unguessable file path as access control.
- Define retention and legal-hold logic before evidence collection. Deletion jobs must respect active cases and legal requirements and themselves be auditable.
- Test RLS and storage policies for cross-user, cross-listing, cross-case, anonymous, and role-escalation access before production.

## 12. Launch gates and unresolved decisions

The following are launch blockers for the affected functionality, not work completed by this document:

- Legal/privacy review of terms, identity verification, deposits, data processing, retention, restricted categories, and incident escalation.
- Written insurer confirmation for the specific rental model and the scenarios to be represented to users—or a clear no-coverage policy and matching disclosures.
- Payment-provider confirmation for the intended charge/deposit/hold/refund/dispute flows.
- Product-approved risk rubric, item categories, any thresholds, verification eligibility, evidence requirements, and manual-review staffing.
- Operationally approved incident response windows, escalation contacts, appeals process, evidence handling, and account-restriction rules.
- Security design, RLS/storage implementation, auditability, data retention, and tested access-control policies.
- User-facing copy reviewed against actual capabilities; remove unsupported trust/safety claims.

### Product-owner decisions requested

1. Which item categories should be prohibited or require specialist review at launch?
2. What risk factors and evidence determine low, medium, and high value, and who approves thresholds?
3. Which tiers require email, phone, identity verification, manual listing review, and manual rental review?
4. Should the MVP support any deposit at all before payment-provider and legal validation?
5. What response and appeal windows can operations reliably meet?
6. What interim account/listing restrictions are acceptable while a serious case is investigated?
7. Which insurer/provider is being evaluated, and what rental scenarios must be explicitly covered?
8. What evidence and verification retention schedule is justified for each purpose?
9. Which team/role owns case decisions, escalations, appeals, privacy requests, and security incidents?
10. Is the launch limited to Hyderabad and the existing localities, and what future geographic expansion requires new review?

## 13. Implementation sequencing

This specification should inform—not be replaced by—future implementation:

1. Resolve launch gates and product-owner decisions above.
2. Finalize policy/state transitions and agreement/disclosure language with qualified advisers and providers.
3. Design Supabase entities, RLS, private evidence storage, audit events, and threat/access tests.
4. Implement verification and listing-review gates before enabling high-risk listings or requests.
5. Implement agreement snapshots, deposits/payment handling only after provider/legal approval, and two-sided handover records.
6. Implement incident intake, evidence access, investigation, decisions, restrictions, and appeals with operational staffing.
7. Add user-facing trust status only after its source, scope, freshness, and truthful wording are implemented and tested.

No frontend workflow, backend service, verification provider, payment integration, insurance product, or legal process is implemented by this document.
