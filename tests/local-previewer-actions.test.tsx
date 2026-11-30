import React from 'react';
import {afterEach, describe, expect, it, vi} from 'vitest';
import {cleanup, fireEvent, render, screen} from '@testing-library/react';
import PreviewerActions from '../packages/site/.dumi/theme/slots/PreviewerActions';

const state = vi.hoisted(() => ({editable: true}));
vi.mock('dumi', () => ({useDemo: () => ({renderOpts: state.editable ? {compile: () => {}} : {}})}));
afterEach(() => {cleanup(); state.editable = true;});

function props(overrides: Record<string, unknown> = {}) {
  return {
    asset: {id: 'local-demo', dependencies: {
      'index.tsx': {type: 'FILE', value: 'initial source'},
      'helper.ts': {type: 'FILE', value: 'readonly helper'},
      react: {type: 'NPM', value: '19.3.1'},
    }},
    demoUrl: '/~demos/local-demo/',
    ...overrides,
  } as unknown as React.ComponentProps<typeof PreviewerActions>;
}

describe('local previewer actions callback contract', () => {
  it('toggles source and forwards entry edits to both original callback shapes', () => {
    const onSourceChange = vi.fn(), onSourceTranspile = vi.fn();
    render(<PreviewerActions {...props({onSourceChange, onSourceTranspile})}/>);
    expect(screen.queryByRole('textbox')).toBeNull();
    fireEvent.click(screen.getByRole('button', {name: 'Source / 源码'}));
    const editor = screen.getByRole('textbox', {name: 'Edit index.tsx'});
    fireEvent.change(editor, {target: {value: 'edited source'}});
    expect(onSourceChange).toHaveBeenCalledExactlyOnceWith({'index.tsx': 'edited source'});
    expect(onSourceTranspile).toHaveBeenCalledExactlyOnceWith({source: {'index.tsx': 'edited source'}});
    expect(screen.getByText('readonly helper').tagName).toBe('CODE');
    expect(screen.queryByText('19.3.1')).toBeNull();
    expect(screen.getByRole('link').getAttribute('href')).toBe('/~demos/local-demo/');
    fireEvent.click(screen.getByRole('button', {name: 'Source / 源码'}));
    expect(screen.queryByRole('textbox')).toBeNull();
  });

  it('keeps non-compilable demos read-only and declares online export disabled', () => {
    state.editable = false;
    render(<PreviewerActions {...props({defaultShowCode: true})}/>);
    expect(screen.queryByRole('textbox')).toBeNull();
    expect(screen.getByText('initial source').tagName).toBe('CODE');
    expect(screen.getByText('Online export disabled for this preview.')).toBeTruthy();
    expect(screen.getAllByRole('link')).toHaveLength(1);
  });

  it('allows editing without optional callbacks', () => {
    render(<PreviewerActions {...props({defaultShowCode: true})}/>);
    const editor = screen.getByRole('textbox') as HTMLTextAreaElement;
    fireEvent.change(editor, {target: {value: 'no callbacks'}});
    expect(editor.value).toBe('no callbacks');
  });
});
