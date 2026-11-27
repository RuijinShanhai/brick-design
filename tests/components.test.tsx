import React, { createRef, useState } from 'react';
import { describe, it, expect, vi } from 'vitest';
import { Modal as AntModal } from 'antd';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrickProvider, Button, Input, Select, Modal } from '@shanhaife/brick-ui';
import type { InputRef, ButtonRef, RefSelectProps } from '@shanhaife/brick-ui';

describe('built package consumer', () => {
  it('controlled Input, native Button ref and event forwarding', async () => {
    const input = createRef<InputRef>(); const button = createRef<ButtonRef>();
    function Consumer() { const [value,setValue] = useState(''); const [count,setCount] = useState(0); return <BrickProvider><Input aria-label="name" ref={input} value={value} onChange={e => setValue(e.target.value)} /><Button ref={button} onClick={() => setCount(n=>n+1)}>Count {count}</Button><output>{value}</output></BrickProvider>; }
    render(<Consumer />); const user=userEvent.setup();
    await user.type(screen.getByLabelText('name'), 'Brick');
    expect(screen.getByRole('status').textContent).toBe('Brick');
    input.current!.focus(); expect(document.activeElement).toBe(input.current!.input);
    expect(button.current).toBeInstanceOf(HTMLButtonElement);
    await user.click(button.current!); expect(screen.getByRole('button').textContent).toBe('Count 1');
    expect(button.current!.classList.contains('brick-btn')).toBe(true);
  });
  it('controlled Select interacts through its body portal', async () => {
    const ref=createRef<RefSelectProps>();
    const changed=vi.fn(); const cleared=vi.fn();
    function Consumer() { const [value,setValue] = useState<string | undefined>('a'); return <BrickProvider><Select allowClear ref={ref} value={value} onClear={cleared} onChange={v=>{changed(v);setValue(v);}} options={[{value:'a',label:'Alpha'},{value:'b',label:'Beta'}]} /><output>{value ?? 'empty'}</output></BrickProvider>; }
    const {container}=render(<Consumer />); const user=userEvent.setup();
    await user.click(screen.getByRole('combobox'));
    await user.click(await screen.findByText('Beta'));
    expect(screen.getByRole('status').textContent).toBe('b');
    expect(document.body.querySelector('.brick-select-dropdown')).not.toBeNull();
    expect(container.querySelector('.brick-select-dropdown')).toBeNull();
    expect(typeof ref.current!.focus).toBe('function');
    const clear=container.querySelector('.brick-select-clear');
    expect(clear).not.toBeNull();
    await user.click(clear!);
    expect(cleared).toHaveBeenCalledTimes(1);
    expect(changed).toHaveBeenLastCalledWith(undefined);
    expect(screen.getByRole('status').textContent).toBe('empty');
    expect(container.querySelector('.brick-select-selection-item')).toBeNull();
    await user.click(screen.getByRole('combobox'));
    await user.click(await screen.findByText('Alpha'));
    expect(screen.getByRole('status').textContent).toBe('a');
  });
  it('fixed provider namespace reaches Modal portal and close icon', async () => {
    const {container}=render(<BrickProvider {...({prefixCls:'evil',iconPrefixCls:'evilicon'} as object)}><Modal open title="Brick dialog" onCancel={() => {}}>Body</Modal></BrickProvider>);
    await waitFor(() => expect(screen.getByRole('dialog')).toBeTruthy());
    expect(container.querySelector('.brick-modal')).toBeNull();
    expect(document.body.querySelector('.brick-modal')).not.toBeNull();
    expect(document.body.querySelector('.brickicon')).not.toBeNull();
    expect(document.body.querySelector('.evil-modal,.ant-modal,.evilicon')).toBeNull();
    expect(document.body.querySelector('.brick-modal-render')).toBeNull();
    expect(screen.getByRole('dialog').textContent).toContain('Body');
  });
  it('matches upstream default Modal element structure without injecting wrappers', () => {
    const props={open:true,title:'Same',children:'Body',footer:null};
    const {unmount}=render(<BrickProvider><AntModal {...props}/></BrickProvider>);
    const shape=(node: Element): unknown => [node.tagName, ...Array.from(node.children).map(shape)];
    const native=shape(screen.getByRole('dialog'));
    unmount();
    render(<BrickProvider><Modal {...props}/></BrickProvider>);
    expect(shape(screen.getByRole('dialog'))).toEqual(native);
    expect(document.querySelector('.brick-modal-render')).toBeNull();
  });
  it('preserves caller modalRender output with no Brick-added div', () => {
    const custom=vi.fn(node=><section data-testid="custom-panel">{node}</section>);
    render(<BrickProvider><Modal open modalRender={custom}>Custom</Modal></BrickProvider>);
    expect(custom).toHaveBeenCalled();
    const panel=screen.getByTestId('custom-panel');
    expect(panel.parentElement?.classList.contains('brick-modal-render')).toBe(true);
    expect(panel.firstElementChild?.classList.contains('brick-modal-container')).toBe(true);
  });
});
