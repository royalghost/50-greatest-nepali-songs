let songs=[];const grid=document.querySelector("#songs"),search=document.querySelector("#search"),sort=document.querySelector("#sort"),count=document.querySelector("#count"),empty=document.querySelector("#empty");
fetch("songs.json").then(r=>r.json()).then(data=>{songs=data;render()}).catch(()=>{grid.innerHTML="<p>Could not load songs.json. Please serve this folder with GitHub Pages or a local web server.</p>"});
function render(){const q=search.value.trim().toLowerCase();let list=songs.filter(s=>(s.title+" "+s.artist+" "+s.year).toLowerCase().includes(q));const mode=sort.value;list.sort((a,b)=>mode==="rank"?a.rank-b.rank:mode==="title"?a.title.localeCompare(b.title):mode==="artist"?a.artist.localeCompare(b.artist):a.year.localeCompare(b.year));count.textContent=`Showing ${list.length} of 50 songs`;empty.hidden=list.length>0;grid.innerHTML=list.map(s=>`<article class="song-card">
<div class="card-top"><div class="rank">#${s.rank}<small>RANK</small></div><div><h2 class="song-title">${esc(s.title)}</h2><p class="artist">${esc(s.artist)} <span class="year">· ${esc(s.year)}</span></p></div></div>
<p class="description">${esc(s.description)}</p>
<div class="actions"><a class="primary" href="${s.youtube_search}" target="_self">▶ Open here</a><a href="${s.youtube_search}" target="_blank" rel="noopener">↗ Open in new tab</a><a href="${s.wikipedia}" target="_blank" rel="noopener">Artist Wikipedia ↗</a></div>
</article>`).join("");}
function esc(v){return String(v).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));}
search.addEventListener("input",render);sort.addEventListener("change",render);
