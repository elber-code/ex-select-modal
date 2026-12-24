import React from 'react';
import { Animated, BackHandler, Text } from 'react-native';
import { act, fireEvent, render } from '@testing-library/react-native';
import { SelectModalOverlay } from '../src/SelectModalOverlay';

afterEach(() => jest.restoreAllMocks());

test('limpiar ejecuta onClear y cierra sin confirmar', async () => {
  const onClear=jest.fn(), onClose=jest.fn(), onConfirm=jest.fn();
  const view=await render(<SelectModalOverlay visible clearable onClear={onClear} onClose={onClose} onConfirm={onConfirm}><Text>Contenido</Text></SelectModalOverlay>);
  await fireEvent.press(view.getByText('Clear'));
  expect(onClear).toHaveBeenCalledTimes(1);
  expect(onClose).toHaveBeenCalledTimes(1);
  expect(onConfirm).not.toHaveBeenCalled();
});

test('reabrir cancela la animación anterior sin desmontar el contenido', async () => {
  const callbacks:any[]=[], stop=jest.fn();
  jest.spyOn(Animated,'parallel').mockImplementation(() => ({
    start:(cb:any)=>callbacks.push(cb), stop, reset:jest.fn(),
  }));
  const props={onClose:jest.fn(),onConfirm:jest.fn()};
  const view=await render(<SelectModalOverlay {...props} visible><Text>Contenido</Text></SelectModalOverlay>);
  await view.rerender(<SelectModalOverlay {...props} visible={false}><Text>Contenido</Text></SelectModalOverlay>);
  const close=callbacks.at(-1);
  await view.rerender(<SelectModalOverlay {...props} visible><Text>Contenido</Text></SelectModalOverlay>);
  await act(() => close?.({finished:false}));
  expect(view.getByText('Contenido')).toBeTruthy();
  expect(stop).toHaveBeenCalled();
});

test('el botón Atrás de Android cierra solo cuando está visible', async () => {
  // Jest corre como iOS, donde BackHandler no hace nada: se captura el listener
  let handler: (() => boolean) | undefined;
  jest.spyOn(BackHandler,'addEventListener').mockImplementation((_event: any, listener: any) => {
    handler=listener;
    return { remove: () => { handler=undefined; } } as any;
  });
  const onClose=jest.fn();
  const view=await render(<SelectModalOverlay visible onClose={onClose} onConfirm={jest.fn()}><Text>Contenido</Text></SelectModalOverlay>);
  await act(() => { expect(handler?.()).toBe(true); });
  expect(onClose).toHaveBeenCalledTimes(1);
  await view.rerender(<SelectModalOverlay visible={false} onClose={onClose} onConfirm={jest.fn()}><Text>Contenido</Text></SelectModalOverlay>);
  expect(handler).toBeUndefined();
});
