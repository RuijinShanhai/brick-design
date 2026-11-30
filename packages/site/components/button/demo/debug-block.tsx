import React from 'react';
import {DownloadOutlined} from '@ant-design/icons';
import {Button,Form} from '@shanhaife/brick-ui';
export default function Demo(){return <Form><Form.Item><Button size="large" shape="round" block style={{marginBottom:12}}>Submit</Button><Button size="large" shape="round" icon={<DownloadOutlined/>}/></Form.Item></Form>}
