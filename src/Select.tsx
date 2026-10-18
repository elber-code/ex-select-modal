import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ColumnPicker } from './ColumnPicker';
import { ExSelect } from './theme';
import { SelectItem, SelectItemInput, SelectProps } from './types';

/** Normalize a string or SelectItem to a full SelectItem */
function normalize(input: SelectItemInput): SelectItem {
  return typeof input === 'string' ? { label: input, value: input } : input;
}

/**
 * Scroll-based column picker (no modal wrapper).
 * Use inside <SelectModal> or <SelectModalOverlay> as children.
 *
 * @example
 * // Simple strings
 * <Select columns={[{ title: 'Unit', items: ['kg', 'lb'] }]} value={draft} onChange={setDraft} />
 *
 * // Label/value objects
 * <Select
 *   columns={[{ title: 'Unit', items: [{ label: 'Kilograms', value: 'kg' }] }]}
 *   value={draft}
 *   onChange={(values, item) => { setDraft(values); console.log(item); }}
 * />
 */
export function Select({ columns, value, onChange }: SelectProps) {
  const t = ExSelect.styles;

  const [internalValue, setInternalValue] = useState<(string | null)[]>([]);

  // Derive draft values from controlled values or the current internal selection.
  const draft: (string | null)[] = columns.map((col, i) => {
    const provided = value?.[i];
    if (provided !== undefined) return provided;
    const stored = internalValue[i];
    if (value === undefined && stored !== undefined && (
      (stored === null && col.titleNull !== undefined) ||
      col.items.some((item) => normalize(item).value === stored)
    )) return stored;
    return col.titleNull !== undefined ? null : (col.items[0] === undefined ? null : normalize(col.items[0]).value);
  });

  function setColumnValue(colIndex: number, val: string | null, item: SelectItem | null) {
    const nextValues = [...draft];
    nextValues[colIndex] = val;
    if (value === undefined) setInternalValue(nextValues);
    onChange(nextValues, item);
  }

  return (
    <>
      <View style={styles.columnHeaders}>
        {columns.map((col, i) => (
          <Text key={i} style={[styles.colTitleBase, t.columnTitle]}>{col.title}</Text>
        ))}
      </View>
      <View style={styles.columnsRow}>
        {columns.map((col, i) => {
          const normalizedItems: SelectItem[] = col.items.map(normalize);
          const pickerItems: (SelectItem | null)[] =
            col.titleNull !== undefined ? [null, ...normalizedItems] : normalizedItems;

          return (
            <View key={i} style={styles.columnWrap}>
              <ColumnPicker
                items={pickerItems}
                nullLabel={col.titleNull ?? ''}
                value={draft[i] ?? (pickerItems[0] === null ? null : pickerItems[0]?.value ?? null)}
                onChange={(val, item) => setColumnValue(i, val, item)}
                renderItem={col.renderItem}
                itemHeight={t.itemHeight}
                selectedColor={t.selectedColor}
                unselectedColor={t.unselectedColor}
                fontFamily={t.fontFamily}
                lineColor={t.lineColor}
              />
            </View>
          );
        })}
      </View>
    </>
  );
}

const styles = StyleSheet.create({
  columnHeaders: { flexDirection: 'row', marginBottom: 4 },
  colTitleBase:  {},
  columnsRow:    { flexDirection: 'row', height: 200 },
  columnWrap:    { flex: 1, overflow: 'hidden' },
});
