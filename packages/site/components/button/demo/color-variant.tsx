import React from 'react';
import { Button, ConfigProvider, Flex } from '@shanhaife/brick-ui';
import { useResponsive } from 'antd-style';
const colors = ['default','primary','danger','pink','purple','cyan'] as const;
const variants = ['solid','outlined','dashed','filled','text','link'] as const;
export default function Demo(){const {xxl}=useResponsive();return <ConfigProvider componentSize={xxl?'medium':'small'}><Flex vertical gap="small">{colors.map(color=><Flex key={color} gap="small" wrap>{variants.map(variant=><Button key={variant} color={color} variant={variant}>{variant[0].toUpperCase()+variant.slice(1)}</Button>)}</Flex>)}</Flex></ConfigProvider>}
