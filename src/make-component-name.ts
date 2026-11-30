import { pascalCase } from './pascal-case';

export function makeComponentName(...args: string[]) {
  const parts = [...args];

  return parts.map(pascalCase).join('');
}
