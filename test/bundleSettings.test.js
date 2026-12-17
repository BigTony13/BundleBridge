const {test}=require('node:test');const assert=require('node:assert/strict');const Module=require('node:module');const orig=Module.prototype.require;
Module.prototype.require=function(id){if(id==='vscode')return {ConfigurationTarget:{Global:1,Workspace:2,WorkspaceFolder:3}};return orig.apply(this,arguments);};
const {coerceSettingValue}=require('../src/bundleSettings');Module.prototype.require=orig;
test('coerceSettingValue normalizes locale order arrays and multiline strings',()=>{
 assert.deepEqual(coerceSettingValue('workspaceLocaleOrder',['es_MX','en_US']),['es_MX','en_US']);
 assert.deepEqual(coerceSettingValue('userLocaleOrder','es_MX\n""\nen_US'),['es_MX','','en_US']);
 assert.deepEqual(coerceSettingValue('workspaceLocaleOrder',null),[]);
});
test('coerceSettingValue validates delimiter alignment and numbers',()=>{
 assert.equal(coerceSettingValue('delimiter','='),'=');
 assert.throws(()=>coerceSettingValue('delimiter',';'),/Delimiter must/);
 assert.throws(()=>coerceSettingValue('alignment','bogus'),/Invalid alignment/);
 assert.throws(()=>coerceSettingValue('wrapColumn','nope'),/Invalid number/);
 assert.equal(coerceSettingValue('wrapColumn','12'),12);
 assert.equal(coerceSettingValue('sortKeys',1),true);
});
