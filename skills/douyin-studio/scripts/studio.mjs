import {spawnSync} from 'node:child_process'
import {existsSync, mkdirSync, readFileSync, writeFileSync} from 'node:fs'
import {join, resolve} from 'node:path'
import {homedir} from 'node:os'

const [command,arg,theme='夏日海岛']=process.argv.slice(2)
const cli='douyin-interact-bridge-cli'
const guide='https://creator.douyin.com/doubridge/interact_bridge_cli/install.md'
const local=process.platform==='win32'
  ? join(process.env.LOCALAPPDATA||join(homedir(),'AppData','Local'),'Programs',cli,cli+'.exe')
  : join(homedir(),'.local','bin',cli)

function run(args) {
  const res=spawnSync(existsSync(local)?local:cli,[...args,'--json'],
    {encoding:'utf8',timeout:30000,windowsHide:true})
  if(res.error) throw Error(res.error.code==='ENOENT'?'请先安装官方工具 '+guide:res.error.message)
  try { return {data:JSON.parse(res.stdout),code:res.status} }
  catch { throw Error('CLI 没有返回 JSON，请检查版本和网络') }
}

function doctor() {
  const {data:v,code}=run(['version'])
  console.log('CLI',v.version,v.channel,'SDK',v.sdk_version)
  if(code!==0 || !v.ok || v.channel!=='release' ||
     !v.skills?.some(s=>s.dir && existsSync(join(s.dir,'SKILL.md'))))
    throw Error('请核对正式版和配套技能 '+guide)
  const auth=run(['auth','status','--require-access'])
  if(auth.code!==0 || auth.data.access_granted!==true) {
    if(auth.data.access_granted===false && auth.data.logged_in) throw Error('已登录，请核对小站创作资格')
    throw Error(auth.code===4?'请按指南登录并确认授权 '+guide:'资格未核验，请检查网络及官方 auth status')
  }
  console.log('创作资格已核验。继续阅读当前安装的官方 SKILL.md。')
}

function brief(subject) {
  return [
    '# '+subject+' · 创意草案',
    '1. 时机挑战：让主题中的信物往返移动，点按让它落在目标内。记录偏差，下一轮加速。',
    '2. 轮廓谜题：选三个与「'+subject+'」有关的物件，拖动轮廓看侧面，答对时恢复颜色。',
    '3. 记忆接力：让三个主题角色依次亮起，照顺序回放。答错时只重放遗漏的一拍。',
    '练习页实现方向 1，主题文本只改变标题。请继续改造目标、配色和胜负反馈。',
    '验收：首次点击、连续误触、五次结算、重新开始、切后台、窄屏。'
  ].join('\n\n')
}

try {
  if(command==='doctor') doctor()
  else if(command==='ideas' && arg) console.log(brief(arg))
  else if(command==='start' && arg) {
    const dest=resolve(arg)
    const source=readFileSync(new URL('../assets/timing.html',import.meta.url),'utf8')
    const safe=theme.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
    mkdirSync(dest)
    writeFileSync(join(dest,'index.html'),source.replaceAll('夏日海岛',()=>safe),{flag:'wx'})
    writeFileSync(join(dest,'brief.md'),brief(theme),{flag:'wx'})
    console.log('打开本地练习页',join(dest,'index.html'))
  } else {
    console.log('doctor | ideas "主题" | start 新目录 "主题"')
    if(command && command!=='--help') process.exitCode=2
  }
} catch(e) {
  console.error(e.code==='EEXIST'?'目录已存在，请换一个新目录。':e.message)
  process.exitCode=1
}
