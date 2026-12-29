# Safety and verification policy

## Result meanings
- `record_match`: identifiers match a record stored in PharmaGuard. Not a guarantee of genuineness.
- `not_found`: no matching record exists in this application's database. It does not automatically mean counterfeit.
- `duplicate_serial_review`: the same serial has been scanned before; investigate possible legitimate repeat scans, returns, or code copying.
- `expired`: recorded expiry date is in the past.
- `near_expiry`: recorded expiry is within the configured 90-day window.
- `date_unreadable` / `invalid_date`: dates need human review.

## Required workflow
1. Scan code or enter identifiers.
2. Confirm OCR-extracted text manually against the physical pack.
3. Compare the record with trusted, authorized source records.
4. If anything is suspicious, quarantine from routine workflow according to local policy and refer to an authorized pharmacist/regulator.
5. Do not consume, dispense, or destroy a medicine based solely on this app's result.
6. Laboratory testing is required to confirm chemical composition and quality.

## Data governance
Only ingest medicine/product data from authorized sources. Record source, retrieval timestamp, jurisdiction, and provenance for every imported record. Do not scrape protected systems or assume a public portal offers an API.
