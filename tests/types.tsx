import { createRef } from 'react';
import { BrickProvider, Button, Input, Select, Modal } from '../packages/brick-ui/src/index.js';
import type { ButtonRef, InputRef, RefSelectProps, ModalRef } from '../packages/brick-ui/src/index.js';
const button = createRef<ButtonRef>();
const input = createRef<InputRef>();
const select = createRef<RefSelectProps>();
const modal = createRef<ModalRef>();
export const valid = <BrickProvider><Button ref={button}>OK</Button><Input ref={input} value="a" onChange={() => {}} /><Select<number> ref={select} value={1} options={[{value:1,label:'one'}]} onChange={v => v.toFixed()} /><Modal ref={modal} open={false} /></BrickProvider>;
// @ts-expect-error namespace cannot be overridden
export const badPrefix = <BrickProvider prefixCls="ant" />;
// @ts-expect-error numeric select cannot take a string value
export const badValue = <Select<number> value="wrong" />;
