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
const pending=[];
for(const w of words){
 const hash=crypto.createHash('sha256').update(w).digest('hex').slice(0,24);
 const file='audio/neural-'+hash+'.mp3';
 manifest[w]=file;
 if(!fs.existsSync(file)||fs.statSync(file).size<100) pending.push({word:w,file});
}
if(pending.length){
 const os=require('node:os'), path=require('node:path');
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'til-piper-'));
 try{
  cp.execFileSync('python3',['-m','venv',path.join(tmp,'venv')],{stdio:'inherit'});
  const py=path.join(tmp,'venv','bin','python');
  cp.execFileSync(py,['-m','pip','install','piper-tts==1.3.0'],{stdio:'inherit'});
  cp.execFileSync(py,['-m','piper.download_voices','en_US-lessac-medium','--data-dir',tmp],{stdio:'inherit'});
  fs.writeFileSync(path.join(tmp,'pending.json'),JSON.stringify(pending));
  const script = [
   'import json, sys, wave, subprocess, os',
   'from piper import PiperVoice, SynthesisConfig',
   'root=sys.argv[1]',
   'voice=PiperVoice.load(os.path.join(root,"en_US-lessac-medium.onnx"))',
   'items=json.load(open(os.path.join(root,"pending.json")))',
   'for i,item in enumerate(items):',
   '    word=item["word"]',
   '    if len(word)==1 and word.isalpha(): word=word.upper()+"."',
   '    elif len(word)>2 and word[1:3]==". ": word=word[0].upper()+word[1:]',
   '    wav=os.path.join(root,"sample.wav")',
   '    with wave.open(wav,"wb") as out:',
   '        voice.synthesize_wav(word,out,syn_config=SynthesisConfig(length_scale=1.12))',
   '    subprocess.run(["ffmpeg","-loglevel","error","-y","-i",wav,"-codec:a","libmp3lame","-b:a","64k",item["file"]],check=True)',
   '    if os.path.getsize(item["file"])<100: raise RuntimeError("Invalid audio: "+word)',
   '    if (i+1)%50==0: print("Generated",i+1,"/",len(items),flush=True)'
  ].join('\n');
  fs.writeFileSync(path.join(tmp,'generate.py'),script);
  cp.execFileSync(py,[path.join(tmp,'generate.py'),tmp],{stdio:'inherit'});
 }finally{fs.rmSync(tmp,{recursive:true,force:true});}
}
for(const file of Object.values(manifest)) if(!fs.existsSync(file)||fs.statSync(file).size<100) throw Error('Missing audio: '+file);
fs.writeFileSync('audio/manifest.js','window.TIL_AUDIO = '+JSON.stringify(manifest,null,2)+';\n');
console.log('Verified '+words.length+' neural MP3 files');
