import React,{createRef,useState} from 'react';
import {it,expect,vi} from 'vitest';
import {render,screen} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {BrickProvider,Button,Input,Modal,Select} from '@shanhaife/brick-ui';
import type {InputRef} from '@shanhaife/brick-ui';
Object.defineProperty(window,'matchMedia',{value:()=>({matches:false,addListener:vi.fn(),removeListener:vi.fn(),addEventListener:vi.fn(),removeEventListener:vi.fn()})});
globalThis.ResizeObserver=class {observe(){} unobserve(){} disconnect(){}};
const original=window.getComputedStyle;window.getComputedStyle=el=>original(el);
HTMLElement.prototype.scrollTo=()=>{};
it('installed tar supports events, clear, and native namespaced Modal',async()=>{
  const ref=createRef<InputRef>(); const cleared=vi.fn(); const changed=vi.fn();
  function App(){const [v,set]=useState('');const [open,show]=useState(false);const [value,choose]=useState<string|undefined>('x');return <BrickProvider><Input aria-label="packed" ref={ref} value={v} onChange={e=>set(e.target.value)}/><Button onClick={()=>show(true)}>Open {v}</Button><Select allowClear value={value} onClear={cleared} onChange={v=>{changed(v);choose(v);}} options={[{value:'x',label:'X'},{value:'y',label:'Y'}]}/><output>{value??'empty'}</output><Modal open={open} title="Packed modal" onCancel={()=>show(false)}>Hello</Modal></BrickProvider>;}
  const {container}=render(<App/>);const user=userEvent.setup();await user.type(screen.getByLabelText('packed'),'tar');
  expect(ref.current!.input!.value).toBe('tar');
  await user.click(screen.getByRole('combobox'));await user.click(await screen.findByText('Y'));
  expect(screen.getByRole('status').textContent).toBe('y');
  await user.click(container.querySelector('.brick-select-clear')!);
  expect(cleared).toHaveBeenCalledTimes(1);expect(changed).toHaveBeenLastCalledWith(undefined);
  expect(screen.getByRole('status').textContent).toBe('empty');
  expect(container.querySelector('.brick-select-selection-item')).toBeNull();
  await user.click(screen.getByRole('button',{name:'Open tar'}));
  expect(await screen.findByRole('dialog')).toBeTruthy();
  expect(document.body.querySelector('.brick-modal .brickicon')).not.toBeNull();
  expect(document.body.querySelector('.brick-modal-render')).toBeNull();
  expect(container.querySelector('.brick-modal')).toBeNull();
});
