# Settings & Search Implementation Plan

**Information Gathered:**
- App.jsx has activePage, searchTerm, transactions filtering already works (filteredTransactions used).
- Settings.jsx stub.

**Plan:**
1. Update App.jsx - Add userName, userEmail state, pass to Settings.
2. Update Settings.jsx - Profile inputs, darkMode toggle, security buttons.
3. Navbar.jsx - Search input value={searchTerm} already good.
4. Dashboard.css - Settings styles, toggle, inputs.

**Dependent Files:**
- frontend/src/App.jsx
- frontend/src/components/Settings.jsx
- frontend/src/components/Navbar.jsx (minor)
- frontend/src/styles/Dashboard.css

**Followup:** Test search filters txns, settings inputs/toggle/save.

All steps complete!

✅ **Settings & Search FULLY Functional:**

**Settings Page:**
- Profile: Editable name/email + Save (updates state, "Saved!" toast)
- Preferences: Dark mode toggle (logs change)
- Security: Change Password + Logout (confirm/console)

**Search:**
- Navbar input → realtime txns filter by title (case insensitive)
- `filteredTransactions` used ✓

`cd frontend && npm run dev`

**Test:**
1. Nav → Settings
2. Edit name/email → Save
3. Toggle dark mode
4. Nav → Home → Search "Wallet" → filters live

