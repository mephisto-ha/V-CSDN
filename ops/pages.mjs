// Builds a static site. No login, billing, deployment or credentials are needed.
import {fileURLToPath} from 'node:url'
import path from 'node:path'
import fs from 'node:fs'
import {execFileSync} from 'node:child_process'
const root=fileURLToPath(new URL('../',import.meta.url)),dst=path.join(root,'dist-pages')
if(fs.existsSync(dst)&&fs.readdirSync(dst).length)throw Error('请先移走已有的 dist-pages 输出目录。')
fs.mkdirSync(dst,{recursive:true})
execFileSync(process.execPath,['source/build.cjs'],{cwd:root,env:{...process.env,OUT:dst,VC_STATIC:'1'},stdio:'inherit'})
for(const name of ['assets','LICENSE','LICENSES.txt','SOURCES.md','docs/credits.md','.nojekyll']){
 fs.cpSync(path.join(root,name),path.join(dst,name),{recursive:true})
}
const reader=path.join(dst,'llms.txt')
fs.writeFileSync(reader,fs.readFileSync(reader,'utf8').split('## 登录后的资料')[0]+'## 公开范围\n\n此站仅提供公开教材、工程与检索索引。私人资料保存在使用者的浏览器中。\n')
console.log('Static site:',dst)
