import { TextStyle, ViewStyle } from 'react-native';

// ─── Picker styles ────────────────────────────────────────────────────────────

export type ExSelectStylesDef = {
  /** Label above each scroll column */
  columnTitle: TextStyle;
  /** Color of the selected item in the scroll picker */
  selectedColor: string;
  /** Color of unselected items */
  unselectedColor: string;
  /** Height of each scroll item in px */
  itemHeight: number;
  /** Font family for scroll items */
  fontFamily?: string;
  /** Color of the two selection indicator lines */
  lineColor?: string;
};

/**
 * Global styles for Select (column picker).
 * Modify any field before rendering to apply globally.
 *
 * @example
 * import { ExSelect } from '@elberpg/ex-select-modal';
 * ExSelect.styles.selectedColor = '#0a84ff';
 */
export const ExSelect = {
  styles: {
    columnTitle: {
      flex: 1, textAlign: 'center', fontSize: 12, fontWeight: '600',
      color: '#888', textTransform: 'uppercase', letterSpacing: 0.4,
    } as TextStyle,
    selectedColor:   '#111',
    unselectedColor: '#111',
    itemHeight: 48,
  } as ExSelectStylesDef,
};

// ─── Modal styles ─────────────────────────────────────────────────────────────

export type ExSelectModalStylesDef = {
  /** Main modal card (background, border radius, padding) */
  card: ViewStyle;
  /** Drag pill at the top of the card */
  pill: ViewStyle;
  /** Title text */
  title: TextStyle;
  /** Separator below the title */
  headerBorder: ViewStyle;
  /** Confirm button container */
  btnConfirm: ViewStyle;
  /** Cancel button container */
  btnCancel: ViewStyle;
  /** Clear button container */
  btnClear: ViewStyle;
  /** Confirm button text */
  btnConfirmText: TextStyle;
  /** Cancel button text */
  btnCancelText: TextStyle;
  /** Clear button text */
  btnClearText: TextStyle;
  /** Semi-transparent backdrop color */
  backdropColor: string;
};

/**
 * Global styles for SelectModal / SelectModalOverlay.
 * Modify any field before rendering to apply globally.
 *
 * @example
 * import { ExSelectModal } from '@elberpg/ex-select-modal';
 * ExSelectModal.styles.card = { backgroundColor: '#1c1c1e', borderTopLeftRadius: 28, borderTopRightRadius: 28 };
 */
export const ExSelectModal = {
  styles: {
    card: {
      backgroundColor: '#fff',
      borderTopLeftRadius: 20,
      borderTopRightRadius: 20,
      paddingTop: 8,
      paddingBottom: 32,
      paddingHorizontal: 16,
      overflow: 'hidden',
    } as ViewStyle,
    pill: {
      width: 36, height: 4, backgroundColor: '#ddd',
      borderRadius: 2, alignSelf: 'center', marginBottom: 12,
    } as ViewStyle,
    title:        { fontSize: 16, fontWeight: '600', color: '#111' } as TextStyle,
    headerBorder: { alignItems: 'center', marginBottom: 12, paddingBottom: 12, borderBottomWidth: 0.5, borderBottomColor: '#e0e0e0' } as ViewStyle,
    btnConfirm:     { backgroundColor: '#111' } as ViewStyle,
    btnCancel:      { backgroundColor: '#f0f0f0' } as ViewStyle,
    btnClear:       { backgroundColor: '#fee2e2' } as ViewStyle,
    btnConfirmText: { fontSize: 15, fontWeight: '600', color: '#fff' } as TextStyle,
    btnCancelText:  { fontSize: 15, fontWeight: '500', color: '#333' } as TextStyle,
    btnClearText:   { fontSize: 15, fontWeight: '500', color: '#dc2626' } as TextStyle,
    backdropColor: 'rgba(0,0,0,0.45)',
  } as ExSelectModalStylesDef,
};
