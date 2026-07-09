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
})
