// Ambient type for CSS Module imports (e.g. import styles from './Foo.module.css').
declare module '*.module.css' {
  const classes: { readonly [key: string]: string }
  export default classes
}
