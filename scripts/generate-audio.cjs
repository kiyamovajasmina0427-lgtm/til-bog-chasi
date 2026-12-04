const fs = require('node:fs');
const cp = require('node:child_process');
const vm = require('node:vm');
const crypto = require('node:crypto');
const src = fs.readFileSync('app.js','utf8').split('let TOPICS =')[0];
const topics = vm.runInNewContext(src + '\nDEFAULT_TOPICS');
const examples = "Apple,Ball,Cat,Dog,Elephant,Fish,Grapes,House,Ice cream,Juice,Kite,Lion,Moon,Nest,Orange,Penguin,Queen,Rainbow,Sun,Tiger,Umbrella,Violin,Whale,Xylophone,Yo-yo,Zebra".split(',');
const words = [...new Set([...topics.flatMap(t=>t.words.map(w=>w[1])), ...examples.map((w,i)=>String.fromCharCode(65+i)+'. '+w), 'Hello! Let us learn English!'].map(w=>w.trim().toLowerCase()))];
fs.mkdirSync('audio',{recursive:true});
const manifest={};
for(const w of words){
 const hash=crypto.createHash('sha256').update(w).digest('hex').slice(0,24);
 const file='audio/'+hash+'.mp3';
 if(!fs.existsSync(file)||fs.statSync(file).size===0){
  const wav=file+'.wav';
  cp.execFileSync('espeak-ng',['-v','en-us','-s','145','-w',wav,'--',w],{stdio:'pipe'});
  cp.execFileSync('ffmpeg',['-loglevel','error','-y','-i',wav,'-codec:a','libmp3lame','-b:a','48k',file],{stdio:'pipe'});
  fs.unlinkSync(wav);
 }
 if(fs.statSync(file).size<100) throw Error('Invalid audio: '+w);
 manifest[w]=file;
}
fs.writeFileSync('audio/manifest.js','window.TIL_AUDIO = '+JSON.stringify(manifest,null,2)+';\n');
console.log('Generated '+words.length+' audio files');
