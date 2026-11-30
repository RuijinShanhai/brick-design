import React from 'react';
import { App, BrickProvider } from '@shanhaife/brick-ui';
import zhCN from '@shanhaife/brick-ui/locale/zh_CN';
import enUS from '@shanhaife/brick-ui/locale/en_US';
import { ThemeProvider } from 'antd-style';
export function onRouteChange(){if(typeof window!=='undefined')window.dispatchEvent(new Event('brick-route-change'))}
function Root({children}:{children:React.ReactNode}){const [cn,setCn]=React.useState(typeof location!=='undefined'&&location.pathname.includes('-cn'));React.useEffect(()=>{const update=()=>setCn(location.pathname.includes('-cn'));window.addEventListener('brick-route-change',update);window.addEventListener('popstate',update);return()=>{window.removeEventListener('brick-route-change',update);window.removeEventListener('popstate',update)}},[]);return <BrickProvider locale={cn?zhCN:enUS}><App><ThemeProvider prefixCls="brick">{children}</ThemeProvider></App></BrickProvider>}
export function rootContainer(container:React.ReactNode){return <Root>{container}</Root>}
