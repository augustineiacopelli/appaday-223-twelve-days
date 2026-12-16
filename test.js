const fs=require('fs'),vm=require('vm'),path=require('path'),assert=require('assert');
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
const m=/<script id="TD_CORE">([\s\S]*?)<\/script>/.exec(html);
assert(m,'core script missing');
const ctx={};vm.createContext(ctx);vm.runInContext(m[1],ctx);
const TD=ctx.TD;let n=0;
function eq(a,b,msg){assert.strictEqual(a,b,msg+' got '+a+' want '+b);n++;}
// Holy Family
eq(TD.holyFamily(2022),'2022-12-30','hf2022');eq(TD.holyFamily(2026),'2026-12-27','hf2026');
eq(TD.holyFamily(2027),'2027-12-26','hf2027');eq(TD.holyFamily(2028),'2028-12-31','hf2028');
for(let y=2022;y<=2030;y++){const h=TD.holyFamily(y);if(TD.dow(y+'-12-25')!==0)eq(TD.dow(h),0,'hf Sunday '+y);assert(h>=y+'-12-26'&&h<=y+'-12-31');}
// Epiphany
const us={2026:'2027-01-03',2027:'2028-01-02',2028:'2029-01-07',2029:'2030-01-06',2030:'2031-01-05'};
for(const y in us){eq(TD.epiphany(+y,'us'),us[y],'epi us '+y);eq(TD.epiphany(+y,'universal'),(+y+1)+'-01-06','epi uni '+y);}
eq(TD.baptism(2026,'us'),'2027-01-10','baptism 2026');
eq(TD.baptism(2028,'us'),'2029-01-08','baptism Monday when Epiphany Jan 7');
// season windows
let s=TD.seasonInfo('2026-12-24','us');eq(s.window,'before','w1');eq(s.days,1,'1 day');eq(s.sy,2026,'sy');
s=TD.seasonInfo('2026-12-25','us');eq(s.window,'day','w2');eq(s.n,1,'n1');
s=TD.seasonInfo('2027-01-05','us');eq(s.window,'day','w3');eq(s.n,12,'n12');eq(s.sy,2026,'sy jan');
s=TD.seasonInfo('2027-01-06','us');eq(s.window,'epiphany','w4');
s=TD.seasonInfo('2027-01-07','us');eq(s.window,'after','w5');eq(s.baptism,'2027-01-10','bap');
s=TD.seasonInfo('2027-01-11','us');eq(s.window,'before','w6');eq(s.sy,2027,'sy next');
s=TD.seasonInfo('2027-01-01','us');eq(s.n,8,'jan1 is day 8');
s=TD.seasonInfo('2026-12-31','us');eq(s.n,7,'dec31 day 7');
s=TD.seasonInfo('2029-01-07','us');eq(s.window,'epiphany','epiphany on Jan 7 2029');
// feasts
let f=TD.feastFor('2026-12-27','us');eq(f.key,'holyfamily','hf feast');assert(/St\. John/.test(f.note));n++;
f=TD.feastFor('2027-01-03','us');eq(f.key,'epiphany','us epi jan3');assert(/Holy Name/.test(f.note));n++;
f=TD.feastFor('2027-01-03','universal');eq(f.key,'holyname','uni jan3');
eq(TD.feastFor('2027-01-04','us').key,'seton','seton');eq(TD.feastFor('2027-01-04','universal').key,'weekday','uni jan4');
eq(TD.feastFor('2027-01-05','us').key,'neumann','neumann');eq(TD.feastFor('2027-01-05','universal').key,'twelfthnight','twelfth night');
eq(TD.feastFor('2026-12-26','us').key,'stephen','stephen');eq(TD.feastFor('2027-12-26','us').key,'holyfamily','hf displaces stephen');
eq(TD.feastFor('2027-01-06','universal').key,'epiphany','jan6');eq(TD.feastFor('2027-01-10','us').key,'baptism','baptism feast');
// gifts
let sum=0;for(let i=1;i<=12;i++)sum+=TD.giftsOnDay(i);eq(sum,364,'sum');eq(TD.giftsThrough(12),364,'through12');
eq(TD.giftsOnDay(3),6,'day3');eq(TD.giftsThrough(3),10,'through3');eq(TD.giftsThrough(1),1,'t1');eq(TD.giftsOnDay(12),78,'d12');
eq(TD.verse(3),'On the third day of Christmas my true love gave to me: three French hens, two turtle doves, and a partridge in a pear tree.','verse3');
eq(TD.verse(1),'On the first day of Christmas my true love gave to me: a partridge in a pear tree.','verse1');
// cards
for(const cal of ['us','universal'])for(let i=1;i<=13;i++){
  const c=TD.card(2026,i,cal);
  assert(c.verse&&c.tradition&&c.prayer.length>=2&&c.why&&c.feast.name,'card '+i);n++;
  if(i<=12){let p=0;for(let k=i;k>=1;k--){assert(c.verse.includes(TD.GIFTS[k]),'verse '+i+' has gift '+k);p++;}eq(p,i,'gift count');}
  eq(c.date,i===13?TD.epiphany(2026,cal):TD.add('2026-12-24',i),'card date '+i);
}
eq(TD.card(2026,13,'us').tradition.includes('20+C+M+B+27'),true,'chalk');
eq(TD.chalk(2027),'20+C+M+B+28','chalk28');
// ASCII
function walk(o){if(typeof o==='string')return /^[\x20-\x7e\n]*$/.test(o)||assert.fail('non-ascii: '+o);if(Array.isArray(o))o.forEach(walk);else if(o&&typeof o==='object')Object.values(o).forEach(walk);}
walk(TD.content);walk(TD.GIFTS);
assert(/^[\x00-\x7f]*$/.test(html),'html not ascii');n++;
console.log('core tests passed: '+n+' assertions');
