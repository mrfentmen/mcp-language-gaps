# Missing format MCP servers — build status

Updated: 2026-11-13
Status: **161 of 161 built, tested, published and pushed. All 14 tools on every server are free.**

All packages are published under `@mrfentmen` and live in
`mcp-language-gaps/vendor/awesome-servers/mcp/servers/<slug>-mcp`.

## Batches

| Batch | Count | Servers | Commit |
| --- | --- | --- | --- |
| 1 | 10 | HL7 v2, VCF, SAM/BAM, Newick, NEXUS, EDL CMX3600, syslog, CAN DBC, SWIFT MT, device tree | `0068e45` |
| 2 | 10 | LandXML, gbXML, STEP AP242, CIF, mmCIF, MaterialX, OSL, UFO, Autotools, Ninja | `90ceacc` |
| 3 | 10 | Yocto, Premake, Buck2, Waf, ARINC 429, MIL-STD-1553, NCPDP, ASN.1, nftables, Radiance | `05c3773` |
| 4 | 10 | LS-DYNA, Nastran, CellML, NeuroML, NAMD, Quantum ESPRESSO, ORCA, NWChem, Sibelius, AAF | `af19dc9` |
| 5 | 10 | IMS, Adabas Natural, SSIS, Oracle Reports, JD Edwards, Duck Creek, Temenos T24, Murex, Calypso, OpenEdge ABL | `9d52511` |
| 6 | 8 | VSAM, Ab Initio, NonStop TAL, UniBasic, Z-Wave, EAGLE, Sage, UKG Kronos | `f6663a7` |
| 7 | 10 | SNOMED CT, LOINC, OMOP CDM, HL7 CDA, NDC, MedDRA, ICD-11, CPT, X12 837, FHIR Shorthand | `80bbc41` |
| 8 | 10 | AAMA DXF, Seamly2D, tech pack, size chart, pattern grading, fabric spec, care label, INCI, shoe size, gemstone | `5d89562` |
| 9 | 10 | AUTOSAR ARXML, ODX, MusicXML, TCX, SCORM, QTI, EDIFACT, ACORD, AIXM, MTConnect | `4c6c31d` |
| 10 | 20 | A2L, AutomationML, FIBEX, GSDML, IEC 61970 CIM, FpML, Sigma rules, OVAL, LEDES, MT535, GS1 GDSN, RosettaNet, OpenADR, IEEE 2030.5, Tradacoms, PPML, METS, EAD, SPEF, KGML | `8dff7e0` |
| 11 | 15 | PLCopen, SDC, UPF, WGL, MT564, FIXML, CDM, PHYLIP, mzIdentML, mzXML, pepXML, BioPAX, ATML, CML, AIDX | `0218dda1`, fix `5bf8453b` |
| 12 | 3 | MEI, MOL2, DCP | `74ae70f5` |
| 13 | 18 | GFF3, SBML, VOTable, XYZ, AFM, FEA, SFD, RINEX, IPC-2581, NodeSet, ONIX, FDX, Snort, ALTO, MODS, ABC, Excellon, LDF | `98d07d61` |
| 14 | 17 | OpenOCD, S-record, crypttab, sudoers, TraceQL, IPsec, TACACS+, APKBUILD, AppArmor, auditd, Nessus, OpenIOC, OpenSCAP, OpenVAS, OSSEC, SELinux, sshd_config | `a9dcbb3d` |

Follow-ups: `5133e41` (Ab Initio edge parsing, 1.0.2),
`9522b77` (premium gate removed, every tool free, all packages republished),
`0e65a16` (INCI inline `#` handling, 1.0.1),
`5bf8453b` (PHYLIP sample fixed at 1.0.1, pkl language server restored),
`74ae70f5` (text partials MEI, MOL2, DCP; DCP 1.0.1 text fix),
`98d07d61` (batch 13; YARA and Meson skipped because both already existed),
`a9dcbb3d` (batch 14, from the fifth scan; all 17 clean).

## Verification (actual output)

- Per batch typecheck: `typecheck_fail=0` for every server.
- Per batch tests: `tests passed=10 failed=0` (batch 6: 8/8).
- After the gate removal: `typecheck_fail=0`, `tests passed=58 failed=0` with
  `MCP_LICENSE_KEY` unset.
