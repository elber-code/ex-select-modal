import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { ColumnPicker } from './ColumnPicker';
import { ExSelect } from './theme';
import { SelectProps } from './types';

/**
 * Scroll-based column picker (no modal wrapper).
 * Use inside <SelectModal> or <SelectModalOverlay> as children.
 *
 * @example
 * <SelectModal visible={visible} onClose={onClose} onConfirm={() => onConfirm(draft)}>
 *   <Select columns={columns} value={draft} onChange={setDraft} />
 * </SelectModal>
 */
export function Select({ columns, value, onChange }: SelectProps) {
  const t = ExSelect.styles;
  const ff = t.fontFamily;
  const lc = t.lineColor;

  function setColumnValue(i: number, val: string | null) {
    const next = value ? [...value] : columns.map((col) => col.titleNull !== undefined ? null : col.values[0] ?? null);
    next[i] = val;
    onChange(next);
  }

  const draft: (string | null)[] = columns.map((col, i) => {
    const provided = value?.[i];
    if (provided !== undefined) return provided;
    return col.titleNull !== undefined ? null : (col.values[0] ?? null);
  });

  return (
    <>
      <View style={styles.columnHeaders}>
        {columns.map((col, i) => (
          <Text key={i} style={[styles.colTitleBase, t.columnTitle]}>{col.title}</Text>
        ))}
      </View>
      <View style={styles.columnsRow}>
        {columns.map((col, i) => {
          const items: (string | null)[] = col.titleNull !== undefined ? [null, ...col.values] : col.values;
          return (
            <View key={i} style={styles.columnWrap}>
              <ColumnPicker
                items={items}
                nullLabel={col.titleNull ?? ''}
                value={draft[i] ?? (items[0] ?? null)}
                onChange={(val) => setColumnValue(i, val)}
                itemHeight={t.itemHeight}
                selectedColor={t.selectedColor}
                unselectedColor={t.unselectedColor}
                fontFamily={ff}
                lineColor={lc}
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
