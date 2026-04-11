# @elberpg/ex-select-modal

Composable scroll-column selector for React Native / Expo.  
1, 2, or 3 independent drum-scroll columns — no native dependencies, no `@elberpg/ex-modal` required.

[![npm version](https://img.shields.io/npm/v/@elberpg/ex-select-modal.svg)](https://www.npmjs.com/package/@elberpg/ex-select-modal)
[![license](https://img.shields.io/npm/l/@elberpg/ex-select-modal.svg)](./LICENSE)
[![platform](https://img.shields.io/badge/platform-React%20Native%20%7C%20Expo-blue.svg)](https://reactnative.dev)

> **Spanish docs:** [README_ES.md](./README_ES.md)

---

## Preview

| 1 Column | 2 Columns | 3 Columns |
|:-:|:-:|:-:|
| ![One column](./screenshots/select-one-column.png) | ![Two columns](./screenshots/select-two-columns.png) | ![Three columns](./screenshots/select-three-columns.png) |

Fully themeable via global style objects — no props required.

| Dark ☕ | Square ⬛ |
|:-:|:-:|
| ![Dark select](./screenshots/theme-dark-select.png) | ![Square select](./screenshots/theme-square-select.png) |

---

## Installation

```bash
npm install @elberpg/ex-select-modal
```

---

## Concept — composable pattern

The column picker and the modal are independent components. You compose them:

```tsx
<SelectModal visible={open} onClose={onClose} onConfirm={() => onConfirm(draft)}>
  <Select columns={columns} value={draft} onChange={setDraft} />
</SelectModal>
```

This gives full style control over each part independently.

---

## Select

Scroll-column picker with 1, 2, or 3 independent columns. Use standalone or inside any modal.

```tsx
import { Select, SelectColumn } from '@elberpg/ex-select-modal';

const COL_QTY: SelectColumn  = { title: 'Qty',  values: ['1','2','3','4','5'], titleNull: '—' };
const COL_UNIT: SelectColumn = { title: 'Unit', values: ['kg', 'lb', 'g', 'oz'] };

<Select
  columns={[COL_QTY, COL_UNIT]}
  value={draft}
  onChange={setDraft}
/>
```

### Props

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `columns` | `SelectColumns` | — | 1, 2, or 3 column definitions |
| `value` | `(string \| null)[]` | — | Current value; one element per column |
| `onChange` | `(values: (string \| null)[]) => void` | — | Called on every scroll change |

### SelectColumn

```ts
interface SelectColumn {
  title: string;      // Label above the column
  values: string[];   // List of options
  titleNull?: string; // Null option shown first (column returns null when selected)
}
```

**Example with null option:**

```tsx
const COL_SHADE: SelectColumn = {
  title: 'Shade',
  values: ['Light', 'Medium', 'Dark'],
  titleNull: 'None', // First option; value → null
};
```

---

## SelectModal — native RN Modal

Bottom-sheet using React Native's `Modal` component.

```tsx
import { Select, SelectModal } from '@elberpg/ex-select-modal';

const [open,  setOpen]  = useState(false);
const [val,   setVal]   = useState<(string | null)[]>([null, 'kg']);
const [draft, setDraft] = useState<(string | null)[]>([null, 'kg']);

<Pressable onPress={() => { setDraft(val); setOpen(true); }}>
  <Text>{val.filter(Boolean).join(' · ') || 'Select...'}</Text>
</Pressable>

<SelectModal
  visible={open}
  onClose={() => setOpen(false)}
  onConfirm={() => { setVal(draft); setOpen(false); }}
  title="Quantity and unit"
  clearable
  onClear={() => { setVal([null, null]); setOpen(false); }}
>
  <Select columns={[COL_QTY, COL_UNIT]} value={draft} onChange={setDraft} />
</SelectModal>
```

---

## SelectModalOverlay — style-based overlay

Same API as `SelectModal` but uses `position: absolute` instead of RN's `Modal`.  
Avoids conflicts with toasts, sheets, and other overlays. Must be placed at root level.

```tsx
import { Select, SelectModalOverlay } from '@elberpg/ex-select-modal';

<SelectModalOverlay
  visible={open}
  onClose={() => setOpen(false)}
  onConfirm={() => { setVal(draft); setOpen(false); }}
  title="Quantity and unit"
>
  <Select columns={[COL_QTY, COL_UNIT]} value={draft} onChange={setDraft} />
</SelectModalOverlay>
```

---

## Modal props — `SelectModalProps`

Shared by `SelectModal` and `SelectModalOverlay`.

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `visible` | `boolean` | — | Shows or hides the modal |
| `onClose` | `() => void` | — | Called when the backdrop or Cancel is tapped |
| `onConfirm` | `() => void` | — | Called when Confirm is tapped |
| `children` | `ReactNode` | — | The `<Select>` to render inside |
| `title` | `string` | — | Modal title |
| `confirmLabel` | `string` | `'Confirm'` | Confirm button text |
| `cancelLabel` | `string` | `'Cancel'` | Cancel button text |
| `clearable` | `boolean` | `false` | Show a Clear button |
| `clearLabel` | `string` | `'Clear'` | Clear button text |
| `onClear` | `() => void` | — | Called when Clear is tapped |
| `btnConfirm` | `({ onPress }) => ReactNode` | — | Replace the Confirm button |
| `btnCancel` | `({ onPress }) => ReactNode` | — | Replace the Cancel button |
| `btnClear` | `({ onPress }) => ReactNode` | — | Replace the Clear button |

---

## Return value

`onConfirm` is called with no arguments — you capture the value from your own draft state.  
`null` in the array means the `titleNull` option is selected for that column.

```tsx
const [draft, setDraft] = useState<(string | null)[]>([null, 'kg']);

<SelectModal onConfirm={() => { setVal(draft); setOpen(false); }}>
  <Select columns={[COL_QTY, COL_UNIT]} value={draft} onChange={setDraft} />
</SelectModal>

// draft[0] → null if titleNull is selected, or the selected string
// draft[1] → 'kg' | 'lb' | ...
```

---

## Global styles

Two separate style objects — one for the picker columns, one for the modal shell.

### `ExSelect.styles` — picker (scroll columns)

```ts
import { ExSelect } from '@elberpg/ex-select-modal';

ExSelect.styles.selectedColor   = '#0a84ff';
ExSelect.styles.unselectedColor = '#8e8e93';
ExSelect.styles.itemHeight      = 52;
ExSelect.styles.fontFamily      = 'Georgia';
ExSelect.styles.lineColor       = '#3a3a3c';
ExSelect.styles.columnTitle     = { fontSize: 11, color: '#888', textTransform: 'uppercase' };
```

| Field | Type | Description |
|-------|------|-------------|
| `selectedColor` | `string` | Color of the selected scroll item |
| `unselectedColor` | `string` | Color of unselected scroll items |
| `itemHeight` | `number` | Height of each scroll row in px |
| `fontFamily` | `string` | Font family for scroll item text |
| `lineColor` | `string` | Color of the two selection indicator lines |
| `columnTitle` | `TextStyle` | Label above each scroll column |

### `ExSelectModal.styles` — modal shell

```ts
import { ExSelectModal } from '@elberpg/ex-select-modal';

ExSelectModal.styles.card = {
  backgroundColor: '#1c1c1e',
  borderTopLeftRadius: 28,
  borderTopRightRadius: 28,
};
ExSelectModal.styles.title          = { fontSize: 17, fontWeight: '700', color: '#fff' };
ExSelectModal.styles.btnConfirm     = { backgroundColor: '#0a84ff' };
ExSelectModal.styles.btnConfirmText = { fontSize: 15, fontWeight: '600', color: '#fff' };
ExSelectModal.styles.backdropColor  = 'rgba(0,0,0,0.65)';
```

| Field | Type | Description |
|-------|------|-------------|
| `card` | `ViewStyle` | Main card (background, border radius, padding) |
| `pill` | `ViewStyle` | Drag pill at the top |
| `title` | `TextStyle` | Modal title (fontSize, color, fontFamily…) |
| `headerBorder` | `ViewStyle` | Separator below the title |
| `btnConfirm` | `ViewStyle` | Confirm button container |
| `btnCancel` | `ViewStyle` | Cancel button container |
| `btnClear` | `ViewStyle` | Clear button container |
| `btnConfirmText` | `TextStyle` | Confirm button text |
| `btnCancelText` | `TextStyle` | Cancel button text |
| `btnClearText` | `TextStyle` | Clear button text |
| `backdropColor` | `string` | Backdrop color + opacity (`rgba(…)`) |

---

## Custom button example

```tsx
<SelectModal
  btnConfirm={({ onPress }) => (
    <Pressable onPress={onPress} style={{ backgroundColor: '#0a84ff', borderRadius: 12, flex: 1, height: 48, alignItems: 'center', justifyContent: 'center' }}>
      <Text style={{ color: '#fff', fontWeight: '700' }}>Done</Text>
    </Pressable>
  )}
>
  <Select columns={[COL_UNIT]} value={draft} onChange={setDraft} />
</SelectModal>
```

---

## Important rule

Place modals **outside** any `ScrollView`.

```tsx
// ✅ Correct
return (
  <>
    <SafeAreaView>
      <ScrollView>...</ScrollView>
    </SafeAreaView>
    <SelectModal visible={open} onClose={onClose} onConfirm={onConfirm}>
      <Select columns={columns} value={draft} onChange={setDraft} />
    </SelectModal>
  </>
);

// ❌ Wrong — the modal scrolls with the content
return (
  <ScrollView>
    <SelectModal visible={open} .../>
  </ScrollView>
);
```
