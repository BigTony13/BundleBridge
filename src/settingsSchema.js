'use strict';

const groups=[
  {title:'Save & encoding',settings:[
    {key:'unicodeEscape',type:'boolean',label:'Unicode escapes (\\uXXXX) for non-ASCII'},
    {key:'uppercaseHex',type:'boolean',label:'Uppercase hexadecimal in Unicode escapes'},
    {key:'keepEmptyValues',type:'boolean',label:'Keep keys with empty values'},
    {key:'generatedHeader',type:'boolean',label:'Add generated-by header when formatting'},
  ]},
  {title:'Layout',settings:[
    {key:'delimiter',type:'enum',label:'Key/value delimiter',options:['=',':']},
    {key:'spacesAroundDelimiter',type:'boolean',label:'Spaces around delimiter'},
    {key:'alignment',type:'enum',label:'Align delimiters',options:['none','file','group']},
    {key:'sortKeys',type:'boolean',label:'Sort keys alphabetically'},
  ]},
  {title:'Key groups',settings:[
    {key:'groupKeys',type:'boolean',label:'Group keys when sorting'},
    {key:'groupSeparator',type:'string',label:'Group / tree separator'},
    {key:'groupDepth',type:'number',label:'Group depth (segments)',min:1,max:100},
    {key:'blankLinesBetweenGroups',type:'number',label:'Blank lines between groups',min:0,max:100},
  ]},
  {title:'Line wrapping',settings:[
    {key:'wrapColumn',type:'number',label:'Wrap column (0 = off)',min:0,max:10000},
    {key:'wrapIndent',type:'number',label:'Continuation indent (spaces)',min:0,max:100},
    {key:'wrapAlign',type:'boolean',label:'Align continuations with value start'},
    {key:'wrapAfterNewline',type:'boolean',label:'Break after escaped newlines in values'},
  ]},
  {title:'Newlines',settings:[
    {key:'valueNewline',type:'enum',label:'Newlines inside values',options:['preserve','lf','crlf','cr']},
    {key:'lineEnding',type:'enum',label:'File line endings',options:['preserve','lf','crlf','cr']},
  ]},
];

module.exports={groups};
