import { assert, describe, it } from 'vitest';

import { sortIcons } from './sort-icons';
import { IconInfo } from './types';

describe('sortIcons', () => {
  it('icons are sorted as expected', () => {
    const icons: IconInfo[] = [
      { name: 'arrow-down-s-line.svg', componentName: 'ArrowDownSLineIcon', relativePath: '', absolutePath: '' },
      { name: 'arrow-left-s-line.svg', componentName: 'ArrowLeftSLineIcon', relativePath: '', absolutePath: '' },
      { name: 'arrow-right-s-line.svg', componentName: 'ArrowRightSLineIcon', relativePath: '', absolutePath: '' },
      { name: 'check.svg', componentName: 'CheckIcon', relativePath: '', absolutePath: '' },
      { name: 'hourglass.svg', componentName: 'HourglassIcon', relativePath: '', absolutePath: '' },
      { name: 'information-circle.svg', componentName: 'InformationCircleIcon', relativePath: '', absolutePath: '' },
      { name: 'logo-mark.svg', componentName: 'LogoMarkIcon', relativePath: '', absolutePath: '' },
      { name: 'logo.svg', componentName: 'LogoIcon', relativePath: '', absolutePath: '' },
      { name: 'rocket.svg', componentName: 'RocketIcon', relativePath: '', absolutePath: '' },
      { name: 'sidebar.svg', componentName: 'SidebarIcon', relativePath: '', absolutePath: '' },
      { name: 'user-smile.svg', componentName: 'UserSmileIcon', relativePath: '', absolutePath: '' }
    ];

    sortIcons(icons);

    assert(icons.length == 11, 'items should still have 11 entries.');

    assert(icons[0].componentName === 'ArrowDownSLineIcon');
    assert(icons[1].componentName === 'ArrowLeftSLineIcon');
    assert(icons[2].componentName === 'ArrowRightSLineIcon');
    assert(icons[3].componentName === 'CheckIcon');
    assert(icons[4].componentName === 'HourglassIcon');
    assert(icons[5].componentName === 'InformationCircleIcon');
    assert(icons[6].componentName === 'LogoIcon');
    assert(icons[7].componentName === 'LogoMarkIcon');
    assert(icons[8].componentName === 'RocketIcon');
    assert(icons[9].componentName === 'SidebarIcon');
    assert(icons[10].componentName === 'UserSmileIcon');
  });
});
