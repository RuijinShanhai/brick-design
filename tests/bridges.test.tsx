import React,{createRef} from 'react';
import {describe,it,expect} from 'vitest';
import {render,screen,waitFor,act,cleanup} from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {App,BrickProvider,Form,Table,Input,Modal,theme,Tooltip,Drawer} from '@shanhaife/brick-ui';
import type {GetRef} from '@shanhaife/brick-ui';
import zhCN from '@shanhaife/brick-ui/locale/zh_CN';
describe('A risk bridges',()=>{
 it('preserves compound members, Form values/validation and Table ref',async()=>{
  const ref=createRef<GetRef<typeof Table>>();let result='';
  function Probe(){const [form]=Form.useForm<{name:string}>();return <BrickProvider><Input.Search aria-label="search"/><Input.Password aria-label="password"/><Input.TextArea aria-label="area"/><Form form={form} onFinish={v=>{result=v.name}}><Form.Item name="name" rules={[{required:true}]}><Input aria-label="name"/></Form.Item><button type="submit">submit</button></Form><Table<{id:string}> ref={ref} rowKey="id" dataSource={[{id:'one'}]} columns={[{dataIndex:'id',title:'id'}]} pagination={false}/></BrickProvider>}
  render(<Probe/>);await userEvent.click(screen.getByText('submit'));await screen.findByText('Please enter name');await userEvent.type(screen.getByLabelText('name'),'Brick');await userEvent.click(screen.getByText('submit'));await waitFor(()=>expect(result).toBe('Brick'));expect(typeof ref.current?.scrollTo).toBe('function');expect(Input.OTP).toBeTruthy();expect(Form.List).toBeTruthy();expect(Table.Column).toBeTruthy();
 });
 it('static Modal update/destroy stays in Brick portal',async()=>{
  let handle:ReturnType<typeof Modal.confirm>;
  await act(async()=>{handle=Modal.confirm({title:'Static test',content:'before',transitionName:'',maskTransitionName:''});});
  await screen.findAllByText('Static test');expect(document.querySelector('.brick-modal')).not.toBeNull();expect(document.querySelector('.ant-modal')).toBeNull();
  await act(async()=>{handle.update({content:'after'})});await screen.findByText('after');await act(async()=>{handle.destroy()});await waitFor(()=>expect(screen.queryAllByText('Static test')).toHaveLength(0));
 });
 it('hook + App messages + nested dark locale + portals and independent root',async()=>{
  function Probe(){const [modal,holder]=Modal.useModal();const app=App.useApp();return <><button onClick={()=>modal.info({title:'Hook test',transitionName:'',maskTransitionName:''})}>hook</button><button onClick={()=>app.message.success('App feedback')}>message</button><Tooltip title="Tip" open><span>target</span></Tooltip><Drawer open title="Drawer test">drawer</Drawer>{holder}</>}
  render(<BrickProvider locale={zhCN} theme={{algorithm:[theme.darkAlgorithm,theme.compactAlgorithm],token:{motion:false}}}><App><Probe/></App></BrickProvider>);
  await userEvent.click(screen.getByText('hook'));await screen.findAllByText('Hook test');await userEvent.click(screen.getByText('message'));await screen.findByText('App feedback');expect(document.querySelector('.brick-drawer')).not.toBeNull();expect(document.querySelector('.brick-tooltip')).not.toBeNull();expect(document.querySelector('.ant-modal,.ant-message,.ant-drawer,.ant-tooltip')).toBeNull();
  await act(async()=>Modal.destroyAll());cleanup();
  render(<BrickProvider><Input.Search aria-label="independent"/></BrickProvider>);expect(screen.getByLabelText('independent')).toBeTruthy();expect(document.querySelector('.brick-input')).not.toBeNull();
 });
});
