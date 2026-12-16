const {contextBridge,ipcRenderer:i}=require('electron');
contextBridge.exposeInMainWorld('desk',{dir:i.sendSync('dir'),read:k=>i.sendSync('read',k),write:(k,v)=>i.sendSync('write',k,v),del:k=>i.sendSync('del',k),exportTo:(n,v)=>i.sendSync('export',n,v),open:()=>i.send('open')});
