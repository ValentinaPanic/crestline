import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts', 'src/styles/tokens.css'],
  format: ['esm', 'cjs'],
  dts: true,
  sourcemap: true,
  clean: true,
  treeshake: true,
  // React/ReactDOM are peer deps — never bundle them.
  external: ['react', 'react-dom', 'react/jsx-runtime'],
  // Route .css through esbuild's CSS-Modules loader so class names get hashed
  // AND the JS import receives the original→hashed map. tsup's built-in CSS
  // plugin otherwise forces the plain `css` loader: the `styles` import
  // resolves to `{}`, every `styles.foo` is undefined, and the published
  // components render with no class names at all (completely unstyled).
  // tokens.css has only :root / [data-theme] selectors, so this is a no-op there.
  loader: { '.css': 'local-css' },
})
