import { createRef } from 'react';
import { BrickProvider, Button, Input, Select, Modal } from '../packages/brick-ui/src/index.js';
import type { ButtonRef, InputRef, RefSelectProps } from '../packages/brick-ui/src/index.js';
import {Table,Form} from '../packages/brick-ui/src/index.js';
import type {GetRef} from '../packages/brick-ui/src/index.js';
const tableRef=createRef<GetRef<typeof Table>>();
export const tableValid=<Table<{id:string}> ref={tableRef} columns={[{render:(_,record)=>record.id.toUpperCase()}]} />;
export const formValid=<Form<{name:string}> onFinish={values=>values.name.toUpperCase()}><Form.Item name="name"><Input.Search/></Form.Item></Form>;
// @ts-expect-error table record is not a number
export const tableInvalid=<Table<{id:string}> dataSource={[{id:1}]} />;
const button = createRef<ButtonRef>();
const input = createRef<InputRef>();
const select = createRef<RefSelectProps>();
export const valid = <BrickProvider><Button ref={button}>OK</Button><Input ref={input} value="a" onChange={() => {}} /><Select<number> ref={select} value={1} options={[{value:1,label:'one'}]} onChange={v => v.toFixed()} /><Modal open={false} /></BrickProvider>;
// @ts-expect-error upstream Modal has no component ref
export const badModalRef = <Modal ref={createRef<HTMLDivElement>()} />;
// @ts-expect-error namespace cannot be overridden
export const badPrefix = <BrickProvider prefixCls="ant" />;
// @ts-expect-error numeric select cannot take a string value
export const badValue = <Select<number> value="wrong" />;
