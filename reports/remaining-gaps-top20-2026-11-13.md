# Remaining format gaps — top 20 candidates

Scanned: 2026-11-13
Scope: formats **not** covered by the 88 `@mrfentmen` format servers.
Checks: npm registry search, exact package probes, MCP registry search.

## Short answer

**20 standards have no dedicated npm parser and no matching MCP server.**
The strongest are AUTOSAR/ASAM automotive formats, industrial plant exchange,
power grid models, derivatives contracts, and security rule formats.

**Status:** all 20 were built, tested and published in batch 10 (`8dff7e0`).

## Method

81 candidates were checked in two passes (59 + 22). For each candidate:

1. `registry.npmjs.org/-/v1/search?text=<term>` — up to 40 results, name match on
   the format token, then filter for parser/reader/converter wording.
2. `registry.npmjs.org/<name>` HEAD probes for `<token>`, `<token>-parser`,
   `parse-<token>`, `<token>js`, `node-<token>`.
3. `registry.modelcontextprotocol.io/v0/servers?search=<term>` — name match on
   the format token.

First pass hit npm rate limits (43 × HTTP 429). It was rerun throttled with
backoff, so the numbers below are real responses, not throttled zeros.

Raw evidence: `reports/gap-scan-2026-11-13.json`,
`reports/gap-scan-extra-2026-11-13.json`.

## The top 20

Ranked by industry reach × absence of tooling. "No parser" means nothing
dedicated was found in npm search on this date.

| # | Format | Domain | Ext | Why it matters | npm evidence | MCP |
|---:|---|---|---|---|---|---|
| 1 | **A2L / ASAP2** | Automotive | `.a2l` | Calibration description for every ECU; required to read measurement maps | No parser; 1 name match, 0 parser packages | none |
| 2 | **AutomationML** | Industrial | `.aml` | Plant engineering exchange between CAD, PLC and simulation tools | No parser; probe only hit generic `aml` | none |
| 3 | **FIBEX** | Automotive | `.fibex` | ASAM network description for in-car buses | No parser; 0 matches | none |
| 4 | **GSDML** | Industrial | `.xml` | PROFINET device description; every PROFINET engineering tool reads it | No parser; 0 matches | none |
| 5 | **IEC 61970 CIM** | Power | `.xml` | Common Information Model for grid exchange | Only symbol/render helpers (`cim-symbol-to-svg`, `@justai/cim`); no parser | none |
| 6 | **FpML** | Finance | `.xml` | OTC derivatives confirmations and trade reporting | No parser; 0 matches | none |
| 7 | **Sigma rules** | Security | `.yml` | Vendor-neutral detection rules; huge shared rule corpus | `sigma` on npm is a graph library; 0 rule parsers | none |
| 8 | **OVAL** | Security | `.xml` | Machine-readable vulnerability and compliance checks | `oval` on npm is a voting project; 0 OVAL parsers | false positives only |
| 9 | **LEDES** | Legal | `.txt` | Standard e-billing invoice format for law firms | `@ledes/*` packages exist but none describe parsing; no parser found | none |
| 10 | **MT535** | Finance | `.535` | Securities holdings statement (SWIFT) | No parser; 0 matches (MT940 is covered by others, MT535 is not) | none |
| 11 | **GS1 GDSN** | Supply chain | `.xml` | Product data sync between retailers and suppliers | 1 name match, 0 parsers | none |
| 12 | **RosettaNet** | Supply chain | `.xml` | High-tech B2B messages (PIPs) | 2 name matches, 0 parsers | none |
| 13 | **OpenADR** | Energy | `.xml` | Demand-response signals for utilities and buildings | 2 name matches, 0 parsers | none |
| 14 | **IEEE 2030.5** | Energy | `.xml` | Smart Energy Profile 2 for solar, storage and EV chargers | No parser; 0 matches | none |
| 15 | **Tradacoms** | Supply chain | `.txt` | UK retail EDI, still used by grocery and fashion | No parser; 0 matches | none |
| 16 | **PPML** | Print | `.ppml` | Personalized print markup for variable-data jobs | 1 name match, 0 parsers | none |
| 17 | **METS** | Library | `.xml` | Digital library object packaging (digitized books, archives) | 4 name matches, 0 parsers | none |
| 18 | **EAD** | Library | `.xml` | Archival finding aids used by archives worldwide | 9 name matches, only an n8n node, no parser | none |
| 19 | **SPEF** | EDA | `.spef` | Standard Parasitic Exchange Format for chip timing sign-off | No parser; 0 matches | none |
| 20 | **KGML** | Systems bio | `.xml` | KEGG pathway graphs (nodes, relations, reactions) | No parser; 0 matches | none |

## Proposed next build queue

Text/XML formats, all fit the existing 14-tool template:

`a2l`, `automationml`, `fibex`, `gsdml`, `iec61970-cim`, `fpml`, `sigma-rules`,
`oval`, `ledes`, `mt535`, `gs1-gdsn`, `rosettanet`, `openadr`, `ieee2030-5`,
`tradacoms`, `ppml`, `mets`, `ead`, `spef`, `kgml`

Suggested package names follow the existing pattern:
`@mrfentmen/<slug>-mcp`.

## Near misses (partial coverage, not ranked)

These have something adjacent, so they are not in the top 20:

- **MEI** — `verovio` renders MEI, but no standalone parser was found.
- **MOL2** — `3dmol` reads it inside a viewer; no standalone parser package.
- **CML** — npm `cml` is unrelated; no Chemical Markup Language parser.
- **MRC** — `mrc` / `mrcjs` probes resolve to unrelated packages.
- **OME-TIFF** — `@vitessce/ome-tiff` and `utif2` handle parts; no full parser.
- **EBU STL** — subtitle converters exist; no EBU STL parser package.
- **AIDX** — npm `aidx` exists but is not a documented AIDX parser.

## Already covered (dropped after checks)

`SBML` (`libsbmljs`), `SEG-Y` (`segy-js`), `BUFR` (`eccodes`), `IEC 61850 SCL`
(`scl-parser`), `ASTM E1394` (`@cosyte/astm`), `X12 835` (`@cosyte/x12`),
`BAI2`, `ADIF`, `Cabrillo`, `SigMF`, `RIS`, `LilyPond`, `IPFIX`, `NEMSIS`,
`JATS`, `ONIX`, `MARC`, `EVTX`, `CityGML`, `ISO 20022`, `MT940`, `CANopen EDS`,
`IGES`, `AMF`, `InChI`, `GRIB2`, `TTML`, `UBL`, `EPCIS`, `STIX`, `YARA`,
`LAS`, `JDF`, `TEI`.

## Limits

- "No parser" means none was found by npm search and exact probes on
  2026-11-13. A private or poorly indexed package may exist.
- MCP registry search matches server names; a generically named server that
  handles the format would be missed.
- Binary formats (SEG-Y, MRC, OME-TIFF, EBU STL) are excluded from the ranked
  queue even where gaps exist, because the template is text-first.
- Rankings are judgement calls on industry reach, not download counts.
