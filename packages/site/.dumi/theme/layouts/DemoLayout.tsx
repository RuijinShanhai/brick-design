import React from 'react';
import {useOutlet,useLocale} from 'dumi';
import {App,BrickProvider} from '@shanhaife/brick-ui';
import zhCN from '@shanhaife/brick-ui/locale/zh_CN';
import enUS from '@shanhaife/brick-ui/locale/en_US';
import {ThemeProvider} from 'antd-style';
export default function DemoLayout(){const outlet=useOutlet();const cn=useLocale().id==='zh-CN';return <BrickProvider locale={cn?zhCN:enUS}><App><ThemeProvider prefixCls="brick">{outlet}</ThemeProvider></App></BrickProvider>}
