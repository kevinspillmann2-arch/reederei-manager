// Reederei Manager als Desktop-App. Spielstände liegen als Dateien im App-Datenordner,
// nicht im Browser-Speicher. Sie verschwinden nur durch Löschen im Spiel oder Deinstallation.
const {app,BrowserWindow,ipcMain,shell,Menu}=require('electron');const path=require('path'),fs=require('fs');
app.setName('Reederei Manager');if(!app.requestSingleInstanceLock())app.quit();
const dir=path.join(app.getPath('userData'),'Spielstaende');fs.mkdirSync(dir,{recursive:true});
const ok=k=>typeof k==='string'&&/^[a-z0-9_-]{1,60}$/i.test(k);const file=k=>path.join(dir,k+'.json');
const read=f=>{try{const t=fs.readFileSync(f,'utf8');return t.length?t:null}catch{return null}};const valid=t=>{try{JSON.parse(t);return true}catch{return false}};
// Schreiben: erst neue Datei, dann alte als .bak behalten, dann umbenennen. So bleibt immer ein gültiger Stand übrig.
function write(k,v){const f=file(k),tmp=f+'.neu';const fd=fs.openSync(tmp,'w');try{fs.writeSync(fd,v);fs.fsyncSync(fd)}finally{fs.closeSync(fd)}const old=read(f);if(old&&valid(old))fs.copyFileSync(f,f+'.bak');fs.renameSync(tmp,f);return true}
ipcMain.on('read',(e,k)=>{if(!ok(k)){e.returnValue=null;return}const t=read(file(k));e.returnValue=t&&valid(t)?t:read(file(k)+'.bak')});
ipcMain.on('write',(e,k,v)=>{try{e.returnValue=ok(k)&&typeof v==='string'?write(k,v):false}catch(x){console.error(x);e.returnValue=false}});
ipcMain.on('del',(e,k)=>{if(ok(k))for(const s of['','.bak','.neu'])try{fs.unlinkSync(file(k)+s)}catch{}e.returnValue=true});
ipcMain.on('dir',e=>e.returnValue=dir);ipcMain.on('open',()=>shell.openPath(dir));
ipcMain.on('export',(e,n,v)=>{try{let f=path.join(app.getPath('documents'),path.basename(String(n)).replace(/[^\wäöüÄÖÜ .-]/g,'-'));fs.writeFileSync(f,String(v));e.returnValue=f}catch{e.returnValue=null}});
function win(){const w=new BrowserWindow({width:1480,height:920,minWidth:420,minHeight:600,backgroundColor:'#0b4f5b',icon:path.join(__dirname,'build','icon.png'),webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true}});w.loadFile(path.join(__dirname,'app','index.html'));w.webContents.setWindowOpenHandler(({url})=>{if(/^https:\/\//.test(url))shell.openExternal(url);return{action:'deny'}});w.webContents.on('will-navigate',(e,u)=>{if(!u.startsWith('file:')){e.preventDefault();if(/^https:\/\//.test(u))shell.openExternal(u)}})}
app.on('second-instance',()=>{const w=BrowserWindow.getAllWindows()[0];if(w){if(w.isMinimized())w.restore();w.focus()}});
app.whenReady().then(()=>{Menu.setApplicationMenu(Menu.buildFromTemplate([...(process.platform==='darwin'?[{role:'appMenu'}]:[]),{label:'Bearbeiten',submenu:[{role:'cut',label:'Ausschneiden'},{role:'copy',label:'Kopieren'},{role:'paste',label:'Einfügen'},{role:'selectAll',label:'Alles auswählen'}]},{label:'Ansicht',submenu:[{role:'togglefullscreen',label:'Vollbild'},{role:'zoomIn',label:'Grösser'},{role:'zoomOut',label:'Kleiner'},{role:'resetZoom',label:'Normale Grösse'}]},{label:'Spielstände',submenu:[{label:'Ordner öffnen',click:()=>shell.openPath(dir)}]}]));win();app.on('activate',()=>{if(!BrowserWindow.getAllWindows().length)win()})});
app.on('window-all-closed',()=>{if(process.platform!=='darwin')app.quit()});
