import React from 'react';

/** Render prop type for action buttons in modals */
export type BtnRenderFn = (props: { onPress: () => void }) => React.ReactNode;

/** Configuration for a single selector column */
export interface SelectColumn {
  /** Title displayed above the column */
  title: string;
  /** List of options for the column */
  values: string[];
  /**
   * If provided, appears as the first option representing "no selection".
   * The column will return null when this option is selected.
   */
  titleNull?: string;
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
  /** Called on every scroll change with the updated array of values */
  onChange: (values: (string | null)[]) => void;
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
