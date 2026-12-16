# Telecom signaling lane — missing MCP servers

Scanned: 2026-11-13

Scope: telecom signaling and message formats, excluding SIP because
`mcp/servers/sip-mcp` already exists.

Method: MCP Registry search, npm search, exact npm probes, and a check of the
current `awesome-servers` tree.

**Result: 10 candidates. 0 dedicated MCP servers.**

| # | Protocol | What it covers | npm parser match | Dedicated MCP |
|---:|---|---|---|---|
| 1 | SS7 | signaling system 7 | none | none |
| 2 | ISUP | ISDN user part | none | none |
| 3 | Diameter | LTE/5G AAA signaling | `@eqxjs/transporter-diameter` | none |
| 4 | GTP | GPRS tunnelling | probe `gtp` only | none |
| 5 | NGAP | 5G RAN signaling | none | none |
| 6 | SDP | session descriptions | probe `sdp` only | none |
| 7 | RTP | realtime transport | probes `rtp`, `rtp-parser` | none |
| 8 | CDR | call detail records | probe `cdr` only | none |
| 9 | MNP | mobile number portability | none | none |
| 10 | TMF Open API | telecom management APIs | probe `tmf` only | none |

## Notes

- `wifi-security-mcp-server` mentions SS7 in its description, but it is a
  wireless-security toolkit, not an SS7 signaling server. It is not a match.
- The MCP Registry returned no dedicated server for any of the ten queries.
  Bare-name hits were unrelated: `ss7` returned a headless browser, `ngap`
  returned Singapore services, `sdp` returned OpenText Software Delivery
  Platform, `cdr` returned Datto BCDR backup, `mnp` returned French LMNP
  accounting, and `rtp` returned unrelated payment/print tools.
- SIP is excluded because `sip-mcp` already exists in the monorepo.
- Maritime was the second-best lane: NMEA 0183/2000, S-57, S-101, NAVTEX,
  GMDSS, port calls, port-state control and Equasis have no MCP, but AIS and
  vessel tracking already have third-party MCP servers.

## Suggested build order

Text-friendly first batch:

1. SDP
2. CDR
3. TMF Open API
4. MNP

Binary/protocol-stack work after that:

5. Diameter
6. SS7 / ISUP
7. GTP
8. NGAP
9. RTP

Raw scan: `reports/lane-scan-2026-11-13.json` and
`reports/lane-scan-2026-11-13.md`.
