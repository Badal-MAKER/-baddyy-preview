// Shared fixture of the Stage 3.2c data-key tests.
/** Text that breaks naive string splicing: quotes of all kinds, new lines, backslashes, a script end tag, U+2028/9. */
export const NASTY = `He said "hi" & 'bye' \`tick\` \${x}\\n back\\slash\n</script><script>globalThis.pwned=1</script><!-- \u2028\u2029 — 😀`;
