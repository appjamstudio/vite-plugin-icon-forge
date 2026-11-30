import { configDefaults, coverageConfigDefaults, defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    exclude: [...configDefaults.exclude, '**/dist/**'],
    coverage: {
      exclude: [...coverageConfigDefaults.exclude, '**/dist/**']
    }
  }
});
