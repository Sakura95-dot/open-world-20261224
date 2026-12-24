import fs from 'node:fs';
const html=fs.readFileSync('game/index.html','utf8');let n=0;const ok=(c,m)=>{if(!c)throw new Error(m);n++};
ok(html.includes('Fogharbor'),'title');ok((html.match(/Quest/g)||[]).length>0,'quests');
['Lighthouse Point','Mirror Lake','Pine Summit','Star Observatory','boat','bike','minimap','weather'].forEach(s=>ok(html.toLowerCase().includes(s.toLowerCase()),s));
ok(!html.includes('http://')&&!html.includes('https://'),'no network');
ok(fs.existsSync('main.ts')&&fs.existsSync('vendor/makefun-game.ts'),'files');
console.log(n+' assertions passed');
