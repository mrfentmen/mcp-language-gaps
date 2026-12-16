# What else is missing — fifth scan

Scanned: 2026-11-13
Candidates: 112
Clean gaps: 17
Built in batch 14: 17 (`a9dcbb3d`)

Clean means: no npm parser match, no exact parser probe, no MCP registry match,
and no existing `@mrfentmen/<slug>-mcp` package or repo directory.

## Clean gaps

| Format | Domain | Ext | Why it matters |
|---|---|---|---|
| **openocd-config** | Embedded | `.cfg` | debugger configs |
| **srec** | Embedded | `.srec` | Motorola S-records |
| **crypttab** | Linux | `crypttab` | encrypted volumes |
| **sudoers** | Linux | `sudoers` | sudo policy |
| **traceql** | Monitoring | `.traceql` | Tempo queries |
| **ipsec-conf** | Network | `ipsec.conf` | IPsec tunnels |
| **tacacs-config** | Network | `.conf` | TACACS configs |
| **apkbuild** | Packaging | `APKBUILD` | Alpine packages |
| **apparmor** | Security | `.profile` | AppArmor policies |
| **auditd** | Security | `.rules` | Linux audit rules |
| **nessus** | Security | `.nessus` | Nessus scans |
| **openioc** | Security | `.ioc` | IOC bundles |
| **openscap** | Security | `.xml` | SCAP results |
| **openvas** | Security | `.xml` | OpenVAS reports |
| **ossec** | Security | `.xml` | OSSEC rules |
| **selinux** | Security | `.te` | SELinux policies |
| **sshd-config** | Server | `sshd_config` | SSH daemon configs |

## Already covered (dropped)

