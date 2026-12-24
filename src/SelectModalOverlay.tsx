import React, { useEffect, useRef, useState } from 'react';
import { Animated, Pressable, StyleSheet, Text, View, BackHandler } from 'react-native';
import { ExSelectModal } from './theme';
import { SelectModalProps } from './types';

/**
 * Modal wrapper using a style-based overlay (no native Modal).
 * Avoids conflicts with toasts and other overlays.
 * Place <Select> as children.
 *
 * Must be rendered at the root level of your tree so the absolute
 * positioning covers the screen.
 *
 * @example
 * <SelectModalOverlay visible={visible} onClose={onClose} onConfirm={() => onConfirm(draft)}>
 *   <Select columns={columns} value={draft} onChange={setDraft} />
 * </SelectModalOverlay>
 */
export function SelectModalOverlay({
  visible,
  onConfirm,
  onClose,
  children,
  title,
  confirmLabel = 'Confirm',
  cancelLabel = 'Cancel',
  clearLabel = 'Clear',
  clearable = false,
  onClear,
  btnConfirm: BtnConfirm,
  btnCancel: BtnCancel,
  btnClear: BtnClear,
}: SelectModalProps) {
  const t = ExSelectModal.styles;

  const fadeAnim  = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(400)).current;
  const [mounted, setMounted] = useState(visible);

  useEffect(() => {
    if (visible) setMounted(true);
    const transition = Animated.parallel([
      Animated.timing(fadeAnim, { toValue: visible ? 1 : 0, duration: visible ? 220 : 200, useNativeDriver: true }),
      visible
        ? Animated.spring(slideAnim, { toValue: 0, damping: 20, stiffness: 200, useNativeDriver: true })
        : Animated.timing(slideAnim, { toValue: 400, duration: 200, useNativeDriver: true }),
    ]);
    transition.start(({ finished }) => {
      if (finished && !visible) setMounted(false);
    });
    return () => transition.stop();
  }, [visible, fadeAnim, slideAnim]);

  // Android: the back button closes the overlay instead of leaving the screen
  const onCloseRef = useRef(onClose);
  useEffect(() => { onCloseRef.current = onClose; });
  useEffect(() => {
    if (!visible) return;
    const subscription = BackHandler.addEventListener('hardwareBackPress', () => {
      if (!onCloseRef.current) return false;
      onCloseRef.current();
      return true;
    });
    return () => subscription.remove();
  }, [visible]);

  if (!mounted) return null;

  return (
    <View style={styles.root} pointerEvents={visible ? 'box-none' : 'none'}>
      <Animated.View
        style={[StyleSheet.absoluteFill, { backgroundColor: t.backdropColor, opacity: fadeAnim }]}
        pointerEvents={visible ? 'auto' : 'none'}
      >
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
      </Animated.View>

      <Animated.View style={[styles.cardBase, t.card, { transform: [{ translateY: slideAnim }] }]}>
        <View style={[styles.pillBase, t.pill]} />

        {title ? (
          <View style={[styles.headerBase, t.headerBorder]}>
            <Text style={[styles.titleBase, t.title]}>{title}</Text>
          </View>
        ) : null}

        {children}

        <View style={styles.actions}>
          {BtnCancel
            ? BtnCancel({ onPress: onClose })
            : (
              <Pressable style={({ pressed }) => [styles.btn, t.btnCancel, pressed && styles.pressed]} onPress={onClose}>
                <Text style={[styles.btnTxt, t.btnCancelText]}>{cancelLabel}</Text>
              </Pressable>
            )
          }
          {clearable && (
            BtnClear
              ? BtnClear({ onPress: () => { onClear?.(); onClose(); } })
              : (
                <Pressable style={({ pressed }) => [styles.btn, t.btnClear, pressed && styles.pressed]}
                  onPress={() => { onClear?.(); onClose(); }}>
                  <Text style={[styles.btnTxt, t.btnClearText]}>{clearLabel}</Text>
                </Pressable>
              )
          )}
          {BtnConfirm
            ? BtnConfirm({ onPress: onConfirm })
            : (
              <Pressable style={({ pressed }) => [styles.btn, t.btnConfirm, pressed && styles.pressed]}
                onPress={onConfirm}>
                <Text style={[styles.btnTxt, t.btnConfirmText]}>{confirmLabel}</Text>
              </Pressable>
            )
          }
        </View>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  root:      { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, justifyContent: 'flex-end', zIndex: 9999, elevation: 9999 },
  cardBase:  { shadowColor: '#000', shadowOffset: { width: 0, height: -3 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 10 },
  pillBase:  {},
  headerBase:{},
  titleBase: {},
  actions:   { flexDirection: 'row', gap: 10, marginTop: 20 },
  btn:       { flex: 1, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  btnTxt:    {},
  pressed:   { opacity: 0.7 },
});
