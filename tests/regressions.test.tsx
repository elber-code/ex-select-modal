import React from 'react';
import { PanResponder } from 'react-native';
import { act, render } from '@testing-library/react-native';
import { Select } from '../src/Select';
import { ColumnPicker } from '../src/ColumnPicker';

jest.mock('../src/ColumnPicker', () => {
  const React = require('react');
  const { View } = require('react-native');
  const Actual = jest.requireActual('../src/ColumnPicker').ColumnPicker;
  return { ColumnPicker: (props: any) => React.createElement(View, { ...props, testID: 'column' }, React.createElement(Actual, props)) };
});

afterEach(() => jest.restoreAllMocks());

test('acepta una columna vacía sin fallar ni emitir cambios', async () => {
  const onChange = jest.fn();
  await render(<Select columns={[{ title: 'Vacía', items: [] }]} onChange={onChange} />);
  expect(onChange).not.toHaveBeenCalled();
});

test('ignora gestos en una columna vacía', async () => {
  let handlers: any;
  jest.spyOn(PanResponder, 'create').mockImplementation((config) => {
    handlers = config;
    return { panHandlers: {} };
  });
  const onChange = jest.fn();
  await render(<ColumnPicker items={[]} nullLabel="" value={null} onChange={onChange} />);
  await act(() => handlers.onPanResponderRelease({}, { dy: -48 }));
  expect(onChange).not.toHaveBeenCalled();
});

test('conserva las otras columnas y devuelve los metadatos del elemento', async () => {
  const onChange = jest.fn();
  const view = await render(<Select
    columns={[{ title: 'Unidad', items: [{ label: 'Kilos', value: 'kg', extra: { id: 7 } }] },
      { title: 'Color', items: ['rojo', 'azul'] }]}
    value={['kg', 'azul']} onChange={onChange} />);
  const item = { label: 'Libras', value: 'lb', extra: { id: 8 } };
  await act(() => view.getAllByTestId('column')[0].props.onChange('lb', item));
  expect(onChange).toHaveBeenCalledWith(['lb', 'azul'], item);
});

test('reposiciona la selección si cambian las opciones', async () => {
  const props = { nullLabel: '', value: 'b', onChange: jest.fn() };
  const { Animated } = require('react-native');
  const spring = jest.spyOn(Animated, 'spring');
  const view = await render(<ColumnPicker {...props} items={[{label:'A',value:'a'},{label:'B',value:'b'}]} />);
  spring.mockClear();
  await view.rerender(<ColumnPicker {...props} items={[{label:'B',value:'b'}]} />);
  expect(spring).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ toValue: -0 }));
});

test('conserva las selecciones sucesivas cuando value no está controlado', async () => {
  const onChange=jest.fn();
  const view=await render(<Select columns={[{title:'Unidad',items:['kg','lb']},{title:'Color',items:['rojo','azul']}]} onChange={onChange} />);
  await act(() => view.getAllByTestId('column')[0].props.onChange('lb',{label:'lb',value:'lb'}));
  await act(() => view.getAllByTestId('column')[1].props.onChange('azul',{label:'azul',value:'azul'}));
  expect(onChange).toHaveBeenLastCalledWith(['lb','azul'],{label:'azul',value:'azul'});
});
