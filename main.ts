f=require('fs'),d=f.readdirSync('/input')[0]
f.writeFileSync('/output/'+d.slice(0,-2)+'out',(''+f.readFileSync('/input/'+d)).split('\n').slice(1).map(l=>l.replace(/(.)\1*/g,m=>m.length+m[0])).join('\n'))
