import { defineConfig } from 'vitest/config';

export default defineConfig({
  // Relative paths make the build work under the GitHub Pages subdirectory.
  base: './',
  test: {
    include: ['src/**/*.spec.ts'],
  },
});
