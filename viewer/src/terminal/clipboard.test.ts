import { describe, expect, it } from 'vitest';
import { osc52Text } from './clipboard';

const base64 = (s: string) => btoa(String.fromCharCode(...new TextEncoder().encode(s)));

describe('osc52Text', () => {
  it('decodes text for the clipboard', () => {
    expect(osc52Text(`c;${base64('hello\nworld')}`)).toBe('hello\nworld');
    expect(osc52Text(`c;${base64('naïve → 日本 🎉')}`)).toBe('naïve → 日本 🎉');
  });

  it('accepts no selection (tmux) and several', () => {
    expect(osc52Text(`;${base64('a')}`)).toBe('a');
    expect(osc52Text(`pc;${base64('a')}`)).toBe('a');
  });

  it('ignores other selections', () => {
    expect(osc52Text(`p;${base64('a')}`)).toBeNull();
    expect(osc52Text(`0;${base64('a')}`)).toBeNull();
  });

  it('never answers a query', () => {
    expect(osc52Text('c;?')).toBeNull();
    expect(osc52Text(';?')).toBeNull();
  });

  it('ignores empty and malformed data', () => {
    expect(osc52Text('')).toBeNull();
    expect(osc52Text('c')).toBeNull();
    expect(osc52Text('c;')).toBeNull();
    expect(osc52Text('c;!!!')).toBeNull();
    expect(osc52Text(`c;${btoa('\xff\xfe')}`)).toBeNull();
  });
});
