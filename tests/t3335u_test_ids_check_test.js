// t3335u (Eve, Phase 5 review): tools/check-t3338u-talks.js must FAIL (exit 1) on a test-only batch whose ids are not TEST<NN>- with
// exactly two digits, with or without --allow-test. The good TEST01 fixture still passes.
const test=require("node:test"),a=require("node:assert"),fs=require("fs"),os=require("os"),path=require("path"),cp=require("child_process");
const ROOT=path.join(__dirname,".."),TOOL=path.join(ROOT,"tools","check-t3338u-talks.js"),FIX=path.join(__dirname,"fixtures","t3338u-talks-test.js");
const src=fs.readFileSync(FIX,"utf8");
function withIds(prefix){const dir=fs.mkdtempSync(path.join(os.tmpdir(),"t3335u-ids-"));const f=path.join(dir,"batch.js");fs.writeFileSync(f,src.replace(/"id": "TEST01-/g,'"id": "'+prefix));return f;}
function run(file,allow){const r=cp.spawnSync(process.execPath,[TOOL,file].concat(allow?["--allow-test"]:[]),{encoding:"utf8"});const last=r.stdout.trim().split("\n").pop();return {code:r.status,last,out:r.stdout};}
for(const allow of [false,true]){
 test("good TEST01- ids pass"+(allow?" (--allow-test)":""),()=>{const r=run(FIX,allow);a.equal(r.code,0,r.out);a.match(r.last,/^PASS: /);a.match(r.last,/ 0 error\(s\)/);});
 for(const [name,prefix] of [["TEST1- (one digit)","TEST1-"],["TEST001- (three digits)","TEST001-"],["missing prefix (art-4-...)",""],["the old real-batch prefix T38-","T38-"],["lower case test01-","test01-"]])
  test(name+" fails with exit 1"+(allow?" (--allow-test)":""),()=>{const f=withIds(prefix);const r=run(f,allow);a.equal(r.code,1,r.out);a.match(r.last,/^FAIL: /);a.match(r.out,/test batch ids must start TEST<NN>- \(exactly two digits\)/);
   a.match(r.last,/ 61 error\(s\)/);fs.rmSync(path.dirname(f),{recursive:true,force:true});});}
test("the game's validator gives the same verdict (talk-picker.js)",()=>{const T=require(path.join(ROOT,"talk-picker.js"));const CK=require(TOOL);const rooms=CK.roomArt();
 const good=CK.load(FIX).batches;a.equal(T.validate(good,rooms,{allowTest:true}).errors.length,0);a.equal(T.validate(good,rooms).errors.length,0);
 const bad=JSON.parse(JSON.stringify(good));bad[0].talks[0].id="TEST1-x";a.equal(T.validate(bad,rooms).errors.length,1);a.equal(T.validate(bad,rooms,{allowTest:true}).errors.filter(e=>/TEST<NN>/.test(e.why)).length,1);});