- Negative documents: one invalid file per server, all rejected.
  Batch 7: 10/10, batch 8: 10/10, batch 9: 10/10, batch 10: 20/20,
  batch 11: 15/15 shipped, batch 12: 3/3, batch 13: 18/18, batch 14: 17/17.
- Final registry audit across all batches:
  `packages configured: 161`, `healthy=161`, `failing: none` — every `latest`
  resolves to the expected version and every tarball returns HTTP 200.
- Gate text in our READMEs: `0/161`.
- Published `cif-mcp@1.0.1` tarball: no gateway file, 14 `server.tool(` calls.

## Package shape

Every server exposes 14 free tools and makes no network calls:

`detect_files`, `read_file`, `write_file`, `parse`, `validate`, `summarize`,
`list_records`, `get_record`, `search`, `stats`, `to_json`, `diff`,
`format_reference`, `sample`.

`to_json` and `diff` are implemented locally, like the rest. The licence
gateway, `MCP_LICENSE_KEY` and `src/gateway.ts` are gone from this codebase.

## Scope notes

- Medicine (batch 7) targets standards that had no npm parser: SNOMED CT,
  LOINC, OMOP CDM, HL7 CDA, NDC, MedDRA, ICD-11, CPT, X12 837 and FHIR
  Shorthand. Generic FHIR and DICOM already exist elsewhere and were skipped.
- Clothing (batch 8) covers text formats only: DXF, XML and CSV. Binary
  `.zprj`, `.sib` and `.aaf` containers are out of scope, and `.aaf` is handled
  as AAF-XML.
- Other genres (batch 9) covers AUTOSAR ARXML, ODX, MusicXML, TCX, SCORM,
  QTI, EDIFACT, ACORD, AIXM and MTConnect.
- Batch 10 comes from the 2026-11-13 gap scan: 81 candidates checked live
  against npm and the MCP registry, then the 20 strongest uncovered text
  formats were built. See `reports/remaining-gaps-top20-2026-11-13.md`.
- Batch 11 covers the text formats from the third scan. Pkl was dropped
  because `@mrfentmen/pkl-mcp` already existed as a language server; the
  other 10 candidates are binary or lack a standard text layout.
- Batch 12 adds the three text partials: MEI, MOL2 and DCP. OME-TIFF and
  BCF stay unbuilt because the template reads UTF-8 text only.
- Batch 13 comes from the fourth scan: 18 fresh text formats. YARA and
  Meson were dropped because `@mrfentmen/yara-mcp` and
  `@mrfentmen/meson-mcp` already existed.
- Batch 14 comes from the fifth scan, which also checks our own scope and
  exact parser probes. All 17 clean candidates shipped.

## Caveats

- `openedge-abl-mcp` already existed in the repo as an unpublished
  language-server variant. Batch 5 replaced it with the format server and
  removed its `src/config.ts`.
- `sibelius-mcp` reads ManuScript plugins (`.plg`), `aaf-mcp` reads AAF-XML.
  The binary `.sib` and `.aaf` containers are not parsed.
- Some republished versions were slow to appear on npm and needed polling:
  yocto 1.0.2, jd-edwards 1.0.2, ab-initio 1.0.3, inci 1.0.1.
- `musicxml`, `scorm`, `qti`, `acord`, `aixm`, `mtconnect`, `gs1-gdsn`,
  `rosettanet`, `openadr`, `ieee2030-5`, `ppml`, `mets` and `ead` all use the
  `.xml` extension, so detection relies on root-element checks.
- npm download counts: every server is at zero except `openedge-abl-mcp`
  (394 last month). See `reports/npm-downloads-2026-11-13.md`.

## Reproduce

```bash
cd mcp-language-gaps
BATCH=1 node scripts/build_format_batch.mjs   # 1..14
cd vendor/awesome-servers/mcp/servers/<slug>-mcp
./node_modules/.bin/tsc -p tsconfig.json
node --test --test-reporter=dot tests/tools.test.mjs
npm publish --access public
```
