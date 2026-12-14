// One self-contained entry point, no data segments, calls or global relocations.
const fs=require('fs')
require('child_process').execFileSync('clang++',['-target','wasm32','-O3','-ffreestanding','-c','sprint/S0.3/drive.cpp','-o','sprint/S0.3/drive.o'])
const bin=fs.readFileSync('sprint/S0.3/drive.o')
let out=[...bin.subarray(0,8)],i=8
function leb(){let x=0,n=0,b;do{b=bin[i++];x|=(b&127)<<n;n+=7}while(b&128);return x}
while(i<bin.length){
 const start=i,id=bin[i++],size=leb()
 if(id===10)out.push(7,11,1,7,...Buffer.from('control'),0,0)
 if(id)out.push(...bin.subarray(start,i+size))
 i+=size
}
if(bin.includes('reloc.')||!WebAssembly.validate(Uint8Array.from(out)))throw Error('Use wasm-ld for complex modules')
fs.writeFileSync('sprint/S0.3/drive.wasm',Buffer.from(out))
