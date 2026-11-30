import React from 'react';
import { Table } from '@shanhaife/brick-ui';
export default function SemanticPreview({semantics,children}:{componentName:string;semantics:{name:string;desc:string;version:string}[];children:React.ReactNode}) {
 return <section><div style={{padding:24,border:'1px dashed #1677ff'}}>{children}</div><Table rowKey="name" pagination={false} dataSource={semantics} columns={[{title:'Semantic DOM',dataIndex:'name'},{title:'Description / 描述',dataIndex:'desc'},{title:'Version',dataIndex:'version'}]}/></section>;
}
