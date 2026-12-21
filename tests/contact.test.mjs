import assert from 'node:assert/strict';
import { sendInquiry } from '../src/services/contact.js';
const fields = { name:' Visitor ',email:'test@example.com',subject:'Test',message:'Hello' };
const run = (response, extra={}) => sendInquiry('owner@example.com',{...fields,...extra},async (url,options)=>{
  assert.equal(url,'https://formsubmit.co/ajax/owner@example.com');
  assert.equal(JSON.parse(options.body).name,'Visitor');
  return response;
});
const reply = (success,message='',ok=true)=>({ok,json:async()=>({success,message})});
assert.equal(await run(reply(true)),'accepted');
assert.equal(await run(reply('true')),'accepted');
assert.equal(await run(reply('false')),'error');
assert.equal(await run(reply(true,'',false)),'error');
assert.equal(await run(reply(true,'Activate your form')),'activation');
assert.equal(await run(null),'error');
assert.equal(await run(reply(true),{message:' '}),'invalid');
assert.equal(await run(reply(true),{_honey:'spam'}),'invalid');
console.log('8 simulated checks passed');
