import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Animated,
  LayoutChangeEvent,
  PanResponder,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SelectItem } from './types';

interface ColumnPickerProps {
  /** Normalized items — null represents the titleNull option */
  items: (SelectItem | null)[];
  /** Text to display for the null option */
  nullLabel: string;
  /** Currently selected value string (null = titleNull selected) */
  value: string | null;
  /** Called when the selected value changes */
  onChange: (val: string | null, item: SelectItem | null) => void;
  /** Optional custom renderer — return null to use the default label text */
  renderItem?: (item: SelectItem, selected: boolean) => React.ReactNode;
  itemHeight?: number;
  selectedColor?: string;
  unselectedColor?: string;
  fontFamily?: string;
  lineColor?: string;
  fontSize?: number;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(v, max));
}

function findIndex(items: (SelectItem | null)[], value: string | null): number {
  return items.findIndex((item) =>
    item === null ? value === null : item.value === value,
  );
}

export function ColumnPicker({
  items,
  nullLabel,
  value,
  onChange,
  renderItem,
  itemHeight = 48,
  selectedColor = '#111',
  unselectedColor = '#111',
  fontFamily,
  lineColor = '#ccc',
  fontSize = 17,
}: ColumnPickerProps) {
  const [containerHeight, setContainerHeight] = useState(itemHeight * 3);
  const spacing = containerHeight / 2 - itemHeight / 2;

  const [localValue, setLocalValue] = useState<string | null>(value);
  useEffect(() => { setLocalValue(value); }, [value]);

  const initialIndex = Math.max(0, findIndex(items, value));
  const translateY = useRef(new Animated.Value(-initialIndex * itemHeight)).current;
  const currentIndex = useRef(initialIndex);

  const itemsRef      = useRef(items);
  const itemHeightRef = useRef(itemHeight);
  const onChangeRef   = useRef(onChange);

  useLayoutEffect(() => {
    itemsRef.current      = items;
    itemHeightRef.current = itemHeight;
    onChangeRef.current   = onChange;
  });

  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderMove: (_e, g) => {
        const h = itemHeightRef.current;
        const s = itemsRef.current.length;
        if (s === 0) return;
        const rawY = g.dy - currentIndex.current * h;
        translateY.setValue(clamp(rawY, -(s - 1) * h - h / 2, h / 2));
      },
      onPanResponderRelease: (_e, g) => {
        const h = itemHeightRef.current;
        const s = itemsRef.current.length;
        if (s === 0) return;
        const moved = Math.round(-g.dy / h);
        const newIndex = clamp(currentIndex.current + moved, 0, s - 1);
        currentIndex.current = newIndex;
        const newItem = itemsRef.current[newIndex];
        const newVal = newItem === null ? null : newItem.value;
        setLocalValue(newVal);
        onChangeRef.current(newVal, newItem ?? null);
        snapTo(newIndex);
      },
    }),
  ).current;

  function snapTo(index: number) {
    Animated.spring(translateY, {
      toValue: -index * itemHeightRef.current,
      useNativeDriver: true,
      damping: 20,
      stiffness: 200,
    }).start();
  }

  useEffect(() => {
    const newIndex = Math.max(0, findIndex(items, value));
    currentIndex.current = newIndex;
    snapTo(newIndex);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, items, itemHeight]);

  const onLayout = (e: LayoutChangeEvent) => {
    setContainerHeight(e.nativeEvent.layout.height);
  };

  return (
    <View style={styles.root} onLayout={onLayout}>
      <View style={[styles.line, { top: spacing, backgroundColor: lineColor }]} pointerEvents="none" />
      <View style={[styles.line, { top: spacing + itemHeight, backgroundColor: lineColor }]} pointerEvents="none" />

      <View style={styles.overflow} {...panResponder.panHandlers}>
        <Animated.View
          style={[styles.list, { paddingVertical: spacing, transform: [{ translateY }] }]}
        >
          {items.map((item, i) => {
            const selected = item === null ? localValue === null : item.value === localValue;
            const label = item === null ? nullLabel : item.label;

            const customNode = item !== null && renderItem ? renderItem(item, selected) : null;

            return (
              <View key={i} style={[styles.item, { height: itemHeight }]}>
                {customNode ?? (
                  <Text
                    style={[
                      styles.label,
                      {
                        fontSize,
                        fontFamily,
                        color: selected ? selectedColor : unselectedColor,
                        opacity: selected ? 1 : 0.3,
                        fontWeight: selected ? '600' : '300',
                      },
                    ]}
                  >
                    {label}
                  </Text>
                )}
              </View>
            );
          })}
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root:     { flex: 1, alignSelf: 'stretch', position: 'relative' },
  overflow: { flex: 1, overflow: 'hidden' },
  list:     { flexDirection: 'column' },
  item:     { alignItems: 'center', justifyContent: 'center', width: '100%' },
  label:    { textAlign: 'center' },
  line: {
    position: 'absolute', left: 4, right: 4,
    height: StyleSheet.hairlineWidth,
    zIndex: 1,
  },
});
