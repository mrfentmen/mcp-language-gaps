export function makeConfig(options) {
  const ext = options.extensions[0]
  const sample = options.sample
  const config = {
    slug: options.slug,
    displayName: options.displayName,
    packageName: `@mrfentmen/${options.slug}-mcp`,
    version: "1.0.0",
    extensions: options.extensions,
    markers: options.markers ?? [],
    comment: options.comment,
    stringQuotes: options.stringQuotes ?? ['"'],
    symbols: options.symbols,
    imports: options.imports ?? [],
    scaffold: [
      { path: `src/demo${ext}`, content: sample },
      { path: `tests/run${ext}`, content: sample },
    ],
    snippets: {
      function: { description: "function", body: options.snippet },
    },
    reference: options.reference.join("\n"),
    testSample: { content: sample, symbol: options.symbol, syntax: sample },
  }
  if (options.blockComment) config.blockComment = options.blockComment
  return config
}

export function makeQuick(options) {
  return makeConfig({
    ...options,
    snippet: options.snippet ?? options.sample,
    reference: [
      `${options.displayName} syntax reference`,
      `- Example: ${options.sample.trim().split("\n")[0]}`,
      ...(options.refs ?? []),
    ],
  })
}
