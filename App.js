// ═══════════════════════════════════════════════════════════
//  Country Explorer — App.js
//  Assignment 2: Multi-Input Form App with Validation & API
//  API Used: REST Countries (https://restcountries.com/v3.1)
//  No API key required.
// ═══════════════════════════════════════════════════════════

import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  KeyboardAvoidingView,
  Platform,
  ActivityIndicator,
  Image,
  ScrollView,
  SafeAreaView,
  StatusBar,
} from 'react-native';

// Import all our styles from the separate styles.js file
import styles from './styles';

// ── MAIN APP COMPONENT ────────────────────────────────────
export default function App() {

  // ── SINGLE STATE OBJECT tracking all form field values ──
  // This is ONE useState that holds BOTH inputs — required by the assignment.
  // The [key]: value pattern lets one shared handler update any field.
  const [form, setForm] = useState({
    country: '',   // what the user types in the main search field
    filter: '',    // optional region filter (Africa, Europe, Asia, etc.)
  });

  // ── SEPARATE STATES for UI feedback ──
  // These are kept separate from the form because they track
  // app status, not user input.
  const [loading, setLoading]   = useState(false);   // true while fetch is running
  const [error, setError]       = useState(null);    // holds an error message string or null
  const [results, setResults]   = useState([]);      // array of country objects from the API
  const [selected, setSelected] = useState(null);    // one country the user tapped to expand
  const [validated, setValidated] = useState(false); // tracks if user tried to submit (to show errors)

  // ── SHARED CHANGE HANDLER ────────────────────────────────
  // One function handles ALL text inputs.
  // It receives the field name (key) and the new value,
  // then spreads the existing form state and updates just that one key.
  // This is the pattern: { ...form, [key]: value }
  const handleChange = (key, value) => {
    setForm({ ...form, [key]: value });
  };

  // ── INLINE VALIDATION HELPERS ────────────────────────────
  // These functions return an error string if invalid, or null if valid.
  // They are called both on submit AND on every render (for inline display).

  const getCountryError = () => {
    if (!form.country.trim()) return 'Country name is required';
    if (form.country.trim().length < 2) return 'Please enter at least 2 characters';
    return null;
  };

  const getFilterError = () => {
    const valid = ['', 'africa', 'europe', 'asia', 'americas', 'oceania'];
    if (!valid.includes(form.filter.trim().toLowerCase())) {
      return 'Region must be: Africa, Europe, Asia, Americas, or Oceania';
    }
    return null;
  };

  // ── CLEAR HANDLER ────────────────────────────────────────
  // Resets the entire form, all results, all errors, and the selected card.
  const handleClear = () => {
    setForm({ country: '', filter: '' });
    setResults([]);
    setError(null);
    setSelected(null);
    setValidated(false);
  };

  // ── SUBMIT HANDLER — async/await version ─────────────────
  // This is the main function that runs when the user presses Search.
  // It validates first, then calls the REST Countries API.
  // async/await is the modern alternative to .then() chains.
  const handleSubmit = async () => {
    // Mark that the user has attempted to submit
    // (this triggers inline error messages to appear)
    setValidated(true);

    // Run validation — if any field has an error, stop here
    if (getCountryError() || getFilterError()) return;

    // Reset previous state before fetching
    setLoading(true);
    setError(null);
    setResults([]);
    setSelected(null);

    try {
      // Build the API URL based on what the user typed
      // REST Countries API: search by name → returns an array of matching countries
      const url = `https://restcountries.com/v3.1/name/${encodeURIComponent(form.country.trim())}`;
      
      // fetch() returns a Promise — await pauses here until the response arrives
      const response = await fetch(url);

      // If the server responded with 404 (not found), throw a friendly error
      if (response.status === 404) {
        throw new Error(`No countries found matching "${form.country}"`);
      }

      // If any other non-OK status, throw a generic error
      if (!response.ok) {
        throw new Error('Something went wrong. Please try again.');
      }

      // Parse the response body as JSON — also async, so we await it
      const data = await response.json();

      // If the user typed a region filter, filter the results client-side
      let filtered = data;
      if (form.filter.trim()) {
        filtered = data.filter(
          (c) => c.region?.toLowerCase() === form.filter.trim().toLowerCase()
        );
        // If the filter wiped out all results, show a helpful message
        if (filtered.length === 0) {
          throw new Error(`No countries matching "${form.country}" in region "${form.filter}"`);
        }
      }

      // Sort results alphabetically by common name
      filtered.sort((a, b) =>
        a.name.common.localeCompare(b.name.common)
      );

      // Store the results in state — this triggers a re-render
      setResults(filtered);

    } catch (e) {
      // .catch equivalent — any error in the try block lands here
      setError(e.message || 'Something went wrong. Please try again.');
    } finally {
      // finally always runs, whether there was an error or not
      // This ensures the loading spinner always disappears
      setLoading(false);
    }
  };

  // ── RENDER A SINGLE COUNTRY CARD ─────────────────────────
  // This function is passed to FlatList's renderItem prop.
  // It renders one card for each country in the results array.
  const renderCountryCard = ({ item, index }) => {
    const isExpanded = selected?.name?.common === item.name.common;

    // Format the population number with commas (e.g. 1,403,500,000)
    const population = item.population?.toLocaleString() ?? 'N/A';

    // Get the list of official languages as a comma-separated string
    const languages = item.languages
      ? Object.values(item.languages).join(', ')
      : 'N/A';

    // Get the currency name(s)
    const currencies = item.currencies
      ? Object.values(item.currencies).map((c) => `${c.name} (${c.symbol ?? '?'})`).join(', ')
      : 'N/A';

    // Get calling codes
    const callingCode = item.idd?.root
      ? `${item.idd.root}${(item.idd.suffixes ?? [''])[0]}`
      : 'N/A';

    return (
      // TouchableOpacity makes the card tappable — pressing it toggles the expanded view
      <TouchableOpacity
        style={[styles.card, isExpanded && styles.cardExpanded]}
        onPress={() => setSelected(isExpanded ? null : item)}
        activeOpacity={0.85}
      >
        {/* Flag emoji + country name row */}
        <View style={styles.cardHeader}>
          <Text style={styles.flagEmoji}>{item.flag ?? '🏳️'}</Text>
          <View style={styles.cardHeaderText}>
            <Text style={styles.countryName}>{item.name.common}</Text>
            <Text style={styles.officialName} numberOfLines={1}>
              {item.name.official}
            </Text>
          </View>
          {/* Region badge */}
          <View style={styles.regionBadge}>
            <Text style={styles.regionText}>{item.region}</Text>
          </View>
        </View>

        {/* Basic info always visible */}
        <View style={styles.cardBasic}>
          <InfoPill icon="👥" label="Population" value={population} />
          <InfoPill icon="🏙️" label="Capital" value={item.capital?.[0] ?? 'N/A'} />
        </View>

        {/* Expanded details — only shown when the card is tapped */}
        {isExpanded && (
          <View style={styles.cardDetails}>
            <View style={styles.detailDivider} />
            <DetailRow icon="🌐" label="Subregion" value={item.subregion ?? 'N/A'} />
            <DetailRow icon="🗣️" label="Languages" value={languages} />
            <DetailRow icon="💰" label="Currency" value={currencies} />
            <DetailRow icon="📞" label="Calling Code" value={callingCode} />
            <DetailRow icon="🛣️" label="Driving Side" value={item.car?.side ?? 'N/A'} />
            <DetailRow icon="⏰" label="Timezones" value={item.timezones?.join(', ') ?? 'N/A'} />
          </View>
        )}

        {/* Expand/collapse hint */}
        <Text style={styles.expandHint}>
          {isExpanded ? '▲ Tap to collapse' : '▼ Tap for more details'}
        </Text>
      </TouchableOpacity>
    );
  };

  // ── SMALL REUSABLE COMPONENTS ────────────────────────────
  // These are defined inside App so they have access to styles.
  // React Native encourages composing small pieces like this.

  // A pill-shaped chip showing an icon + label + value
  function InfoPill({ icon, label, value }) {
    return (
      <View style={styles.pill}>
        <Text style={styles.pillIcon}>{icon}</Text>
        <Text style={styles.pillLabel}>{label}: </Text>
        <Text style={styles.pillValue}>{value}</Text>
      </View>
    );
  }

  // A full-width row for the expanded detail section
  function DetailRow({ icon, label, value }) {
    return (
      <View style={styles.detailRow}>
        <Text style={styles.detailIcon}>{icon}</Text>
        <Text style={styles.detailLabel}>{label}</Text>
        <Text style={styles.detailValue}>{value}</Text>
      </View>
    );
  }

  // ── RENDER ───────────────────────────────────────────────
  // The return value is what gets displayed on screen.
  return (
    // SafeAreaView avoids the notch and system bars on iOS
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor="#0D1B2A" />

      {/* KeyboardAvoidingView prevents the keyboard from covering the inputs */}
      {/* Platform.OS check: iOS needs 'padding', Android needs 'height' */}
      <KeyboardAvoidingView
        style={styles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
      >
        <FlatList
          data={results}
          keyExtractor={(item) => item.cca3}   // cca3 is the unique 3-letter country code
          renderItem={renderCountryCard}
          keyboardShouldPersistTaps="handled"  // lets taps on cards work even with keyboard open

          // ── ListHeaderComponent: everything ABOVE the results list ──
          // Putting the form inside ListHeaderComponent means it scrolls
          // together with the results — much better UX than a fixed header.
          ListHeaderComponent={
            <View>
              {/* App header */}
              <View style={styles.header}>
                <Text style={styles.headerEmoji}>🌍</Text>
                <Text style={styles.headerTitle}>Country Explorer</Text>
                <Text style={styles.headerSubtitle}>
                  Search any country in the world
                </Text>
              </View>

              {/* ── FORM ── */}
              <View style={styles.form}>

                {/* INPUT 1: Country Name (required) */}
                <Text style={styles.label}>Country Name *</Text>
                <TextInput
                  style={[
                    styles.input,
                    // Add error border style if validated and field has an error
                    validated && getCountryError() && styles.inputError,
                  ]}
                  placeholder="e.g. France, Japan, Brazil…"
                  placeholderTextColor="#5A6A7A"
                  value={form.country}
                  // onChangeText calls handleChange with the field key and new value
                  onChangeText={(val) => handleChange('country', val)}
                  autoCapitalize="words"
                  returnKeyType="search"
                  onSubmitEditing={handleSubmit}
                />
                {/* Inline error — only shown after user tries to submit */}
                {validated && getCountryError() && (
                  <Text style={styles.errorInline}>{getCountryError()}</Text>
                )}

                {/* INPUT 2: Region Filter (optional) */}
                <Text style={styles.label}>Region Filter (optional)</Text>
                <TextInput
                  style={[
                    styles.input,
                    validated && getFilterError() && styles.inputError,
                  ]}
                  placeholder="Africa, Europe, Asia, Americas, Oceania"
                  placeholderTextColor="#5A6A7A"
                  value={form.filter}
                  onChangeText={(val) => handleChange('filter', val)}
                  autoCapitalize="words"
                  returnKeyType="search"
                  onSubmitEditing={handleSubmit}
                />
                {validated && getFilterError() && (
                  <Text style={styles.errorInline}>{getFilterError()}</Text>
                )}

                {/* Button row: Search + Clear */}
                <View style={styles.buttonRow}>
                  {/* Search button — disabled while loading */}
                  <TouchableOpacity
                    style={[styles.btnSearch, loading && styles.btnDisabled]}
                    onPress={handleSubmit}
                    disabled={loading}
                    activeOpacity={0.8}
                  >
                    <Text style={styles.btnSearchText}>
                      {loading ? 'Searching…' : '🔍  Search'}
                    </Text>
                  </TouchableOpacity>

                  {/* Clear button — only shown if there is something to clear */}
                  {(results.length > 0 || form.country || form.filter) && (
                    <TouchableOpacity
                      style={styles.btnClear}
                      onPress={handleClear}
                      activeOpacity={0.8}
                    >
                      <Text style={styles.btnClearText}>✕ Clear</Text>
                    </TouchableOpacity>
                  )}
                </View>
              </View>

              {/* Loading indicator */}
              {loading && (
                <View style={styles.loadingBox}>
                  <ActivityIndicator size="large" color="#4ECDC4" />
                  <Text style={styles.loadingText}>Searching countries…</Text>
                </View>
              )}

              {/* API / network error message */}
              {error && (
                <View style={styles.errorBox}>
                  <Text style={styles.errorBoxIcon}>⚠️</Text>
                  <Text style={styles.errorBoxText}>{error}</Text>
                </View>
              )}

              {/* Results count header */}
              {results.length > 0 && (
                <Text style={styles.resultsCount}>
                  {results.length} {results.length === 1 ? 'country' : 'countries'} found
                </Text>
              )}

              {/* No results message */}
              {!loading && !error && results.length === 0 && validated && (
                <View style={styles.emptyBox}>
                  <Text style={styles.emptyIcon}>🗺️</Text>
                  <Text style={styles.emptyText}>No results to show yet.</Text>
                  <Text style={styles.emptySubtext}>
                    Type a country name above and press Search.
                  </Text>
                </View>
              )}
            </View>
          }

          // Padding at the bottom so last card isn't hidden behind system bar
          ListFooterComponent={<View style={{ height: 40 }} />}
          contentContainerStyle={styles.listContent}
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
