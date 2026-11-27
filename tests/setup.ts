import { vi, afterEach } from 'vitest';
import { cleanup } from '@testing-library/react';
afterEach(cleanup);
Object.defineProperty(window, 'matchMedia', { value: () => ({ matches:false, addListener:vi.fn(), removeListener:vi.fn(), addEventListener:vi.fn(), removeEventListener:vi.fn() }) });
globalThis.ResizeObserver = class { observe() {} unobserve() {} disconnect() {} };
const original = window.getComputedStyle;
window.getComputedStyle = el => original(el);
HTMLElement.prototype.scrollTo = () => {};
