// ═══════════════════════════════════════════════════════════
//  Country Explorer — styles.js
//  All styles live here, imported by App.js.
//  React Native uses StyleSheet (not CSS) — values are numbers
//  (not "px"), and only a subset of CSS properties are supported.
// ═══════════════════════════════════════════════════════════

import { StyleSheet, Platform } from 'react-native';

// ── Design tokens (like CSS variables) ──
// Changing a value here updates it everywhere it's used.
const C = {
  bg:        '#0D1B2A',   // deep navy — app background
  surface:   '#152336',   // slightly lighter — card background
  surfaceAlt:'#1C2F45',   // expanded card background
  border:    '#1F3550',   // subtle border color
  accent:    '#4ECDC4',   // teal — primary action color
  accentDim: '#2A8F88',   // darker teal for pressed states
  amber:     '#FFD166',   // warm amber — headings and highlights
  danger:    '#FF6B6B',   // red — errors
  text:      '#E8F0F8',   // near-white body text
  textDim:   '#8A9BB0',   // muted secondary text
  white:     '#FFFFFF',
};

// ── StyleSheet.create() compiles styles at startup for performance ──
// This is different from inline style objects — React Native recommends
// always using StyleSheet.create() for static styles.
const styles = StyleSheet.create({

  // ── LAYOUT ────────────────────────────────────────────────
  safe: {
    flex: 1,
    backgroundColor: C.bg,
  },

  flex: {
    flex: 1,
  },

  listContent: {
    paddingHorizontal: 18,
    paddingBottom: 20,
  },

  // ── HEADER ────────────────────────────────────────────────
  header: {
    alignItems: 'center',
    paddingTop: 32,
    paddingBottom: 24,
  },

  headerEmoji: {
    fontSize: 52,
    marginBottom: 8,
  },

  headerTitle: {
    fontSize: 30,
    fontWeight: '800',
    color: C.amber,
    letterSpacing: -0.5,
    // React Native doesn't support custom fonts without setup,
    // so we use system font weights to achieve a strong look.
  },

  headerSubtitle: {
    fontSize: 14,
    color: C.textDim,
    marginTop: 4,
    fontStyle: 'italic',
  },

  // ── FORM ──────────────────────────────────────────────────
  form: {
    backgroundColor: C.surface,
    borderRadius: 20,
    padding: 20,
    borderWidth: 1,
    borderColor: C.border,
    marginBottom: 16,
    // Shadow for iOS
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.3,
    shadowRadius: 16,
    // Shadow for Android
    elevation: 8,
  },

  label: {
    fontSize: 12,
    fontWeight: '700',
    color: C.accent,
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 6,
    marginTop: 4,
  },

  // ── CONTROLLED TEXT INPUTS ────────────────────────────────
  // "Controlled" means: value= is set from state, onChangeText updates state.
  // React Native does not have a default input style — we build it ourselves.
  input: {
    backgroundColor: '#0D1B2A',
    borderWidth: 1.5,
    borderColor: C.border,
    borderRadius: 12,
    paddingHorizontal: 16,
    paddingVertical: Platform.OS === 'ios' ? 14 : 10,
    color: C.text,
    fontSize: 15,
    marginBottom: 6,
  },

  // Applied dynamically when a field has a validation error
  inputError: {
    borderColor: C.danger,
  },

  // Inline error message shown below a field
  errorInline: {
    color: C.danger,
    fontSize: 12,
    marginBottom: 10,
    marginLeft: 4,
  },

  // ── BUTTONS ───────────────────────────────────────────────
  buttonRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 14,
  },

  btnSearch: {
    flex: 1,
    backgroundColor: C.accent,
    borderRadius: 12,
    paddingVertical: 14,
    alignItems: 'center',
    justifyContent: 'center',
    // Subtle shadow to lift the button
    shadowColor: C.accent,
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 4,
  },

  btnSearchText: {
    color: '#0D1B2A',
    fontWeight: '800',
    fontSize: 15,
    letterSpacing: 0.3,
  },

  // Applied when loading=true to show the button is disabled
  btnDisabled: {
    backgroundColor: C.accentDim,
    opacity: 0.7,
  },

  btnClear: {
    backgroundColor: 'transparent',
    borderWidth: 1.5,
    borderColor: C.border,
    borderRadius: 12,
    paddingVertical: 14,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
  },

  btnClearText: {
    color: C.textDim,
    fontWeight: '600',
    fontSize: 14,
  },

  // ── LOADING STATE ─────────────────────────────────────────
  loadingBox: {
    alignItems: 'center',
    paddingVertical: 32,
    gap: 12,
  },

  loadingText: {
    color: C.textDim,
    fontSize: 14,
    fontStyle: 'italic',
  },

  // ── ERROR STATE ───────────────────────────────────────────
  errorBox: {
    backgroundColor: 'rgba(255, 107, 107, 0.12)',
    borderWidth: 1,
    borderColor: 'rgba(255, 107, 107, 0.35)',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    marginBottom: 16,
  },

  errorBoxIcon: {
    fontSize: 20,
  },

  errorBoxText: {
    flex: 1,
    color: C.danger,
    fontSize: 14,
    lineHeight: 20,
  },

  // ── RESULTS COUNT LABEL ───────────────────────────────────
  resultsCount: {
    color: C.textDim,
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 12,
    marginLeft: 2,
  },

  // ── EMPTY / NO-RESULTS STATE ──────────────────────────────
  emptyBox: {
    alignItems: 'center',
    paddingVertical: 40,
    gap: 8,
  },

  emptyIcon: {
    fontSize: 48,
    marginBottom: 8,
  },

  emptyText: {
    color: C.text,
    fontSize: 16,
    fontWeight: '600',
  },

  emptySubtext: {
    color: C.textDim,
    fontSize: 13,
    textAlign: 'center',
    lineHeight: 18,
  },

  // ── COUNTRY CARD ──────────────────────────────────────────
  card: {
    backgroundColor: C.surface,
    borderRadius: 18,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: C.border,
    // iOS shadow
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 10,
    // Android shadow
    elevation: 4,
  },

  // Style applied when a card is expanded (tapped)
  cardExpanded: {
    backgroundColor: C.surfaceAlt,
    borderColor: C.accent,
    borderWidth: 1.5,
  },

  // Top row of the card: flag + name + region badge
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    marginBottom: 12,
  },

  flagEmoji: {
    fontSize: 36,
  },

  cardHeaderText: {
    flex: 1,
  },

  countryName: {
    fontSize: 18,
    fontWeight: '800',
    color: C.text,
    letterSpacing: -0.3,
  },

  officialName: {
    fontSize: 11,
    color: C.textDim,
    marginTop: 1,
  },

  regionBadge: {
    backgroundColor: 'rgba(78, 205, 196, 0.15)',
    borderRadius: 8,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderWidth: 1,
    borderColor: 'rgba(78, 205, 196, 0.3)',
  },

  regionText: {
    color: C.accent,
    fontSize: 10,
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },

  // Row of info pills below the header
  cardBasic: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 8,
  },

  // Individual info pill chip
  pill: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.05)',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 6,
    gap: 4,
  },

  pillIcon: {
    fontSize: 13,
  },

  pillLabel: {
    fontSize: 11,
    color: C.textDim,
    fontWeight: '600',
  },

  pillValue: {
    fontSize: 11,
    color: C.text,
    fontWeight: '700',
  },

  // Expand/collapse hint text at bottom of card
  expandHint: {
    fontSize: 10,
    color: C.textDim,
    textAlign: 'center',
    marginTop: 8,
    letterSpacing: 0.3,
  },

  // ── EXPANDED CARD DETAILS ─────────────────────────────────
  cardDetails: {
    marginTop: 4,
  },

  detailDivider: {
    height: 1,
    backgroundColor: C.border,
    marginVertical: 12,
  },

  detailRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    paddingVertical: 6,
    gap: 10,
  },

  detailIcon: {
    fontSize: 15,
    width: 22,
    textAlign: 'center',
  },

  detailLabel: {
    width: 100,
    fontSize: 12,
    fontWeight: '700',
    color: C.textDim,
    textTransform: 'uppercase',
    letterSpacing: 0.4,
    paddingTop: 1,
  },

  detailValue: {
    flex: 1,
    fontSize: 13,
    color: C.text,
    lineHeight: 18,
  },

});

export default styles;
