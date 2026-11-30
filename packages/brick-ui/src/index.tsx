import type { ComponentRef, Ref } from 'react';
import {
  Button as AntButton, Input as AntInput, Select as AntSelect,
  Modal as AntModal, ConfigProvider as AntConfigProvider,
} from 'antd';
import type { ButtonProps, InputProps, InputRef, SelectProps, RefSelectProps, ModalProps, ConfigProviderProps } from 'antd';
import type { BaseOptionType, DefaultOptionType } from 'antd/es/select/index.js';

export type { ButtonProps, InputProps, InputRef, SelectProps, RefSelectProps, ModalProps };
export type ButtonRef = ComponentRef<typeof AntButton>;

export const Button = AntButton;
export const Input = AntInput;

// React 19 ref-as-prop preserves generic value/option types without unsafe casts.
export function Select<ValueType = unknown, OptionType extends BaseOptionType | DefaultOptionType = DefaultOptionType>(
  props: SelectProps<ValueType, OptionType> & { ref?: Ref<RefSelectProps> },
) {
  return <AntSelect<ValueType, OptionType> {...props} />;
}
// Modal has no upstream component ref. Preserve its native render contract.
function ModalComponent(props: ModalProps) {
  return <AntModal {...props} />;
}
// New object: never mutate the shared upstream Modal singleton.
export const Modal = Object.assign(ModalComponent, {
  useModal: AntModal.useModal, destroyAll: AntModal.destroyAll,
  confirm: (...args: Parameters<typeof AntModal.confirm>) => { initializeBrickStatics(); return AntModal.confirm(...args); },
  info: (...args: Parameters<typeof AntModal.info>) => { initializeBrickStatics(); return AntModal.info(...args); },
  success: (...args: Parameters<typeof AntModal.success>) => { initializeBrickStatics(); return AntModal.success(...args); },
  error: (...args: Parameters<typeof AntModal.error>) => { initializeBrickStatics(); return AntModal.error(...args); },
  warning: (...args: Parameters<typeof AntModal.warning>) => { initializeBrickStatics(); return AntModal.warning(...args); },
});

export type BrickProviderProps = Omit<ConfigProviderProps, 'prefixCls' | 'iconPrefixCls'>;
export function BrickProvider(props: BrickProviderProps) {
  // Fixed after spread: even untyped callers cannot change the Brick namespace.
  return <AntConfigProvider {...props} prefixCls="brick" iconPrefixCls="brickicon" />;
}
export const ConfigProvider = BrickProvider;
let initialized = false;
export function initializeBrickStatics() {
  if (initialized) return;
  AntConfigProvider.config({prefixCls:'brick',iconPrefixCls:'brickicon',holderRender:children => <BrickProvider>{children}</BrickProvider>});
  initialized = true;
}
export { App, Table, Form, Flex, Space, Typography, Divider, Dropdown, Menu, Layout, Tooltip, Drawer, DatePicker, Switch, Radio, ColorPicker, theme, message, notification } from 'antd';
export type { ConfigProviderProps, GetProp, GetProps, GetRef, ThemeConfig, TableProps, FormProps, TableColumnsType, MenuProps, RadioChangeEvent } from 'antd';
