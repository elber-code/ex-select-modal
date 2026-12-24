import React from 'react';
import { Modal, Pressable, StyleSheet, Text, View } from 'react-native';
import { ExSelectModal } from './theme';
import { SelectModalProps } from './types';

/**
 * Modal wrapper using React Native's native Modal component.
 * Place <Select> as children.
 *
 * @example
 * <SelectModal visible={visible} onClose={onClose} onConfirm={() => onConfirm(draft)}>
 *   <Select columns={columns} value={draft} onChange={setDraft} />
 * </SelectModal>
 */
export function SelectModal({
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

  return (
    <Modal
      visible={visible}
      transparent
      animationType="slide"
      statusBarTranslucent
      onRequestClose={onClose}
      // Without this, iOS only allows the modal in portrait and rotates a landscape app
      supportedOrientations={['portrait', 'portrait-upside-down', 'landscape-left', 'landscape-right']}
    >
      <View style={styles.container}>
        <Pressable style={StyleSheet.absoluteFill} onPress={onClose} />
        <View style={[styles.cardBase, t.card]}>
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
        </View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'flex-end' },
  cardBase:  { shadowColor: '#000', shadowOffset: { width: 0, height: -3 }, shadowOpacity: 0.08, shadowRadius: 8, elevation: 10 },
  pillBase:  {},
  headerBase:{},
  titleBase: {},
  actions:   { flexDirection: 'row', gap: 10, marginTop: 20 },
  btn:       { flex: 1, height: 48, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  btnTxt:    {},
  pressed:   { opacity: 0.7 },
});
