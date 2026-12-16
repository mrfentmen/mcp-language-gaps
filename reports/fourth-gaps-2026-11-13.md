# What else is missing — fourth scan

Scanned: 2026-11-13
Candidates: 73
Clean gaps: 20
Built in batch 13: 18 (`98d07d61`)
Skipped: YARA and Meson already had servers under the @mrfentmen scope.

## Clean gaps (no dedicated parser, no matching MCP)

| Format | Domain | Ext | Why it matters | npm result |
|---|---|---|---|---|
| **votable** | Astronomy | `.vot` | astronomy tables | name collisions: jsvotable, @tedius-npm/newman, @starfetch-js/core |
| **ldf** | Automotive | `.ldf` | LIN networks | name collisions: @linear/cli, @types/hammerjs, get-symbol-description |
| **meson** | Build | `meson.build` | Meson builds | name collisions: @xpack-dev-tools/meson-build, @mmomtchev/meson-xpack, cmake-meson |
| **xyz** | Chemistry | `.xyz` | atom coordinates | name collisions: @coral-xyz/anchor, @solana/codecs-strings, @lavamoat/aa |
| **afm** | Fonts | `.afm` | font metrics | name collisions: @pdf-lib/standard-fonts, @capsizecss/unpack, font-measure |
| **fea** | Fonts | `.fea` | OpenType features | name collisions: @zilero/gulp-font-switcher, @alialhajhussein/modern-arabic-font, fontkit |
| **sfd** | Fonts | `.sfd` | FontForge sources | name collisions: @syntax-syllogism/sfd, json-to-markdown-table, mem-font |
| **gff3** | Genomics | `.gff3` | gene annotations | name collisions: @jbrowse/plugin-gff3, @gmod/gff, @gmod/gff-nostream |
| **rinex** | GNSS | `.rnx` | satellite observations | name collisions: gnss-js, @neilberkman/sidereon, rinex-ui |
| **nodeset** | Industrial | `.xml` | OPC UA address space | name collisions: node-opcua-json, node-opcua-uanodeset-json, node-opcua |
| **mods** | Library | `.xml` | bibliographic metadata | name collisions: fast-xml-parser, xml-naming, fast-xml-builder |
| **abc-notation** | Music | `.abc` | folk tunes | name collisions: @miadi/ava8-core, abcjs, @tonaljs/abc-notation |
| **alto** | OCR | `.xml` | OCR page layout | name collisions: fast-xml-parser, xml-naming, fast-xml-builder |
| **excellon** | PCB | `.drl` | drill files | name collisions: circuit-json-to-gerber, @syncfusion/ej2-pivotview, @jsreport/jsreport-browser-client |
| **ipc2581** | PCB | `.xml` | PCB product data | 0 matches |
| **onix** | Publishing | `.xml` | book metadata | name collisions: xpath, xmldoc, fast-xml-parser |
| **fdx** | Screenplay | `.fdx` | Final Draft scripts | name collisions: screenplay-js, @sudobility/writing_formats, ajv-draft-04 |
| **snort** | Security | `.rules` | IDS rules | name collisions: snort-filter, eslint-plugin-vue, @react-native/eslint-plugin |
| **yara** | Security | `.yar` | detection rules | name collisions: @litko/yara-x, @litko/yara-x-linux-x64-gnu, @litko/yara-x-linux-arm64-gnu |
| **sbml** | Systems bio | `.sbml` | systems biology models | name collisions: libsbmljs_stable, @pipeworx/mcp-biomodels, libsbmljs_experimental |

## Already covered (dropped)

