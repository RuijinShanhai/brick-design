import React from 'react';
import {it,expect} from 'vitest';
import {render,cleanup} from '@testing-library/react';
import {BrickProvider} from '@shanhaife/brick-ui';
import {ThemeProvider} from 'antd-style';
const examples=import.meta.glob(['../packages/site/components/button/demo/*.tsx','!../packages/site/components/button/demo/_semantic.tsx'],{eager:true}) as Record<string,{default:React.ComponentType}>;
const publicNames=['basic','color-variant','icon','icon-placement','size','disabled','loading','multiple','ghost','danger','block','linear-gradient','wave','chinese-space','custom-disabled-bg','style-class'];
for(const name of publicNames)it(`official Button public demo ${name} renders through Brick`,()=>{
 const Demo=examples[`../packages/site/components/button/demo/${name}.tsx`].default;
 render(<BrickProvider theme={{token:{motion:false}}}><ThemeProvider prefixCls="brick"><Demo/></ThemeProvider></BrickProvider>);
 expect(document.querySelectorAll('.brick-btn').length).toBeGreaterThan(0);
 expect(document.querySelector('.ant-btn')).toBeNull();cleanup();
});
