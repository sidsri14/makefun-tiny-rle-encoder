f=require('fs');i=f.readdirSync('/input').find(x=>x.endsWith('.in'));s=f.readFileSync('/input/'+i)+'';
f.mkdirSync('/output',{recursive:true});f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.slice(s.indexOf('\n')+1).replace(/([A-Z])\1*/g,m=>m.length+m[0]));
