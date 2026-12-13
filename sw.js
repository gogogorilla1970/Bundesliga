self.addEventListener('periodicsync',event=>{
 if(event.tag!=='liga')return
 event.waitUntil((async()=>{
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'}),y=+today.slice(0,4)-(today.slice(5,7)<7)
 const get=async path=>{let res=await fetch('https://api.openligadb.de/'+path,{cache:'no-store'});if(!res.ok)throw Error();return res.json()}
 await Promise.allSettled([1,2,3].map(async l=>{
 const c='bl'+l,p=c+'/'+y
 let [g,a,top,all]=await Promise.all(['getcurrentgroup/'+c,'getbltable/'+p,'getgoalgetters/'+p,'getmatchdata/'+p].map(get))
 if(a.length!==(l===3?20:18)||!all.some(m=>m.group.groupID===g.groupID))return
 all.sort((a,b)=>Date.parse(a.matchDateTimeUTC)-Date.parse(b.matchDateTimeUTC))
 let at=Date.now()
 await (await caches.open('bundesliga')).put('./flut-'+y+'-'+l,Response.json({n:g.groupOrderID,a,top,all,at}))
 }))
 })())
})
