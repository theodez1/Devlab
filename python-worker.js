importScripts('https://cdn.jsdelivr.net/pyodide/v0.26.4/full/pyodide.js');
let runtime;
self.onmessage=async({data})=>{
let output=[],tests=[],diagnostic=null;
try{
runtime=runtime||await loadPyodide();
runtime.setStdout({batched:s=>output.push(s)});
runtime.setStderr({batched:s=>output.push(s)});
const globals=runtime.toPy({});
function parse(e,phase){const raw=String(e);const lines=[...raw.matchAll(/File "(?:<exec>|<string>|<student>)", line (\d+)/g)];const match=raw.match(/(?:^|\n)([A-Za-z_][\w.]*(?:Error|Exception))(?::\s*([^\n]*))?/m);return {phase,line:lines.length?Number(lines[lines.length-1][1]):null,type:match?.[1]||'PythonError',message:match?.[2]||raw.split('\n').filter(Boolean).pop(),raw};}
try{
try{await runtime.runPythonAsync(data.code,{globals,filename:'<student>'});}catch(e){diagnostic=parse(e,'code');}
if(!diagnostic&&data.tests){for(const [i,t] of data.tests.split('\n').filter(s=>s.trim()).entries()){try{await runtime.runPythonAsync(t,{globals,filename:'<test>'});tests.push({index:i+1,ok:true,expression:t});}catch(e){tests.push({index:i+1,ok:false,expression:t,diagnostic:parse(e,'test')});}}}
const ok=!diagnostic&&tests.every(t=>t.ok);
self.postMessage({ok,output:output.join('\n'),diagnostic,tests});
}finally{globals.destroy();}
}catch(e){self.postMessage({ok:false,output:output.join('\n'),diagnostic:{phase:'runtime',type:'RuntimeError',message:String(e)},tests});}
};