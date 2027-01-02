// Separate editorial search questions from upstream paragraphs. Only complete
// passages inside this lesson can appear as a selected text fragment.
const questions=require('./reading93.json'),samples=require('./examples93.json')
const scope=/^\s*(?:图\s*\d|插图|下图|上图|译者|还记得|想象一下|写在前面|本节视频|手绘|点击|单击|课前|课后|注：|提示：|原文|版权|为了方便|请注意|作者|感谢|本课由)|\.png\b|还记得|黑客帝国|恭喜|让我们|接下来你|上一节|这节课|有趣的|本节课|在本章中|本课程|本教程|本章主要|本小节|小测|测验|我们将|课程目标|本课中|代码如下|<script|https?:|练习题|挑战自己|扫码|更多信息|前面我们|\[[^\]]*\]\(|^[-+/#]|Nitya|quiz|click here|in this lesson/i
const grams=s=>new Set((String(s).toLowerCase().match(/[a-z_][a-z0-9_.]{1,}|(?=[\u4e00-\u9fff]{2})[\u4e00-\u9fff]/g)||[]).filter(v=>v.length>1))
function words(s){
 const terms=grams(s)
 for(const a of s.matchAll(/(?=([\u4e00-\u9fff]{2}))/g))if(!/怎样|如何|哪些|什么|在哪|哪个|么会|为什|还是|为何|里的|为什|时候|如何|是否|可以|发生|需要/.test(a[1]))terms.add(a[1])
 return terms
}
function pickText(text,title,question,clean){
 const cuts=[...text.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)].map(m=>clean(m[1])).filter(s=>s.length>=20&&s.length<=230&&!scope.test(s)&&/[。．？.!?）”]$/.test(s)&&!s.includes('$$'))
 const high=words(question),low=words(title)
 const score=s=>[...words(s)].reduce((n,w)=>n+(high.has(w)?4:0)+(low.has(w)?1:0),0)+(s.length>=50?0.25:0)
 let value='',best=-1
 for(const c of cuts){const v=score(c);if(v>best){best=v;value=c}}
 return value
}
function codeExample(id,b,clean){
 const ref=samples[id]
 if(!ref)return null
 const f=b.files.find(x=>x.path===ref.file)
 const code=f.html.split('<span class="ln">').slice(1).map(x=>clean(x.replace(/<[^>]+>/g,'')).replace(/&#39;/g,"'"))
 const n=code.findIndex(s=>s.includes(ref.match))
 if(n<0)throw Error('示例定位失效 '+id+' '+ref.match)
 return {...ref,line:{label:'示例源码',n:n+1,s:code[n].slice(0,200),path:f.path}}
}
module.exports={questions,pickText,codeExample}