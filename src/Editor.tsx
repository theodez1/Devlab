import {useEffect,useRef,useState} from 'react';
import MonacoEditor from '@monaco-editor/react';
import type {editor} from 'monaco-editor';
import type {Diagnostic} from './types';
export function Editor({value,onChange,diagnostic,language='python'}:{value:string;onChange:(value:string)=>void;diagnostic:Diagnostic|null;language?:'python'|'sql'}){
const instance=useRef<editor.IStandaloneCodeEditor|null>(null);
const [ready,setReady]=useState(false);
const api=useRef<typeof import('monaco-editor')|null>(null);
useEffect(()=>{const model=instance.current?.getModel();if(!model||!api.current)return;const line=diagnostic?.line;api.current.editor.setModelMarkers(model,'python',diagnostic&&line&&line<=model.getLineCount()?[{startLineNumber:line,endLineNumber:line,startColumn:1,endColumn:model.getLineMaxColumn(line),message:diagnostic.type+': '+diagnostic.message,severity:api.current.MarkerSeverity.Error}]:[]);},[diagnostic,ready]);
return <div className="editor"><MonacoEditor height="100%" language={language} theme="vs-dark" value={value} onChange={v=>onChange(v??'')} onMount={(ed,monaco)=>{instance.current=ed;api.current=monaco;setReady(true)}} options={{automaticLayout:true,minimap:{enabled:false},fontSize:14,tabSize:4,scrollBeyondLastLine:false,padding:{top:16,bottom:16}}}/></div>;
}