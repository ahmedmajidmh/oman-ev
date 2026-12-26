// Run the actual calculator with minimal DOM stand-ins.
const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync(__dirname+'/index.html','utf8')
const nodes = {}
const form = nodes.form = {children:[], elements:[],append(label){this.children.push(label)},checkValidity(){return true}}
const document = {documentElement:{},querySelector(key){return nodes[key]??={replaceChildren(){this.innerHTML=''}}},createElement(){return {firstChild:{}}}}
const run = new Function('document',html.split('<script>')[1].split('</script>')[0]+';return update')
const update = run(document)
function test(values,expected){
  form.elements=values.map(valueAsNumber=>({valueAsNumber}))
  update()
  for(const part of expected) assert.ok(nodes['#result'].innerHTML.includes(part),part)
}
test([40,7,20,95,14,10,30,0],['0.467','14.000','33.33','4.76'])
test([40,7,20,95,14,0,30,0.5],['0.920','27.600'])
nodes['#lang'].onclick()
test([50,10,0,100,20,0,10,0],['1.000','10.000','5.00','التكلفة'])
test([50,10,80,20,20,0,10,0],[])
assert.equal(nodes['#result'].innerHTML,'')
