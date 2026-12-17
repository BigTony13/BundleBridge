'use strict';
const vscode=require('vscode');
const {defaults}=require('./properties');

function configurationTarget(configUri,key){
  if(key==='userLocaleOrder')return vscode.ConfigurationTarget.Global;
  if(key==='workspaceLocaleOrder')return vscode.workspace.workspaceFolders?.length?vscode.ConfigurationTarget.Workspace:vscode.ConfigurationTarget.Global;
  return vscode.workspace.getWorkspaceFolder(configUri)?vscode.ConfigurationTarget.WorkspaceFolder:vscode.ConfigurationTarget.Workspace;
}

function readBundleSettings(configUri){
  const config=vscode.workspace.getConfiguration('bundleBridge',configUri);
  const values={};
  for(const key of Object.keys(defaults))values[key]=config.get(key,defaults[key]);
  return values;
}

function coerceSettingValue(key,value){
  if(key==='workspaceLocaleOrder'||key==='userLocaleOrder'){
    if(Array.isArray(value))return value.filter(v=>typeof v==='string');
    if(typeof value==='string')return value.split('\n').map(line=>{const t=line.trim();return t==='""'?'':t;});
    return [];
  }
  const def=defaults[key];
  if(typeof def==='boolean')return !!value;
  if(typeof def==='number'){const n=Number(value);if(Number.isNaN(n))throw Error(`Invalid number for ${key}`);return n;}
  if(key==='delimiter'&&!['=',':'].includes(value))throw Error('Delimiter must be = or :');
  if(key==='alignment'&&!['none','file','group'].includes(value))throw Error('Invalid alignment');
  if(key==='valueNewline'&&!['preserve','lf','crlf','cr'].includes(value))throw Error('Invalid value newline setting');
  if(key==='lineEnding'&&!['preserve','lf','crlf','cr'].includes(value))throw Error('Invalid line ending setting');
  if(key==='groupSeparator'&&(!value||typeof value!=='string'))throw Error('Group separator is required');
  return value;
}

async function updateBundleSetting(configUri,key,value){
  const coerced=coerceSettingValue(key,value);
  await vscode.workspace.getConfiguration('bundleBridge',configUri).update(key,coerced,configurationTarget(configUri,key));
  return coerced;
}

module.exports={readBundleSettings,updateBundleSetting,configurationTarget,coerceSettingValue};
