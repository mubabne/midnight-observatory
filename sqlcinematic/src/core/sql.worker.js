import initSqlJs from 'sql.js';
import wasmUrl from 'sql.js/dist/sql-wasm-browser.wasm?url';
import seed from './observatory.sql?raw';
import {buildCanonicalBytes,runQuery,describeSchema,findPersonByName} from './engine.js';
let SQL, bytes;
self.onmessage=async ({data:{id,type,payload}})=>{
 try {
  let result;
  if(type==='init'){SQL??=await initSqlJs({locateFile:()=>wasmUrl});bytes=buildCanonicalBytes(SQL,seed);result={schema:describeSchema(SQL,bytes),level:'observatory',writable:false};}
  else if(type==='query'){result=runQuery(SQL,bytes,payload.sql);}
  else if(type==='findPerson'){result=findPersonByName(SQL,bytes,payload.name);}
  else throw Error('Unknown request');
  self.postMessage({id,ok:true,result});
 } catch(error) {self.postMessage({id,ok:false,error:{message:error.message,detail:error.detail??null}})}
};
