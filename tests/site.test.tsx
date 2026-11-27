import React from 'react';
import {it,expect} from 'vitest';
import {render,screen,waitFor} from '@testing-library/react';
import {ConfigProvider} from 'antd';
import userEvent from '@testing-library/user-event';
import {Showcase} from '../site/main.js';
it('showcase actually renders and responds to all four component interactions',async()=>{
  // jsdom cannot complete native CSS motion. Disable it via upstream test fixture only.
  const {container}=render(<ConfigProvider theme={{token:{motion:false}}}><Showcase/></ConfigProvider>);const user=userEvent.setup();
  for(const name of ['Button','Input','Select','Modal']) expect(screen.getByRole('heading',{name,exact:true})).toBeTruthy();
  await user.click(screen.getByRole('button',{name:'点击体验 · 0'}));
  expect(screen.getByLabelText('点击次数').textContent).toBe('已点击 1 次');
  await user.type(screen.getByLabelText('演示文本'),'Brick');
  expect(screen.getByLabelText('输入回显').textContent).toBe('Brick');
  await user.click(screen.getByRole('combobox'));
  const dropdown=document.body.querySelector('.brick-select-dropdown')!;
  expect(dropdown).toBeTruthy();expect(container.contains(dropdown)).toBe(false);
  const item=Array.from(dropdown.querySelectorAll('.brick-select-item-option')).find(e=>e.textContent==='Input')!;
  await user.click(item);
  expect(screen.getByLabelText('选择结果').textContent).toBe('当前选择：input');
  await user.click(container.querySelector('.brick-select-clear')!);
  expect(screen.getByLabelText('选择结果').textContent).toBe('当前选择：已清空');
  await user.click(screen.getByRole('button',{name:'打开对话框'}));
  expect(await screen.findByRole('dialog')).toBeTruthy();
  expect(document.querySelector('.brick-modal .brickicon')).toBeTruthy();
  expect(document.querySelector('.brick-modal-render')).toBeNull();
  await user.click(screen.getByRole('button',{name:'知道了'}));
  await waitFor(()=>expect(screen.queryByRole('dialog')).toBeNull());
});
