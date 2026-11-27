import React, { createRef, useState } from 'react';
import { describe, it, expect } from 'vitest';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { BrickProvider, Button, Input, Select, Modal } from '@shanhaife/brick-ui';
import type { InputRef, ButtonRef, ModalRef, RefSelectProps } from '@shanhaife/brick-ui';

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
    function Consumer() { const [value,setValue] = useState('a'); return <BrickProvider><Select ref={ref} value={value} onChange={setValue} options={[{value:'a',label:'Alpha'},{value:'b',label:'Beta'}]} /><output>{value}</output></BrickProvider>; }
    const {container}=render(<Consumer />); const user=userEvent.setup();
    await user.click(screen.getByRole('combobox'));
    await user.click(await screen.findByText('Beta'));
    expect(screen.getByRole('status').textContent).toBe('b');
    expect(document.body.querySelector('.brick-select-dropdown')).not.toBeNull();
    expect(container.querySelector('.brick-select-dropdown')).toBeNull();
    expect(typeof ref.current!.focus).toBe('function');
  });
  it('fixed provider namespace reaches Modal portal and close icon', async () => {
    const ref=createRef<ModalRef>();
    const {container}=render(<BrickProvider {...({prefixCls:'evil',iconPrefixCls:'evilicon'} as object)}><Modal ref={ref} open title="Brick dialog" onCancel={() => {}}>Body</Modal></BrickProvider>);
    await waitFor(() => expect(screen.getByRole('dialog')).toBeTruthy());
    expect(container.querySelector('.brick-modal')).toBeNull();
    expect(document.body.querySelector('.brick-modal')).not.toBeNull();
    expect(document.body.querySelector('.brickicon')).not.toBeNull();
    expect(document.body.querySelector('.evil-modal,.ant-modal,.evilicon')).toBeNull();
    expect(ref.current).toBeInstanceOf(HTMLDivElement);
    expect(ref.current!.textContent).toContain('Body');
  });
});
