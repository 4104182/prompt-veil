const {mask,restore}=require('./core.js')
const assert=require('node:assert/strict')
for(const [type,input] of Object.entries({
  EMAIL:'demo+trial@example.org', GSTIN:'07ABCDE1234F1Z5', PAN:'ABCDE1234F',
  ID12:'1234 5678 9090', PHONE:'+91 98765 43210', UPI:'name@bank'
})){
  const text=input+' / '+input
  const result=mask(text)
  assert.equal(result.output,'[[PV_'+type+'_1]] / [[PV_'+type+'_1]]')
  assert.equal(restore(result.output,result.dictionary),text)
  assert.equal(result.total,2)
}
for(const [text,terms] of [['[[PV_EMAIL_1]] A.B a.b','A.B'],['सीमा जी','सीमा'],['abc@example.org','abc'],['$& [x]','[x]\n$&']]){
  const m=mask(text,terms)
  assert.notEqual(m.output,text)
  assert.equal(restore(m.output,m.dictionary),text)
}
assert.equal(mask('abc@example.org','abc').output,'[[PV_EMAIL_1]]')
assert.equal(mask('ordinary text').total,0)
assert.equal(restore('[[PV_PAN_9]]',new Map()),'[[PV_PAN_9]]')
assert.throws(()=>mask(' '))
assert.throws(()=>mask('x'.repeat(100001)))
// ReDoS regression checks: unanchored EMAIL/UPI patterns must stay linear on adversarial inputs.
for(const adversarial of ['a'.repeat(90000)+'!','a@'+'a.'.repeat(25000),'a@a.'.repeat(10000)+'!']){
  const t0=Date.now()
  mask(adversarial)
  const elapsed=Date.now()-t0
  assert.ok(elapsed<500,'Expected linear mask() time, got '+elapsed+'ms')
}
assert.equal(mask('foo.bar@sub.example.co.uk').output,'[[PV_EMAIL_1]]')
assert.equal(mask('a%b@c.com').output,'[[PV_EMAIL_1]]')
assert.equal(mask('(user@example.org)').output,'([[PV_EMAIL_1]])')
assert.equal(mask('a@b.c.com').output,'[[PV_EMAIL_1]]')
console.log('All checks passed.')
