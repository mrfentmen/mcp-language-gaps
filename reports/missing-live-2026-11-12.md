# MCP servers that do not exist yet

**Live check date:** 2026-11-12  
**Candidates checked:** 155  
**No dedicated MCP found:** 58  
**Own packages only (already built):** 0  
**Covered by a third-party MCP:** 97  
**GitHub lookups that failed:** 0

The short answer: **58 of the 155 candidates have no dedicated MCP server**
in the live catalogs checked on 2026-11-12. Each row returned zero dedicated matches in the
Official MCP Registry, npm, and GitHub repository search.

## Method

For every candidate, three live checks were run:

1. `registry.modelcontextprotocol.io/v0/servers?search=<query>&limit=100`
2. `registry.npmjs.org/-/v1/search?text=<query> mcp&size=50`
3. `gh search repos "<query> mcp" --limit 25`

A candidate is marked **missing** only when all three return no dedicated server.
Results owned by `mrfentmen` are counted separately: those servers already exist,
so they are not build work.

## Breakdown by category

| Category | Checked | Still missing |
|---|---:|---:|
| aec | 11 | 4 |
| build | 10 | 5 |
| business | 21 | 2 |
| embedded | 20 | 7 |
| finance | 11 | 1 |
| health | 2 | 2 |
| legacy | 25 | 14 |
| media | 22 | 6 |
| network | 9 | 3 |
| science | 24 | 14 |
| **total** | **155** | **58** |

## The missing servers

### Legacy (14)

| # | Name | Category | Suggested package | Live hits (reg / npm / gh) |
|---:|---|---|---|---|
| 1 | VSAM | legacy | `@mrfentmen/vsam-mcp` | 0 / 0 / 0 |
| 2 | IMS DB | legacy | `@mrfentmen/ims-db-mcp` | 0 / 0 / 0 |
| 3 | Adabas Natural | legacy | `@mrfentmen/adabas-natural-mcp` | 0 / 0 / 0 |
| 4 | Ab Initio | legacy | `@mrfentmen/ab-initio-mcp` | 0 / 0 / 0 |
| 5 | SSIS (dtsx) | legacy | `@mrfentmen/ssis-dtsx-mcp` | 0 / 0 / 0 |
| 6 | Oracle Reports | legacy | `@mrfentmen/oracle-reports-mcp` | 0 / 0 / 0 |
| 7 | JD Edwards | legacy | `@mrfentmen/jd-edwards-mcp` | 0 / 0 / 0 |
| 8 | Duck Creek | legacy | `@mrfentmen/duck-creek-mcp` | 0 / 0 / 0 |
| 9 | Temenos T24 | legacy | `@mrfentmen/temenos-t24-mcp` | 0 / 0 / 0 |
| 10 | Murex | legacy | `@mrfentmen/murex-mcp` | 0 / 0 / 0 |
| 11 | Calypso trading | legacy | `@mrfentmen/calypso-trading-mcp` | 0 / 0 / 0 |
| 12 | HP NonStop TAL | legacy | `@mrfentmen/nonstop-tal-mcp` | 0 / 0 / 0 |
| 13 | Progress OpenEdge ABL | legacy | `@mrfentmen/openedge-abl-mcp` | 0 / 0 / 0 |
| 14 | UniBasic / Pick | legacy | `@mrfentmen/unibasic-pick-mcp` | 0 / 0 / 0 |

### Science (14)

| # | Name | Category | Suggested package | Live hits (reg / npm / gh) |
|---:|---|---|---|---|
| 1 | NAMD | science | `@mrfentmen/namd-mcp` | 0 / 0 / 0 |
| 2 | Quantum ESPRESSO | science | `@mrfentmen/quantum-espresso-mcp` | 0 / 0 / 0 |
| 3 | ORCA quantum chemistry | science | `@mrfentmen/orca-qc-mcp` | 0 / 0 / 0 |
| 4 | NWChem | science | `@mrfentmen/nwchem-mcp` | 0 / 0 / 0 |
| 5 | CellML | science | `@mrfentmen/cellml-mcp` | 0 / 0 / 0 |
| 6 | NeuroML | science | `@mrfentmen/neuroml-mcp` | 0 / 0 / 0 |
| 7 | LS-DYNA | science | `@mrfentmen/ls-dyna-mcp` | 0 / 0 / 0 |
| 8 | Nastran BDF | science | `@mrfentmen/nastran-bdf-mcp` | 0 / 0 / 0 |
| 9 | CIF crystallography | science | `@mrfentmen/cif-crystallography-mcp` | 0 / 0 / 0 |
| 10 | mmCIF | science | `@mrfentmen/mmcif-mcp` | 0 / 0 / 0 |
| 11 | SAM / BAM | science | `@mrfentmen/sam-bam-mcp` | 0 / 0 / 0 |
| 12 | VCF variants | science | `@mrfentmen/vcf-variants-mcp` | 0 / 0 / 0 |
| 13 | Newick tree | science | `@mrfentmen/newick-mcp` | 0 / 0 / 0 |
| 14 | NEXUS phylogenetics | science | `@mrfentmen/nexus-phylo-mcp` | 0 / 0 / 0 |

