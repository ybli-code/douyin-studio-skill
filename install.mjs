import {cpSync,existsSync,mkdirSync} from 'node:fs'
import {homedir} from 'node:os'
import {join} from 'node:path'
const root=join(process.env.CODEX_HOME||join(homedir(),'.codex'),'skills')
const target=join(root,'douyin-studio')
if(existsSync(target)) {
  console.error('已存在，未覆盖。请先备份旧版：',target)
  process.exitCode=1
} else {
  mkdirSync(root,{recursive:true})
  cpSync(new URL('./skills/douyin-studio',import.meta.url),target,{recursive:true,force:false,errorOnExist:true})
  console.log('已安装到',target,'。重启 Codex 后使用 $douyin-studio')
}
