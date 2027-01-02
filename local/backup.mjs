import {DatabaseSync,backup} from 'node:sqlite'
import {homedir} from 'node:os'
import {join,resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
import {mkdirSync,existsSync,renameSync} from 'node:fs'
import {randomUUID} from 'node:crypto'

export async function snapshot(dir){
 const file=join(dir,'site.sqlite')
 if(!existsSync(file))throw Error('没有找到数据库，请先运行 START.cmd。')
 const out=join(dir,'backups')
 mkdirSync(out,{recursive:true,mode:0o700})
 const dest=join(out,new Date().toISOString().replace(/[:.]/g,'-')+'-'+randomUUID().slice(0,8)+'.sqlite')
 const source=new DatabaseSync(file,{readOnly:true})
 try{await backup(source,dest+'.partial')}finally{source.close()}
 const copy=new DatabaseSync(dest+'.partial',{readOnly:true})
 try{
  if(copy.prepare('PRAGMA integrity_check').get().integrity_check!=='ok')throw Error('副本完整性检查未通过')
  copy.prepare('SELECT id FROM users LIMIT 1').get()
 }finally{copy.close()}
 renameSync(dest+'.partial',dest)
 return dest
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 try{console.log('已保存服务数据并完成完整性检查。\n'+await snapshot(resolve(process.env.VC_DATA||join(homedir(),'.v-csdn-business')))+'\n浏览器笔记需在网页中另行导出。请妥善保管备份。')}
 catch(e){console.error(e.message);process.exitCode=1}
}