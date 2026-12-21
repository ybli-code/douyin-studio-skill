import {copyFileSync,existsSync,mkdirSync,constants} from 'node:fs'
import {homedir} from 'node:os'
import {join} from 'node:path'
const root=join(process.env.CODEX_HOME||join(homedir(),'.codex'),'skills')
const target=join(root,'douyin-studio')
if(existsSync(target)) {
  console.error('已存在，未覆盖。请先备份旧版：',target)
  process.exitCode=1
} else {
  mkdirSync(root,{recursive:true})
  mkdirSync(target)
  for(const folder of ['agents','assets','references','scripts']) mkdirSync(join(target,folder))
  for(const file of ['SKILL.md','agents/openai.yaml','assets/timing.html','references/design.md','references/platform.md','scripts/studio.mjs']){
    const src=new URL('./skills/douyin-studio/'+file,import.meta.url)
    copyFileSync(src,join(target,file),constants.COPYFILE_EXCL)
  }
  console.log('已安装到',target,'。重启 Codex 后使用 $douyin-studio')
}

