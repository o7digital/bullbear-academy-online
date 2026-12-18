// Run with "node --test tests/campus.test.mjs" from the extracted folder.
// Test the shipped JavaScript in a new local state for each scenario.
// The DOM stand-in only checks behavior and HTML generation, not layout.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync, statSync} from 'node:fs';
import {runInNewContext} from 'node:vm';

const base = new URL('../public/campus/', import.meta.url);
const read = name => readFileSync(new URL(name, base),'utf8');
const script = read('campus.js');

function demo({mobile=false, storage=new Map()}={}) {
  const nodes = new Map();
  const handlers = {};
  const noop = () => {};
  function node(selector) {
    if (!nodes.has(selector)) nodes.set(selector, {
      innerHTML:'', value:'', setAttribute:noop, scrollIntoView:noop,
      close(){this.open=false}, showModal(){this.open=true}
    });
    return nodes.get(selector);
  }
  const context = {
    window:{scrollTo:noop},
    document:{
      addEventListener:(name,fn)=>{handlers[name]=fn},
      querySelector:node, querySelectorAll:()=>[]
    },
    matchMedia:()=>({matches:mobile,addEventListener:noop}),
    localStorage:{
      getItem:k=>storage.get(k)??null,
      setItem:(k,v)=>storage.set(k,v)
    },
    clearTimeout:noop,setTimeout:noop,clearInterval:noop,setInterval:noop
  };
  runInNewContext(script,context,{filename:'campus.js',timeout:2000});
  return {
    node, html:()=>node('#screen').innerHTML,
    click:(act,id)=>handlers.click({target:{closest:()=>({dataset:{act,id}})}})
  };
}

test('Local assets and licenses',()=>{
  const html=read('index.html'), css=read('styles.css');
  assert.match(html,/src="campus.js"/);
  assert.match(html,/href="styles.css"/);
  const assets=Array.from(css.matchAll(/url\(([^)]+)\)/g),m=>m[1]);
  assert.equal(assets.filter(n=>n.endsWith('.ttf')).length,4);
  for (const name of [...assets,'bb-logo.png','bb-hero.webp','bb-mentor.jpg',
    'fonts/dm-sans/OFL.txt','fonts/lora/OFL.txt']) {
    assert.ok(statSync(new URL(name,base)).size>0,name);
  }
});

for (const mobile of [false,true]) {
  test('Lesson, review, simulator and mentor on '+(mobile?'narrow':'wide')+' layout',()=>{
    const {html,click,node}=demo({mobile});
    assert.match(html(),/40%/);
    assert.match(html(),/Lección 03 de 05/);
    click('lab');
    assert.match(html(),mobile?/243 0 505 342/:/0 0 748 342/);
    click('answer',0);
    assert.match(html(),/Fíjate en el cierre/);
    click('review');
    assert.equal(node('#elapsed').textContent,'00:16');
    assert.match(node('#caption').innerHTML,/1\.0846/);
    click('lab');
    click('answer',1);
    click('nextcase');
    click('answer',0);
    click('nextcase');
    click('answer',1);
    assert.match(html(),/3 de 3 casos resueltos/);
    click('mentor');
    assert.match(html(),/2 \/ 3/);
    assert.equal((html().match(/<article>/g)||[]).length,4);
    click('home');
    assert.match(html(),/60%/);
    assert.match(html(),/Lección 04 de 05/);
  });
}

test('Shared question, mentor task, storage, escaping and reset',()=>{
  const storage=new Map([['unrelated','preserved']]);
  const a=demo({storage});
  a.click('log');
  a.node('#notes').value='Revisar <cierre>';
  a.click('saveNote');
  a.click('mentor');
  assert.match(a.html(),/Revisar &lt;cierre&gt;/);
  a.node('#notes').value='Repetir caso 2';
  a.click('saveNote');
  const b=demo({storage});
  b.click('log');
  assert.match(b.html(),/Repetir caso 2/);
  b.click('reset');
  assert.equal(b.node('#modal').open,true);
  b.click('confirm');
  assert.match(b.html(),/40%/);
  b.click('log');
  assert.doesNotMatch(b.html(),/Repetir caso 2|Revisar &lt;cierre&gt;/);
  assert.equal(storage.get('unrelated'),'preserved');
});
