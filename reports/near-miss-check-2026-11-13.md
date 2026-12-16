# Near-miss format check

Checked: 2026-11-13
Scope: the seven formats left out of the top-20 gap list because some adjacent
tooling exists.

## Verdicts

| Format | Verdict | What exists | What is missing |
|---|---|---|---|
| MEI | partial | `@musikisum/educandu-plugin-mei-studio` imports MEI; `verovio` renders it | No standalone MEI parser package |
| MOL2 | partial | `3dmol` reads MOL2 inside a viewer | No standalone MOL2 parser |
| OME-TIFF | partial | `@vitessce/ome-tiff` reads OME-TIFF; `geotiff` and `utif2` decode plain TIFF | No general OME-TIFF parser |
| CML | gap | All `*cml*` npm matches are `@svta/cml-*` streaming media libraries; the `cml` package is Component Markup Language | No Chemical Markup Language parser |
| MRC | gap | `mrc` npm parses workout files; `mrcjs` is unrelated | No cryo-EM MRC volume parser |
| EBU STL | gap | `stl-parser` handles 3D STL meshes | No EBU subtitle STL parser |
| AIDX | gap | `aidx` npm is a CLI bridge for LLMs | No IATA AIDX parser |

**Result: 4 clean gaps and 3 partial gaps.** None has a dedicated MCP server.

## Method

For each format: two npm search queries (up to 40 results each), name matching
on the format token, parser/reader/converter filtering, then exact `HEAD`
probes of likely package names and a lookup of each probe's description.
Followed by an MCP registry search.

Raw evidence: `reports/near-miss-check-2026-11-13.json`.

## Limits

- A parser embedded inside a viewer or plugin is credited as partial, not as a
  standalone package.
- Binary formats (MRC, OME-TIFF, EBU STL) are not in the text-first build queue.
