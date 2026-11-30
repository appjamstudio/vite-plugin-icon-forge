import { IconInfo } from './types';

/**
 * Sorts icons alphabetically by component name before they are written to the
 * barrel file.
 *
 * @param icons The array of icons to sort.
 */
export function sortIcons(icons: IconInfo[]) {
  icons.sort((a, b) => a.componentName.localeCompare(b.componentName));
}
