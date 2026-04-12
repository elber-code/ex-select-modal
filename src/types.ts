import React from 'react';

/** Render prop type for action buttons in modals */
export type BtnRenderFn = (props: { onPress: () => void }) => React.ReactNode;

/**
 * A single selectable option.
 * Pass a plain string for simple use, or an object to separate label from value
 * and attach extra metadata (icon, description, etc.).
 *
 * @example
 * // Simple
 * items: ['kg', 'lb', 'g']
 *
 * // With label/value
 * items: [{ label: 'Kilogramos', value: 'kg' }, { label: 'Libras', value: 'lb' }]
 *
 * // With extra metadata
 * items: [{ label: 'Kilogramos', value: 'kg', extra: { icon: '⚖️' } }]
 */
export interface SelectItem {
  label: string;
  value: string;
  extra?: unknown;
}

/** A string or a SelectItem — both are valid in the items array */
export type SelectItemInput = string | SelectItem;

/** Configuration for a single selector column */
export interface SelectColumn {
  /** Title displayed above the column */
  title: string;
  /**
   * List of options. Each entry can be a plain string or a SelectItem object.
   * Plain strings are normalized to { label: value, value: string } internally.
   */
  items: SelectItemInput[];
  /**
   * If provided, appears as the first option representing "no selection".
   * The column returns null when this option is selected.
   */
  titleNull?: string;
  /**
   * Optional custom renderer for each item in the scroll column.
   * Receives the normalized SelectItem and whether it is currently selected.
   * Return null to fall back to the default label text.
   */
  renderItem?: (item: SelectItem, selected: boolean) => React.ReactNode;
}

export type SelectColumns =
  | [SelectColumn]
  | [SelectColumn, SelectColumn]
  | [SelectColumn, SelectColumn, SelectColumn];

export interface SelectProps {
  /** 1 to 3 independent scroll columns */
  columns: SelectColumns;
  /**
   * Current value: one element per column.
   * null means the titleNull option is selected.
   */
  value?: (string | null)[];
  /**
   * Called on every scroll change.
   * @param values  Array of selected value strings (null = titleNull selected).
   * @param item    The single SelectItem that just changed (null = titleNull selected).
   *                Optional — existing handlers that only use values continue to work.
   */
  onChange: (values: (string | null)[], item?: SelectItem | null) => void;
}

/** Shared props for SelectModal and SelectModalOverlay */
export interface SelectModalProps {
  visible: boolean;
  onClose: () => void;
  /** Called when the Confirm button is pressed */
  onConfirm: () => void;
  children: React.ReactNode;
  title?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  clearLabel?: string;
  /** Shows a "Clear" button that calls onClear and closes the modal */
  clearable?: boolean;
  onClear?: () => void;
  /** Replaces the default Confirm button */
  btnConfirm?: BtnRenderFn;
  /** Replaces the default Cancel button */
  btnCancel?: BtnRenderFn;
  /** Replaces the default Clear button */
  btnClear?: BtnRenderFn;
}