### Embedded (7)

| # | Name | Category | Suggested package | Live hits (reg / npm / gh) |
|---:|---|---|---|---|
| 1 | CAN DBC | embedded | `@mrfentmen/can-dbc-mcp` | 0 / 0 / 0 |
| 2 | ARINC 429 | embedded | `@mrfentmen/arinc-429-mcp` | 0 / 0 / 0 |
| 3 | MIL-STD-1553 | embedded | `@mrfentmen/mil-std-1553-mcp` | 0 / 0 / 0 |
| 4 | Z-Wave | embedded | `@mrfentmen/z-wave-mcp` | 0 / 0 / 0 |
| 5 | EAGLE CAD | embedded | `@mrfentmen/eagle-cad-mcp` | 0 / 0 / 0 |
| 6 | Device tree (DTS) | embedded | `@mrfentmen/device-tree-dts-mcp` | 0 / 0 / 0 |
| 7 | Yocto recipe | embedded | `@mrfentmen/yocto-recipe-mcp` | 0 / 0 / 0 |

### Media (6)

| # | Name | Category | Suggested package | Live hits (reg / npm / gh) |
|---:|---|---|---|---|
| 1 | CMX3600 EDL | media | `@mrfentmen/cmx3600-edl-mcp` | 0 / 0 / 0 |
| 2 | AAF media | media | `@mrfentmen/aaf-media-mcp` | 0 / 0 / 0 |
| 3 | MaterialX | media | `@mrfentmen/materialx-mcp` | 0 / 0 / 0 |
| 4 | OSL shader | media | `@mrfentmen/osl-shader-mcp` | 0 / 0 / 0 |
| 5 | UFO font | media | `@mrfentmen/ufo-font-mcp` | 0 / 0 / 0 |
| 6 | Sibelius | media | `@mrfentmen/sibelius-mcp` | 0 / 0 / 0 |

### Build (5)

| # | Name | Category | Suggested package | Live hits (reg / npm / gh) |
|---:|---|---|---|---|
| 1 | Autotools | build | `@mrfentmen/autotools-mcp` | 0 / 0 / 0 |
| 2 | Premake | build | `@mrfentmen/premake-mcp` | 0 / 0 / 0 |
| 3 | Buck2 | build | `@mrfentmen/buck2-mcp` | 0 / 0 / 0 |
| 4 | Waf build | build | `@mrfentmen/waf-build-mcp` | 0 / 0 / 0 |
| 5 | Ninja build | build | `@mrfentmen/ninja-build-mcp` | 0 / 0 / 0 |

### Aec (4)

| # | Name | Category | Suggested package | Live hits (reg / npm / gh) |
|---:|---|---|---|---|
| 1 | LandXML | aec | `@mrfentmen/landxml-mcp` | 0 / 0 / 0 |
| 2 | STEP AP242 | aec | `@mrfentmen/step-ap242-mcp` | 0 / 0 / 0 |
| 3 | gbXML | aec | `@mrfentmen/gbxml-mcp` | 0 / 0 / 0 |
| 4 | Radiance lighting | aec | `@mrfentmen/radiance-lighting-mcp` | 0 / 0 / 0 |

### Network (3)

| # | Name | Category | Suggested package | Live hits (reg / npm / gh) |
|---:|---|---|---|---|
| 1 | syslog RFC5424 | network | `@mrfentmen/syslog-rfc5424-mcp` | 0 / 0 / 0 |
| 2 | ASN.1 | network | `@mrfentmen/asn-1-mcp` | 0 / 0 / 0 |
| 3 | nftables rules | network | `@mrfentmen/nftables-mcp` | 0 / 0 / 0 |

### Health (2)

| # | Name | Category | Suggested package | Live hits (reg / npm / gh) |
|---:|---|---|---|---|
| 1 | HL7 v2 | health | `@mrfentmen/hl7-v2-mcp` | 0 / 0 / 0 |
| 2 | NCPDP pharmacy | health | `@mrfentmen/ncpdp-mcp` | 0 / 0 / 0 |

