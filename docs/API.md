# API reference

Base URL: `/api`

## Authentication
`POST /auth/register` — `{name,email,password}`; public registration always creates `user`.
`POST /auth/login` — `{email,password}`.
`GET /auth/me` — authenticated profile.

## Medicines
`GET /medicines?search=paracetamol` — authenticated catalogue search.
`GET /medicines/:id` — authenticated record.
`POST /medicines` — pharmacist, inspector, admin. Fields: `name, brand, manufacturer, registrationNumber, gtin, batchNumber, serialNumber, mfgDate, expiryDate, dosageForm, strength, source`.

## Verification
`POST /verify` — `{gtin,batchNumber,serialNumber}`. Returns independent record and expiry statuses plus scan event ID.
`GET /scans` — current user's scan history.

## Reports
`POST /reports` — `{medicineName,gtin,batchNumber,description,contactEmail}`.
`GET /reports` — inspector/admin.

## Dashboard
`GET /dashboard` — inspector/admin counts.
