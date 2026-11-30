import type { Config } from '@svgr/core';

export type PluginOptions = {
  iconsDirectory?: string;
  svgrOptions?: Config;
  iconSuffix?: string;
  iconPrefix?: string;
};

export type IconInfo = {
  name: string;
  componentName: string;
  relativePath: string;
  absolutePath: string;
};

export type DirectoryInfo = {
  path: string;
  icons: IconInfo[];
};
