import React from 'react';
import {useLocale,Link} from 'dumi';
import catalog from '../../../src/data/catalog.json';
export default function ComponentOverview(){const cn=useLocale().id==='zh-CN';return <><p>{cn?'完整固定源组件目录；未迁入页面明确待完成。':'Complete fixed-source component catalog; pending pages are not claimed implemented.'}</p><div className="brick-overview">{catalog.filter(x=>x.slug!=='overview').map(x=><article key={x.slug}><strong>{x.title} {cn?x.subtitle:''}</strong><p>{x.group}</p>{x.status==='implemented'?<Link to={`/components/${x.slug}${cn?'-cn':''}`}>{cn?'打开':'Open'}</Link>:<span>{cn?'待迁入':'Pending migration'}</span>}</article>)}</div></>}
