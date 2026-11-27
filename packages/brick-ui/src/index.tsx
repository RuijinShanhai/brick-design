import { forwardRef } from 'react';
import type { ComponentRef, Ref } from 'react';
import {
  Button as AntButton, Input as AntInput, Select as AntSelect,
  Modal as AntModal, ConfigProvider,
} from 'antd';
import type { ButtonProps, InputProps, InputRef, SelectProps, RefSelectProps, ModalProps, ConfigProviderProps } from 'antd';
import type { BaseOptionType, DefaultOptionType } from 'antd/es/select/index.js';

export type { ButtonProps, InputProps, InputRef, SelectProps, RefSelectProps, ModalProps };
export type ButtonRef = ComponentRef<typeof AntButton>;

export const Button = forwardRef<ButtonRef, ButtonProps>((props, ref) => <AntButton {...props} ref={ref} />);
Button.displayName = 'BrickButton';
export const Input = forwardRef<InputRef, InputProps>((props, ref) => <AntInput {...props} ref={ref} />);
Input.displayName = 'BrickInput';

// React 19 ref-as-prop preserves generic value/option types without unsafe casts.
export function Select<ValueType = unknown, OptionType extends BaseOptionType | DefaultOptionType = DefaultOptionType>(
  props: SelectProps<ValueType, OptionType> & { ref?: Ref<RefSelectProps> },
) {
  return <AntSelect<ValueType, OptionType> {...props} />;
}
// Modal has no upstream component ref. Preserve its native render contract.
export function Modal(props: ModalProps) {
  return <AntModal {...props} />;
}

export type BrickProviderProps = Omit<ConfigProviderProps, 'prefixCls' | 'iconPrefixCls'>;
export function BrickProvider(props: BrickProviderProps) {
  // Fixed after spread: even untyped callers cannot change the Brick namespace.
  return <ConfigProvider {...props} prefixCls="brick" iconPrefixCls="brickicon" />;
}