- **graphql-sdl** — parsers: @octokit/graphql-schema, get-graphql-schema, graphql-schema-utilities, format-graphql, @graphql-inspector/url-loader, @graphql-inspector/git-loader; probes: graphql, graphql-parser
- **arxml** — parsers: @h2loop/autosar, @mrfentmen/autosar-arxml-mcp, @anik-2/autosar
- **fibex** — parsers: @mrfentmen/fibex-mcp; MCP: io.github.mrfentmen/fibex-mcp; own npm package
- **bitbake** — own npm package
- **justfile** — probes: just
- **kconfig** — MCP: io.github.0xmortuex/kconfig-mcp
- **ninja** — probes: ninja
- **starlark** — parsers: @mrfentmen/starlark-mcp; probes: starlark; MCP: io.github.mrfentmen/starlark-mcp; own npm package
- **taskfile** — parsers: prettier-plugin-taskfile, @gilangjavier/agent-taskfile; probes: taskfile
- **cue** — parsers: @mark1russell7/cue, @procedures/cue, cue-parser; probes: cue, cue-parser; own npm package
- **dhall** — parsers: @mrfentmen/dhall-mcp; MCP: io.github.mrfentmen/dhall-mcp, io.github.sadri-dridi/dhall-ok; own npm package
- **nickel** — probes: nickel; own npm package
- **procfile** — parsers: procfile-parser, parse-procfile, @catesworks/skill-procfile-manager; probes: procfile, procfile-parser; MCP: io.github.mrfentmen/procfile-mcp; own npm package
- **dts** — probes: dts, dts-parser
- **linker-script** — probes: linker; own npm package
- **svd** — parsers: duh-svd; probes: svd
- **ieee2030-5** — own npm package
- **openadr** — parsers: @mrfentmen/openadr-mcp; MCP: io.github.mrfentmen/openadr-mcp; own npm package
- **bai2** — parsers: @numeric-io/bai2-parser, bai2, bai2-parser, @finparse/bai2; probes: bai2, bai2-parser; MCP: io.github.Geornaden/bai2-bank-statement-parser-mcp
- **mt535** — parsers: @mrfentmen/mt535-mcp; MCP: io.github.mrfentmen/mt535-mcp; own npm package
- **astm-e1394** — parsers: @cosyte/astm, node-astm, astm; probes: astm
- **nemsis** — parsers: nemsis-ts
- **x12-835** — parsers: @cosyte/x12, node-x12, x12-parser, node-x12-edi, @rip-lang/x12, @ediflow/x12; probes: x12, x12-parser
- **jwt** — parsers: jwt-decode, react-jwt, @types/jwt-encode, @kinde/jwt-decoder, @kinde/jwt-validator, express-oauth2-jwt-bearer; probes: jwt, jwt-parser; MCP: ai.getvda/authenticated-llm-jwt-agent, ai.getvda/fastapi-auth-token-jwt-service, ai.getvda/llm-orchestration-jwt-agent, ai.getvda/password-hashing-and-jwt-service; own npm package
- **saml-metadata** — parsers: passport-saml-metadata, saml-metadata, saml-metadata-parser, @authhero/saml; probes: saml
- **asn1** — parsers: asn1, parse-asn1, asn1-ber, @panva/asn1.js, @peculiar/asn1-pfx, @peculiar/asn1-pkcs8; probes: asn1, asn1-parser; MCP: io.github.OSSNokalva/asn1-mcp, io.github.mrfentmen/asn1-mcp; own npm package
- **cddl** — parsers: cddl, @harmoniclabs/cddl, @grinstead/cddl; probes: cddl
- **canopen-eds** — parsers: canopen-eds, bufferstack-canopen-core; probes: canopen
- **plcopen** — own npm package
- **ead** — probes: ead; own npm package
- **mets** — probes: mets; MCP: io.github.mrfentmen/mets-mcp; own npm package
- **crontab** — parsers: crontab, crontab-converter, crontab-parse, operations-orchestration-crontab; probes: crontab, crontab-parser; MCP: io.github.Br0ski777/crontab-generator, io.github.pipeworx-io/crontab
- **desktop-entry** — parsers: desktop-entry-parser, @domicile-desktop/system-apps; probes: desktop
- **exports** — parsers: parse-imports-exports; probes: exports
- **fstab** — MCP: io.github.sadri-dridi/fstab-ok
- **limits-conf** — probes: limits
- **pam-config** — probes: pam
- **sysctl-conf** — probes: sysctl
- **systemd-unit** — parsers: @mh-cbon/sp-systemd-unit, systemd-unitfile; probes: systemd, systemd-parser
- **cef** — parsers: @cef-ai/cli; probes: cef, cef-parser
- **gelf** — parsers: gelf, gelf-stream, pino-gelf, gelf-transformer, bunyan-gelf-formatter, gelf-stream-renewed; probes: gelf
- **leef** — probes: leef
- **syslog** — parsers: syslog-parse, pino-syslog, syslog-serialize, node-red-contrib-syslog; probes: syslog; MCP: io.github.sadri-dridi/syslog-ok, tv.tootie/syslog-mcp
- **logql** — parsers: @sigyn/logql, logql-query-box, @oxynote/lezer-logql, node-logql
- **promql** — parsers: promql-ast, @qxip/promql-parser-js, @promql-validator/monaco, @promql-validator/codemirror, @promql-validator/react, @oxynote/lezer-promql
- **dhcpd-conf** — probes: dhcpd
- **dns-zone** — parsers: zone-file, @fungible-systems/zone-file, amazon-route-53-dns-zone-file; probes: zone; own npm package
- **mib** — probes: mib
- **named-conf** — parsers: named-conf; probes: named
- **openvpn-config** — probes: openvpn
- **radius-config** — probes: radius
- **wireguard-config** — parsers: @pasarguard/wireguard-config-kit, wireguard-config-parser; probes: wireguard
- **wireshark-filter** — probes: wireshark
- **yang** — parsers: yang-js; probes: yang, yang-parser
- **debian-control** — parsers: debian-control-parser, debian-control; probes: debian
- **ebuild** — probes: ebuild
- **gemspec** — MCP: io.github.sadri-dridi/gemspec-ok
- **manifest-mf** — parsers: @stdlib/utils-library-manifest, office-addin-manifest, @pnpm/read-project-manifest; probes: manifest, manifest-parser
- **nuspec** — parsers: @rune-temp/nuspec
- **pkgbuild** — probes: pkgbuild
- **podspec** — npm error: rate limited
- **rpm-spec** — parsers: @snyk/rpm-parser; probes: rpm
- **casbin** — parsers: @casbin/expression-eval; probes: casbin
- **cedar** — parsers: @auto-nomos/cedar, cedar-mcp-server; probes: cedar
- **rego** — parsers: rego-deparser; probes: rego
- **xacml** — probes: xacml
- **jdf** — probes: jdf
- **ppml** — parsers: @mrfentmen/ppml-mcp; MCP: io.github.mrfentmen/ppml-mcp; own npm package
- **ris** — parsers: @citation-js/plugin-ris, @pipeworx/mcp-at-ris, astrocite-ris, ris-mcp-ts; probes: ris
- **adif** — parsers: adif, adif-parser-ts, @ham2k/lib-qson-adif, adif-gsp, modiov-kilanu-adif; probes: adif; MCP: io.github.qso-graph/adif-mcp
- **cabrillo** — parsers: @ham2k/lib-qson-cabrillo; probes: cabrillo
- **sigmf** — parsers: sigmf; probes: sigmf
- **csaf** — parsers: @csaf-rs/csaf-rs, @secvisogram/csaf-validator-lib, @secvisogram/csaf-validator-service, @csaf-poc/csaf-webview, @csaf-rs/vers-like-specifier, @csaf-rs/vers-rs
- **cvss-vector** — parsers: @rohit_coder/cvss, @brightsec/cvss, cvss-score-calculator; probes: cvss
- **cyclonedx** — probes: cyclonedx; MCP: io.github.CSOAI-ORG/sbom-cyclonedx-mcp, io.github.sadri-dridi/cyclonedx-ok
- **falco** — probes: falco
- **misp** — parsers: misp, hawk-soar-app-misp-host, hawk-soar-app-misp-domain; probes: misp
- **nmap-xml** — probes: nmap
- **sarif** — parsers: jscpd-sarif-reporter, @secretlint/secretlint-formatter-sarif, @microsoft/eslint-formatter-sarif, sarif-codeclimate, stylelint-sarif-formatter, axe-sarif-converter
- **seccomp** — probes: seccomp; npm error: rate limited
- **sigma** — probes: sigma
- **spdx** — parsers: spdx-expression-parse, spdx-expression-validate, @types/spdx-expression-parse, spdx-vir; probes: spdx; MCP: io.github.jmshinhwa/spdx-license-field-lint, io.github.mrfentmen/spdx-mcp, io.github.pipeworx-io/spdx-license, io.github.sadri-dridi/spdx-expr-ok
- **stix** — parsers: @octavelaventure/stix, stix-schema, stix-gates, @stix-rust/node, python-stix, @stix-rust/wasm; probes: stix
- **suricata** — parsers: tree-sitter-suricata-rules
- **swid** — MCP: io.github.sadri-dridi/swid-ok
- **wazuh** — parsers: wazuh-mcp; probes: wazuh
- **apache-conf** — parsers: apache-arrow; probes: apache
- **caddyfile** — parsers: caddy-baron, @snomiao/caddy-baron; probes: caddy
- **haproxy-conf** — parsers: haproxy-config, haproxy-config-cli; probes: haproxy
- **nginx-conf** — parsers: nginx-config-formatter, nginx-format, @webantic/nginx-config-parser, vscode-nginx-format, nginx-conf-parser, nginx-config-format; probes: nginx
- **varnish-vcl** — parsers: @allenai/eslint-config-varnish; probes: vcl, vcl-parser
- **edifact** — parsers: edifact, @makakwastaken/ts-edifact, @ediflow/edifact, ts-edifact, edifact-parser, edifact-lib; probes: edifact, edifact-parser; MCP: io.github.mrfentmen/edifact-mcp; own npm package
- **gs1-gdsn** — parsers: @mrfentmen/gs1-gdsn-mcp; probes: gdsn; MCP: io.github.mrfentmen/gs1-gdsn-mcp; own npm package
- **rosettanet** — parsers: @mrfentmen/rosettanet-mcp; probes: rosettanet; MCP: io.github.mrfentmen/rosettanet-mcp; own npm package
- **tradacoms** — parsers: @mrfentmen/tradacoms-mcp; MCP: io.github.mrfentmen/tradacoms-mcp; own npm package

## Limits

- npm search plus exact probes only; private packages may exist.
- MCP registry search matches server names.
- A clean row still needs a manual check that the format has a stable text layout.
