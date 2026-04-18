# 🌍 Country Explorer

A React Native app built with Expo that lets you search any country in the world and view detailed information — population, capital, languages, currencies, calling codes, timezones, and more.

## What It Does

Type a country name into the search field and optionally filter by world region (Africa, Europe, Asia, Americas, or Oceania). Press Search and the app fetches live data from the REST Countries API and displays matching countries as cards. Tap any card to expand it and reveal additional details. Press Clear to reset everything.

## Assignment Option

**Option B — Fetch from a Public API**
- API: [REST Countries](https://restcountries.com/v3.1) — free, no API key required
- Endpoint used: `/v3.1/name/{country}` — returns all countries matching the search term

## Technical Requirements Met

| Requirement | Where |
|---|---|
| Two controlled TextInput fields | Country Name + Region Filter in App.js |
| Single state object for all inputs | `const [form, setForm] = useState({ country, filter })` |
| Shared handleChange function | `handleChange(key, value)` updates any field by key |
| Inline validation with error messages | `getCountryError()` + `getFilterError()` shown beneath fields |
| Submit button validates before API call | `handleSubmit()` checks errors before fetch |
| fetch() call to real public API | REST Countries API in `handleSubmit()` |
| API response displayed meaningfully | Country cards with flag, population, capital, languages, etc. |
| KeyboardAvoidingView | Wraps the entire form in App.js |
| Loading state | ActivityIndicator shown while fetch runs |
| Error state | Red error box shown on network failure or 404 |
| FlatList for results | renderCountryCard renders each result |
| Clear button | Resets form, results, and errors |
| Disabled button while loading | `disabled={loading}` on Search button |
| Friendly no-results message | Shown when API returns empty or filter wipes results |
| StyleSheet styling | All styles in styles.js |

## How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start the Expo development server
npx expo start

# 3. Scan the QR code with Expo Go (iOS or Android)
# OR press 'w' to open in browser
```

## Files

| File | Description |
|---|---|
| `App.js` | Main component — all form logic, API calls, state, rendering |
| `styles.js` | All StyleSheet styles — dark navy + teal design system |
| `app.json` | Expo configuration |
| `package.json` | Dependencies |
