const fs=require("node:fs"), path=require("node:path"), assert=require("node:assert/strict");
const out=path.resolve("out");
const files=fs.readdirSync(out,{recursive:true}).filter(x=>x.endsWith("index.html"));
for (const route of ["","workspace-directory","customer","partners/hotel","partners/restaurant","partners/local-guides","staff/finance","staff/super-admin","checkout"]) assert.ok(fs.existsSync(path.join(out,route,"index.html")),route);
for (const name of files) {
 const body=fs.readFileSync(path.join(out,name),"utf8");
 for (const m of body.matchAll(/href="(\/(?!\/)[^"#]*)"/g)) {
  const p=m[1].split("?")[0];
  if(p.includes("/_next/")) continue;
  assert.ok(fs.existsSync(path.join(out,p,"index.html")),name+" -> "+p);
 }
}
assert.match(fs.readFileSync(path.join(out,"workspace-directory/index.html"),"utf8"),/fictional/);
console.log(files.length+" exported pages and internal links passed");
