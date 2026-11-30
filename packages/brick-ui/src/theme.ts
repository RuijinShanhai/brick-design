export { theme } from 'antd';
export type { ThemeConfig } from 'antd';
// Fixed Ant Design 6.7.2 token derivation, used by documentation tables.
import { prepareComponentToken } from 'antd/es/button/style/token.js';
export function getButtonComponentTokens(token: unknown): Record<string, unknown> {
  if (typeof prepareComponentToken !== 'function') throw Error('fixed Button token derivation unavailable');
  return { ...prepareComponentToken(token as Parameters<typeof prepareComponentToken>[0]) };
}
