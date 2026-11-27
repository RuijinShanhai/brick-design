import {createRef} from 'react';
import {BrickProvider,Button,Input,Select,Modal} from '@shanhaife/brick-ui';
import type {InputRef,ButtonRef,RefSelectProps} from '@shanhaife/brick-ui';
export const sample=<BrickProvider><Button ref={createRef<ButtonRef>()}>Packed</Button><Input ref={createRef<InputRef>()}/><Select<number> ref={createRef<RefSelectProps>()} value={1}/><Modal open={false}/></BrickProvider>;
// @ts-expect-error no invented Modal component ref
export const invalidModal=<Modal ref={createRef<HTMLDivElement>()}/>;
