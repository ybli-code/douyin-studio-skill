import {test} from 'node:test'
import assert from 'node:assert/strict'
import {mkdtempSync,readFileSync,rmSync} from 'node:fs'
import {join} from 'node:path'
import {tmpdir} from 'node:os'
import {spawnSync} from 'node:child_process'
import {fileURLToPath} from 'node:url'
const entry=fileURLToPath(new URL('../skills/douyin-studio/scripts/studio.mjs',import.meta.url))
const run=(...args)=>spawnSync(process.execPath,[entry,...args],{encoding:'utf8'})
test('ideas 提供三条路线',()=>{
 const r=run('ideas','雨夜')
 assert.equal(r.status,0)
 for(const term of ['雨夜','时机挑战','轮廓谜题','记忆接力'])assert.ok(r.stdout.includes(term))
})
test('创建中文路径，转义标题，拒绝覆盖',t=>{
 const root=mkdtempSync(join(tmpdir(),'studio-'))
 t.after(()=>rmSync(root,{recursive:true,force:true}))
 const dir=join(root,'海岛 一')
 assert.equal(run('start',dir,'<海岛>&').status,0)
 const html=()=>readFileSync(join(dir,'index.html'),'utf8')
 assert.match(html(),/&lt;海岛&gt;&amp;/)
 assert.match(readFileSync(join(dir,'brief.md'),'utf8'),/验收/)
 assert.equal(run('start',dir,'另一个').status,1)
 assert.doesNotMatch(html(),/另一个/)
})
test('无效参数返回用法',()=>assert.equal(run('start').status,2))
test('隔离安装、运行和重复安装保护',t=>{
 const root=mkdtempSync(join(tmpdir(),'studio-install-'))
 t.after(()=>rmSync(root,{recursive:true,force:true}))
 const install=()=>spawnSync(process.execPath,[fileURLToPath(new URL('../install.mjs',import.meta.url))],{env:{...process.env,CODEX_HOME:root}})
 assert.equal(install().status,0)
 const skill=join(root,'skills','douyin-studio')
 assert.match(readFileSync(join(skill,'SKILL.md'),'utf8'),/name: douyin-studio/)
 assert.equal(spawnSync(process.execPath,[join(skill,'scripts','studio.mjs'),'start',join(root,'demo')]).status,0)
 assert.equal(install().status,1)
})