### Business (2)

| # | Name | Category | Suggested package | Live hits (reg / npm / gh) |
|---:|---|---|---|---|
| 1 | Sage Accounting | business | `@mrfentmen/sage-accounting-mcp` | 0 / 0 / 0 |
| 2 | UKG Kronos | business | `@mrfentmen/ukg-kronos-mcp` | 0 / 0 / 0 |

### Finance (1)

| # | Name | Category | Suggested package | Live hits (reg / npm / gh) |
|---:|---|---|---|---|
| 1 | SWIFT MT | finance | `@mrfentmen/swift-mt-mcp` | 0 / 0 / 0 |


## Already built by this project

These candidates returned only `mrfentmen` packages. They are published, so they are not gaps.

_None._


## Covered by someone else

These candidates already have a dedicated third-party MCP server.

| Name | Category | Example server found |
|---|---|---|
| IBM i (AS/400) DDS | legacy | `@ibm/ibmi-mcp-server` |
| CICS | legacy | `io.github.CSOAI-ORG/cics-bridge-mcp` |
| COBOL copybook | legacy | `mainframekit-mcp` |
| Teradata BTEQ | legacy | `Teradata/teradata-mcp-server` |
| Informatica PowerCenter | legacy | `jpeckjr/informatica-mcp` |
| Oracle Forms | legacy | `aoreshkov/oracle-forms-mcp` |
| PeopleSoft | legacy | `iflow-mcp/rgrz-peoplesoft-mcp` |
| Siebel | legacy | `yanivshoval0104/siebel-mcp-gateway` |
| Guidewire | legacy | `jeremylongshore/guidewire-mcp-for-claude` |
| Unisys ClearPath | legacy | `AdolfoCl/BUFFERLIB` |
| Visual FoxPro | legacy | `pcharbon70/vfp_mcp` |
| X12 EDI | finance | `@tediware/tedi` |
| EDIFACT | finance | `Macaldente/edifact-mcp-server` |
| ISO 20022 | finance | `payment-intelligence-mcp` |
| NACHA ACH | finance | `msuresh007/nacha-mcp` |
| FIX protocol | finance | `slenderongithub/fix-protocol-mcp` |
| BAI2 | finance | `io.github.Geornaden/bai2-bank-statement-parser-mcp` |
| OFX / QFX | finance | `bankconv-mcp` |
| QIF | finance | `io.github.TZ24cloud/tradingview-mcp-thaqif` |
| CAMT.053 | finance | `sepa-validator-mcp` |
| SEPA pain.001 | finance | `sepa-validator-mcp` |
| PCAP | network | `@reneturcios/pcapport` |
| NetFlow | network | `io.github.sadri-dridi/netflow-ok` |
| SNMP MIB | network | `sdempsay/snmp-mcp` |
| Cisco IOS config | network | `very99/cisco-mcp` |
| Junos config | network | `Juniper/junos-mcp-server` |
| systemd unit | network | `@agentproto/sandbox-box` |
| Modbus | embedded | `io.github.K-Dense-AI/labmcp-modbus` |
| OPC UA | embedded | `mwieczorkiewicz/opcua-mcp` |
| BACnet | embedded | `io.github.Evozim/bacnet-ip-discovery-mcp` |
| KNX | embedded | `io.github.NickoScope/nickol-knx-mcp` |
| Zigbee | embedded | `io.github.alexpfau/zigbee2mqtt-mcp` |
| IEC 61850 | embedded | `warmstr3/iec61850-mcp-server` |
| DNP3 | embedded | `io.github.Evozim/dnp3-protocol-analyzer-mcp` |
| EtherCAT | embedded | `industriagents-ethercat-mcp` |
| Ladder logic (PLC) | embedded | `schematex` |
| Altium | embedded | `io.github.embedded-society/altium-designer-mcp` |
| STM32 CubeMX | embedded | `cubeone-mcp` |
| U-Boot | embedded | `AravindPosina/u-boot-mcph` |
| FreeRTOS config | embedded | `IntergatedCircuits/freertos-mcpp` |
| GROMACS | science | `MacromNex/gromacs_mcp` |
| AMBER MD | science | `tcaceresm/AmberMCPBHelper` |
| VASP | science | `NabKh/vasp-mcp` |
| Gaussian | science | `babygirldontcry/Gaussian-MCP` |
| SBML | science | `@pipeworx/mcp-biomodels` |
| OpenFOAM | science | `webworn/openfoam-mcp-server` |
| ANSYS APDL | science | `knewnothing-git/ansys-mcp-server` |
| COMSOL | science | `777gegewu/comsol-mcp` |
| Abaqus input | science | `dsh-cae-agent` |
| FASTQ | science | `agenticbioinfo/fastqc-mcp` |
| Final Cut Pro XML | media | `elliotttate/finalcutpro-mcp` |
| Nuke .nk script | media | `kleer001/nuke-mcp` |
| Houdini | media | `io.github.JTCHE/houdini-mcp` |
| Katana | media | `katana-markdown-linter` |
| OpenUSD | media | `daslabhq/openusd-mcp` |
| ZBrush | media | `newsbubbles/zbrush-mcp` |
| Substance Painter | media | `elliezu/SubstancePainterMCP` |
| Sketch file | media | `sketch-mcp-server` |
| InDesign | media | `io.github.nutriandrea/indesign-nutria-mcp` |
| Illustrator | media | `io.github.ie3jp/illustrator-mcp-server` |
| CorelDRAW | media | `wuguirongsg/coreldraw-mcp` |
| Glyphs font | media | `thierryc/Glyphs-mcp` |
| MusicXML | media | `io.github.raulkivi/musicxml-abc-mcp` |
| MIDI | media | `io.github.ermultimidia/deepsfetch` |
| ABC notation | media | `@modelcontextprotocol/server-sheet-music` |
| Finale music | media | `The-INTJ/FinaleMCP` |
| IFC BIM | aec | `@ifc-lite/mcp` |
| Revit | aec | `com.aecomcps/revit-mcp` |
| DWG AutoCAD | aec | `bimwright/dwg-mcp` |
| DXF | aec | `io.github.Dxfory/edgar-mcp` |
| CityGML | aec | `shark-gill/citygml_mcp_server` |
| IGES | aec | `@contentasoft/cad-converter-mcp` |
| EnergyPlus | aec | `anandb/energyplus-mcp-java` |
| Tally ERP | business | `agxmbhir/tally-erp-mcp` |
| MYOB | business | `com.machineeconomyobservatory/meo-preflight` |
| Odoo | business | `com.hawklify/odoo` |
| Dayforce | business | `VireshShah17/dayforce_mcp` |
| ADP payroll | business | `CDataSoftware/adp-mcp-server-by-cdata` |
| Toast POS | business | `prime-cost/toast-mcp` |
| Clover POS | business | `@mseep/clover-mcp` |
| BigCommerce | business | `io.github.mrfentmen/bigcommerce-mcp` |
| PrestaShop | business | `io.github.novalo-dev/prestashop-mcp-server` |
| Wix | business | `ai.gwix/gwix` |
| Squarespace | business | `io.github.mrfentmen/squarespace-mcp` |
| Ghost CMS | business | `ghost-cms-mcp-server` |
| Joomla | business | `@joomengine/joomla-mcp` |
| TYPO3 | business | `hauptsacheNet/typo3-agent` |
| Umbraco | business | `io.github.umbraco/Umbraco-CMS-MCP-Dev` |
| Sitecore | business | `io.github.Antonytm/mcp-sitecore-server` |
| Adobe Experience Manager | business | `@stubbedev/adobe-experience-dev-mcp` |
| Kentico | business | `@kentico/management-api-mcp` |
| Payload CMS | business | `@mcp-forge/payload-mcp` |
| MSBuild | build | `zenoengine/msbuild-mcp-server` |
| SCons | build | `com.agentsconsultants.api/docqa` |
| Pants build | build | `shoalsoft/shoalsoft-pants-mcp-plugin` |
| NAnt | build | `ai.hyperscale0/hyperscale-tenant-tools` |
| Bazel Starlark query | build | `@mseep/bazel-mcp-server` |


## Limits

- "Does not exist" means **no dedicated MCP was found in the three live sources** on 2026-11-12.
- A private, unlisted, or newly published server may exist outside those sources.
- Generic LSP bridges and generic file tools are not counted as dedicated servers.
- Rows upgraded to covered after manual review of the looser verification pass are marked *verified*.
- Suggested package names are proposals, not published packages.
- The GitHub search API is rate limited (30 requests/minute); 0 lookups failed after retries.

## Files

- `data/gap-candidates-2026-11-12.json` — candidate list and search queries
- `data/gap-audit-2026-11-12.json` — raw live evidence
- `reports/missing-live-2026-11-12.md` — this report
- `scripts/live_gap_audit.mjs` — runs the three live checks
- `scripts/build_gap_report.mjs` — rebuilds this report
