import test from 'node:test';
import assert from 'node:assert/strict';
import { calculateGrade } from '../src/grades.js';
for (const [score, grade] of [[0,'Fail'],[40,'Fail'],[49.99,'Fail'],[50,'Pass'],[64.99,'Pass'],[65,'Good'],[74.99,'Good'],[75,'Very Good'],[84.99,'Very Good'],[85,'Excellent'],[95,'Excellent'],[100,'Excellent']]) {
  test(`${score} => ${grade}`, () => assert.deepEqual(calculateGrade(score), {score,grade,passed:score>=50}));
}
for (const value of [-1,101,120,NaN,Infinity,'85',null,undefined]) test(`reject ${String(value)}`,()=>assert.throws(()=>calculateGrade(value),RangeError));