- **beancount** — parsers: beancount, tree-sitter-beancount, @beancount-trans/dsh, @fengkx/tree-sitter-beancount, @snomiao/beancount-formatter; packages: beancount, beancount-parser; MCP: io.beancount/beancount
- **ifc** — parsers: web-ifc, @ifc-lite/encoding, @ifc-lite/wasm-lifecycle, @ifc-lite/pointcloud, @ifc-lite/ifcx; packages: ifc
- **asyncapi** — parsers: @asyncapi/parser, @asyncapi/converter, @asyncapi/protobuf-schema-parser, @asyncapi/avro-schema-parser, @scalar/asyncapi-validator; packages: asyncapi, asyncapi-parser; MCP: io.github.sadri-dridi/asyncapi-ok
- **arinc424** — parsers: @arinc424/core; packages: arinc424
- **fasta** — parsers: fasta, biojs-io-fasta, bionode-fasta, fasta-parser, fasta-js; packages: fasta, fasta-parser
- **fastq** — parsers: bionode-fastq, tree-sitter-fastq; packages: fastq
- **cmake** — parsers: none; packages: cmake; MCP: io.github.mrfentmen/cmake-mcp
- **iges** — parsers: three-iges-loader, @thi.ng/iges
- **icalendar** — parsers: icalendar, @happyvertical/icalendar, @sdxc/icalendar, @koumoul/icalendar, icalendar-events; packages: icalendar
- **sdf** — parsers: sdf-parser; packages: sdf, sdf-parser
- **smiles** — parsers: rehype-smiles, smiles-drawer; packages: smiles
- **fen** — parsers: @chess-fu/fen-parser; packages: fen
- **pgn** — parsers: @chess-pgn/chess-pgn, @mliebelt/pgn-parser, @jackstenglein/pgn-parser, pgn-parser, pgn-chess; packages: pgn, pgn-parser
- **hcl** — parsers: @evops/hcl-terraform-parser, hcl-to-json, js-hcl-parser; packages: hcl, hcl-parser, parse-hcl
- **nix** — parsers: coc-nix, nix-clap; packages: nix
- **vcard** — parsers: vcard, vcard-parser, @covve/easy-vcard, ngx-vcard, @lepirlouit/vcard-parser; packages: vcard, vcard-parser; MCP: com.bestremotetools/qr-barcode-wifi-vcard-sepa, io.github.mrfentmen/vcard-mcp, io.github.sadri-dridi/vcard-ok
- **beerxml** — parsers: mmum-beerxml-converter, mmum-beerxml-converter-beta, beerxml-ts; packages: beerxml
- **s1000d** — parsers: @shuji-bonji/s1000d-core, @shuji-bonji/s1000d-verify-mcp, @shuji-bonji/s1000d-brex-mcp, @shuji-bonji/s1000d-reader-mcp; MCP: io.github.shuji-bonji/s1000d-brex-mcp, io.github.shuji-bonji/s1000d-reader-mcp, io.github.shuji-bonji/s1000d-verify-mcp, io.github.shuji-bonji/s1000d-writer-mcp
- **ldif** — parsers: ldif, ldif-stream, ldif-essentials, ldif-reader, ldif-hufsm; packages: ldif
- **eml** — parsers: eml-parser, eml-to-pdf-converter, eml-email-to-markdown, eml-parse-js, eml-format; packages: eml, eml-parser
- **gcode** — parsers: gcode, gcode-json-converter, gcode-parser, @chestnutlabs/gcode-bgcode; packages: gcode, gcode-parser
- **camt** — parsers: camt-parser, n8n-nodes-camt-053-parser, @fin.cx/camt; packages: camt, camt-parser
- **iso20022** — parsers: iso20022, @beneficial-strategies/iso20022-validate, @beneficial-strategies/iso20022-react, @beneficial-strategies/iso20022-serialize, @beneficial-strategies/iso20022-react-ui; packages: iso20022; MCP: io.github.CSOAI-ORG/iso20022-bridge-mcp, io.github.kreativeManish/iso20022-navigator, io.github.sebastienrousseau/ap2-iso20022, io.github.sebastienrousseau/iso20022-bank-profile-mcp
- **nacha** — parsers: @midlandsbank/node-nacha; packages: nacha
- **ofx** — parsers: ofx-js, @hublaw/ofx-parser, node-ofx-parser, ofx, ofx-convertjs; packages: ofx, ofx-parser
- **qif** — parsers: qif-ts; packages: qif
- **gedcom** — parsers: gedcom, read-gedcom, parse-gedcom, @treeviz/gedcom-x, @treeviz/gedcom-parser; packages: gedcom, gedcom-parser, parse-gedcom; MCP: io.github.theluckystrike/gedcom-charts
- **gtf** — parsers: gtf-nostream, @gmod/gtf; packages: gtf
- **cityjson** — parsers: cityjson-threejs-loader, @cityjson/cjconv, @giro3d/piero-plugin-cityjson, @nexgen-os/cityjson, @cityjson/cjconv-core
- **geojson** — parsers: geojson-validation; packages: geojson, geojson-parser; MCP: io.github.iowarp/geojson-mcp, io.github.sadri-dridi/geojson-ok
- **gpx** — parsers: @dwayneparton/geojson-to-gpx, gpx-parser-builder, gpx-parse, gpx-parser-ts, gpx-parser-lite; packages: gpx, parse-gpx; MCP: com.101globalcapital/gpx, io.github.sadri-dridi/gpx-ok
- **kml** — parsers: @loaders.gl/kml, geojson-to-kml, parse-kml, gtran-kml, js-kml-parser; packages: kml, kml-parser, parse-kml; MCP: io.github.HiroyukiFuruno/kml
- **osm** — parsers: osm-read, osm-read-bj, osm-read-boolive, osm-read-enhanced; packages: osm
- **wkt** — parsers: @terraformer/wkt, @loaders.gl/wkt, wkt-parser, wkt-parser-helper, wkt-crs; packages: wkt, wkt-parser
- **tei** — parsers: tei-xml-fmt; packages: tei, tei-parser
- **protobuf** — parsers: @apollo/usage-reporting-protobuf, resolve-protobuf-schema, apollo-engine-reporting-protobuf, it-protobuf-stream, pg-proto-parser; packages: protobuf, protobuf-parser; MCP: io.github.sadri-dridi/protobuf-ok
- **smithy** — parsers: @smithy/core, @smithy/types, @smithy/middleware-apply-body-checksum, @smithy/util-stream-node, @smithy/typecheck; packages: smithy
- **thrift** — parsers: @c4a/extract-thrift, node-thrift-parser, thrift-support; packages: thrift, thrift-parser
- **marc21** — parsers: @haybarn/ext-marc21-h2-0-0-wasm-threads, @haybarn/ext-marc21-h2-0-0-wasm-eh, marc-store-ts, @haybarn/ext-marc21-h1-5-6-wasm-eh, @haybarn/ext-marc21-h1-5-6-wasm-mvp
- **prometheus** — parsers: @voltro/plugin-prometheus, parse-prometheus-text-format; packages: prometheus
- **chordpro** — parsers: chordpro-core, @hosanna/chordpro, js-chordpro, @chordsketch/chordpro-lite, songbook-chordpro; packages: chordpro, chordpro-parser
- **humdrum** — parsers: @leonio/kern-ux-mcp, @public-ui/theme-kern, kern-orm
- **lilypond** — parsers: @sightread/lilypond-wasm, @sightread/lilypond-eventdocument; MCP: io.github.mrfentmen/lilypond-mcp
- **gerber** — parsers: gerber-parser, @sctg/gerber-parser, circuit-json-to-gerber; packages: gerber-parser
- **scl** — parsers: @sudokupad/penpa-to-scl; packages: scl, scl-parser
- **jats** — parsers: jats-fetch, jats-to-myst, jats-convert, texture-plugin-jats, @ncbijs/jats; packages: jats; MCP: io.github.sadri-dridi/jats-ok
- **fountain** — parsers: eleventy-plugin-fountain, fountain-js; packages: fountain, fountain-parser
- **zeek** — parsers: @haybarn/ext-zeek-h2-0-0, @haybarn/ext-zeek-h2-0-0-wasm-eh, @haybarn/ext-zeek-h2-0-0-wasm-threads; packages: zeek
- **pdb** — parsers: pdb-parser-js, pdb-mcp, pdb-guid, parse-pdb; packages: pdb, parse-pdb
- **srt** — parsers: parse-srt, convert-srt-to-ass, @almanime/srt-to-ass, srt-stream, srt-parser-2; packages: srt, srt-parser, parse-srt
- **ttml** — parsers: ttml, @music-lyric-kit/plugin-format-ttml, @syncfm/ttml, @ioris/parser-ttml; packages: ttml
- **webvtt** — parsers: webvtt, webvtt-parser, node-webvtt, @types/webvtt-parser, srt-webvtt; packages: webvtt, webvtt-parser; MCP: io.github.mrfentmen/webvtt-mcp
- **metar** — parsers: metar, metar-taf-parser, aewx-metar-parser, metar-plot, metar-js; packages: metar, metar-parser; MCP: io.github.daedalus/mcp-metar, io.github.mrfentmen/metar-mcp

## Limits

- npm search plus exact probes only; private packages may exist.
- MCP registry search matches server names.
- A clean row still needs a manual check that the format has a stable text layout.
