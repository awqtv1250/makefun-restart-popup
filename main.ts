import{mkdirSync,writeFileSync}from'fs'; // entry
const line="Restart required to install updates? Perfect timing — 40 unsaved tabs, three half-written emails, and your promise to 'restore session, probably.'";
mkdirSync('/output',{recursive:true});
writeFileSync('/output/entry.txt',line);
