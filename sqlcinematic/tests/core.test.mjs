import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import initSqlJs from 'sql.js';
import {buildCanonicalBytes,runQuery,describeSchema,findPersonByName} from '../src/core/engine.js';
import {getCase} from '../src/core/case.js';
import {getEnding,judgeAccusation,normalizeName} from '../src/core/solution.js';
const SQL=await initSqlJs();
const bytes=buildCanonicalBytes(SQL,await readFile(new URL('../src/core/observatory.sql',import.meta.url),'utf8'));
test('existing case creates six real SQLite tables and returns the initial records',()=>{
 assert.equal(describeSchema(SQL,bytes).length,6);
 const res=runQuery(SQL,bytes,getCase('en').startingQuery);
 assert.equal(res.rows.length,3);
});
test('evidence stays immutable',()=>{
 assert.throws(()=>runQuery(SQL,bytes,'DELETE FROM people;'));
 assert.equal(runQuery(SQL,bytes,'SELECT COUNT(*) FROM people;').rows[0][0],32);
});
test('existing case is solvable through the final evidence query and the verdict judge',()=>{
 const lead=getCase('en').hints.at(-1).sql;
 const r=runQuery(SQL,bytes,lead);
 const expected=getEnding('en').culprit;
 assert.equal(r.rows.length,1);
 assert.equal(r.rows[0][0],expected);
 assert.ok(findPersonByName(SQL,bytes,normalizeName(expected)));
 assert.equal(judgeAccusation(expected,true,'en').verdict,'correct');
 assert.equal(judgeAccusation('not a real person',false,'en').verdict,'unknown');
});
