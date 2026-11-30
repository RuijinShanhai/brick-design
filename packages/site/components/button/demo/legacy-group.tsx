import React from 'react';
import {DownloadOutlined} from '@ant-design/icons';
import {Button,Tooltip} from '@shanhaife/brick-ui';
import type {GetProps} from '@shanhaife/brick-ui';
type ButtonGroupProps=GetProps<typeof Button.Group>;
const CustomGroup:React.FC<ButtonGroupProps>=props=><Button.Group {...props}><Button type="primary">Button 1</Button><Button type="primary">Button 2</Button><Tooltip title="Tooltip"><Button type="primary" icon={<DownloadOutlined/>} disabled/></Tooltip><Tooltip title="Tooltip"><Button type="primary" icon={<DownloadOutlined/>}/></Tooltip></Button.Group>;
export default function Demo(){return <><CustomGroup size="small"/><br/><CustomGroup/><br/><CustomGroup size="large"/></>}
