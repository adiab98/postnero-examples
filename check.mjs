// Node 20+. Only requests the connected profiles and a slot estimate.
const key = process.env.POSTNERO_API_KEY;
if (!key) throw Error("Set POSTNERO_API_KEY in your environment first.");
async function read(path) {
  const response = await fetch("https://postnero.com"+path, {
    headers: { Authorization: "Bearer "+key }, redirect:"error", signal:AbortSignal.timeout(15000)
  });
  if (!response.ok) throw Error("Postnero returned HTTP "+response.status);
  return response.json();
}
const {accounts}=await read("/tiktok/accounts");
const profiles=accounts.filter(a=>a.connectionMode==="production");
console.log(profiles.length+" production profiles connected");
if(process.argv[2]) {
  const when = new Date(process.argv[2]);
  const index = Number(process.argv[3] || 1)-1;
  if (!profiles[index] || !Number.isInteger(index) || !Number.isFinite(+when) || when<=new Date() || !/(Z|[+-]\d\d:\d\d)$/.test(process.argv[2])) throw Error("Use a future ISO time with offset and a valid profile number.");
  const result=await read("/tiktok/accounts/"+encodeURIComponent(profiles[index].id)+"/daily-usage?at="+encodeURIComponent(when.toISOString()));
  const {allowed,used,limit,nextAvailableAt,reason}=result;
  console.log({allowed,used,limit,nextAvailableAt,reason});
}
