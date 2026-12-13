self.addEventListener('periodicsync',event=>{
 if(event.tag!=='liga')return
 event.waitUntil((async()=>{
 const today=new Date().toLocaleDateString('sv-SE',{timeZone:'Europe/Berlin'}),y=+today.slice(0,4)-(today.slice(5,7)<7)
 const get=async path=>{let res=await fetch('https://api.openligadb.de/'+path,{cache:'no-store'});if(!res.ok)throw Error();return res.json()}
 let [g,a,b,all]=await Promise.all(['getcurrentgroup/bl1','getbltable/bl1/'+y,'getbltable/bl2/'+y,'getmatchdata/bl1/'+y].map(get))
 if(a.length!==18||b.length!==18||!all.some(m=>m.group.groupID===g.groupID))return
 all.sort((a,b)=>Date.parse(a.matchDateTimeUTC)-Date.parse(b.matchDateTimeUTC))
 let at=Date.now()
 await (await caches.open('bundesliga')).put('./snapshot-'+y,Response.json({n:g.groupOrderID,a,b,all,at,bat:at}))
 })())
})
