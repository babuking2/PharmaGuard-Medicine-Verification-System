# Architecture

```text
Mobile / Desktop Browser
        |
        v
React UI (Vite, responsive CSS)
  |-- ZXing camera scanner
  |-- Tesseract OCR (manual review)
  |-- Dashboard / search / reports
        |
        | HTTPS JSON + Bearer JWT
        v
Express REST API
  |-- Authentication + RBAC
  |-- Verification service
  |-- Medicine catalogue
  |-- Scan audit trail
  |-- Suspicious-product reports
        |
        v
MongoDB
  |-- Users
  |-- Medicines
  |-- ScanEvents
  |-- Reports
```

## Trust boundaries
The browser, camera input, OCR output, barcode contents and user-submitted photographs are untrusted. The API validates inputs and treats all matches as database-record matches, not proof of physical authenticity.

## Mobile strategy
The React application is responsive and scanner-enabled on supported mobile browsers. Camera access requires HTTPS in deployed environments (localhost is permitted for development). This is a web/mobile-web deliverable, not a native iOS/Android binary.
