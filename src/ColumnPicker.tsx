import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  Animated,
  LayoutChangeEvent,
  PanResponder,
  StyleSheet,
  Text,
  View,
} from 'react-native';

interface ColumnPickerProps {
  /** All options, including null if titleNull was provided */
  items: (string | null)[];
  /** Text to display when the item is null */
  nullLabel: string;
  /** Currently selected value */
  value: string | null;
  onChange: (val: string | null) => void;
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

export function ColumnPicker({
  items,
  nullLabel,
  value,
  onChange,
  itemHeight = 48,
  selectedColor = '#111',
  unselectedColor = '#111',
  fontFamily,
  lineColor = '#ccc',
  fontSize = 17,
}: ColumnPickerProps) {
  const [containerHeight, setContainerHeight] = useState(itemHeight * 3);
  const spacing = containerHeight / 2 - itemHeight / 2;

  // Local state for immediate color feedback after release
  const [localValue, setLocalValue] = useState<string | null>(value);
  useEffect(() => { setLocalValue(value); }, [value]);

  const initialIndex = Math.max(0, items.indexOf(value));
  const translateY = useRef(new Animated.Value(-initialIndex * itemHeight)).current;
  const currentIndex = useRef(initialIndex);

  // Refs to prevent stale closures in PanResponder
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
        const rawY = g.dy - currentIndex.current * h;
        translateY.setValue(clamp(rawY, -(s - 1) * h - h / 2, h / 2));
      },
      onPanResponderRelease: (_e, g) => {
        const h = itemHeightRef.current;
        const s = itemsRef.current.length;
        const moved = Math.round(-g.dy / h);
        const newIndex = clamp(currentIndex.current + moved, 0, s - 1);
        currentIndex.current = newIndex;
        const newVal = itemsRef.current[newIndex];
        setLocalValue(newVal);
        onChangeRef.current(newVal);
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

  // Sync when the external value changes
  useEffect(() => {
    const newIndex = Math.max(0, items.indexOf(value));
    if (newIndex !== currentIndex.current) {
      currentIndex.current = newIndex;
      snapTo(newIndex);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const onLayout = (e: LayoutChangeEvent) => {
    setContainerHeight(e.nativeEvent.layout.height);
  };

  return (
    <View style={styles.root} onLayout={onLayout}>
      {/* Selection lines */}
      <View style={[styles.line, { top: spacing, backgroundColor: lineColor }]} pointerEvents="none" />
      <View style={[styles.line, { top: spacing + itemHeight, backgroundColor: lineColor }]} pointerEvents="none" />

      <View style={styles.overflow} {...panResponder.panHandlers}>
        <Animated.View
          style={[styles.list, { paddingVertical: spacing, transform: [{ translateY }] }]}
        >
          {items.map((item, i) => {
            const selected = item === localValue;
            const label = item === null ? nullLabel : item;
            return (
              <View key={i} style={[styles.item, { height: itemHeight }]}>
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
              </View>
            );
          })}
        </Animated.View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, alignSelf: 'stretch', position: 'relative' },
  overflow: { flex: 1, overflow: 'hidden' },
  list: { flexDirection: 'column' },
  item: { alignItems: 'center', justifyContent: 'center', width: '100%' },
  label: { textAlign: 'center' },
  line: {
    position: 'absolute', left: 4, right: 4,
    height: StyleSheet.hairlineWidth,
    zIndex: 1,
  },
});
