/** Bundlers replace `process.env.NODE_ENV` at build time; this package ships no Node types. */
declare const process: { env: { NODE_ENV?: string } };

/** A component imports its own stylesheet for its side effect; the bundler handles the file. */
declare module '*.css';
