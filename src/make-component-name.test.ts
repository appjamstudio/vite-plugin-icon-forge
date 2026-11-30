import { describe, expect, it } from 'vitest';

import { makeComponentName } from './make-component-name';

describe('makeComponentName', () => {
  it('assembles prefix, name, and suffix as expected', () => {
    expect(makeComponentName('My', 'user-circle', 'Icon')).toBe('MyUserCircleIcon');
  });
});
