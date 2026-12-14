const test=require('node:test'),assert=require('node:assert/strict'),vm=require('vm'),fs=require('fs');
function fixture(response){
 const h={},btn={},err={focus(){}},fields={source_page:{value:'contact'},reply_method:{value:'email'},phone:{},sms_consent:{checked:false},subject:{},request_id:{},offer:{}};
 delete fields.reply_method;
 fields.phone.closest=()=>({dataset:{},querySelector:()=>({}),insertAdjacentHTML:(pos,html)=>{
  assert.match(html,/name="county"/);assert.match(html,/name="town"/);assert.match(html,/name="reply_method"/);
  fields.reply_method={value:'email'};
 }});
 const form={elements:fields,querySelector:s=>s.startsWith('button')?btn:err,addEventListener:(k,v)=>h[k]=v,reportValidity:()=>true,getAttribute:()=>'/thank-you/'};
 const window={location:{search:'?offer=ai-visibility'},crypto:{randomUUID:()=>'demo'}};
 vm.runInNewContext(fs.readFileSync(__dirname+'/form.js','utf8'),{window,URLSearchParams,document:{querySelectorAll:()=>[form]},FormData:class{forEach(){}},fetch:async()=>({ok:true,json:async()=>response})});
 return {fields,window,h,err}
}
test('written service and visibility routing',()=>{const {fields:f,h}=fixture();assert.equal(f.offer.value,'ai-visibility');assert.equal(f.phone.required,false);assert.equal(f.request_id.value,'demo');f.reply_method.value='call';h.change();assert.equal(f.phone.required,true)});
for(const ok of [true,false,undefined])test('submission '+ok,async()=>{const {window,h,err}=fixture({success:ok});h.submit({preventDefault(){}});await new Promise(setImmediate);assert.equal(window.location.href,ok?'/thank-you/':undefined);if(!ok)assert.equal(err.hidden,false)});
