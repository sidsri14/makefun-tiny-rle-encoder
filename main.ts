f=require('fs');i=f.readdirSync('/input')[0];s=f.readFileSync('/input/'+i)+'';
f.writeFileSync('/output/'+i.slice(0,-2)+'out',s.slice(s.indexOf('\n')+1).replace(/([A-Z])\1*/g,m=>m.length+m[0]));
