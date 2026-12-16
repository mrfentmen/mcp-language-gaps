const slug = process.argv[2];
const want = process.argv[3] || "1.0.0";
if (!slug) {
  console.log("0 none none");
  process.exit(0);
}
const url = `https://registry.npmjs.org/@mrfentmen%2f${slug}?x=${Date.now()}`;
try {
  const res = await fetch(url, { headers: { "cache-control": "no-cache" } });
  if (!res.ok) {
    console.log("0 none none");
    process.exit(0);
  }
  const doc = await res.json();
  const versions = doc.versions || {};
  const latest = doc["dist-tags"]?.latest || "none";
  const version = versions[want];
  console.log(`${version ? 1 : 0} ${latest} ${version?.dist?.tarball || "none"}`);
} catch {
  console.log("0 none none");
}
