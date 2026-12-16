export const formats = [
  {
    slug: "mei",
    displayName: "MEI",
    packageName: "@mrfentmen/mei-mcp",
    version: "1.0.0",
    extensions: [".mei"],
    description: "MEI MCP: parse music encoding, validate heads, measures, staves and notes.",
    keywords: ["mei", "music", "notation", "encoding", "xml"],
  },
  {
    slug: "mol2",
    displayName: "MOL2",
    packageName: "@mrfentmen/mol2-mcp",
    version: "1.0.0",
    extensions: [".mol2"],
    description: "MOL2 MCP: parse molecules, validate atoms, coordinates, bonds and counts.",
    keywords: ["mol2", "chemistry", "molecules", "tripos", "atoms"],
  },
  {
    slug: "dcp",
    displayName: "DCP",
    packageName: "@mrfentmen/dcp-mcp",
    version: "1.0.1",
    extensions: [".xml", ".cpl", ".pkl"],
    description: "DCP MCP: parse CPL, PKL and ASSETMAP XML, validate IDs, reels and assets.",
    keywords: ["dcp", "cinema", "smpte", "cpl", "film"],
  },
];
