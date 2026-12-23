// Editorial discovery only. Results still need a technique, availability and license review.
const [provider,...queryParts]=process.argv.slice(2);
const query=queryParts.join(' ').trim();
if (!query || !['pexels','youtube','workoutdb'].includes(provider)) {
  console.error('Usage: node scripts/find-media.mjs pexels|youtube|workoutdb "exact exercise and equipment"');
  process.exit(1);
}
const config={
  pexels:{key:'PEXELS_API_KEY',url:'https://api.pexels.com/videos/search',params:{query,per_page:5}},
  youtube:{key:'YOUTUBE_API_KEY',url:'https://www.googleapis.com/youtube/v3/search',params:{part:'snippet',q:query,type:'video',videoEmbeddable:'true',videoSyndicated:'true',videoDuration:'short',maxResults:5}},
  workoutdb:{key:'WORKOUTDB_API_KEY',url:'https://api.work-out-db.com/v1/exercises',params:{q:query,limit:5}},
}[provider];
const token=process.env[config.key];
if (!token) {
  console.error(provider+' is disabled. '+config.key+' is absent from the local environment.');
  process.exit(2);
}
const url=new URL(config.url);
url.search=new URLSearchParams(config.params);
const headers=provider==='pexels'?{Authorization:token}:provider==='workoutdb'?{'X-API-Key':token}:{'X-Goog-Api-Key':token};
let response;
try {response=await fetch(url,{headers,signal:AbortSignal.timeout(15000)});}
catch {console.error(provider+' is unreachable.');process.exit(3);}
if(!response.ok) {console.error(provider+' returned HTTP '+response.status+'.');process.exit(3);}
const results=await response.json();
if(provider==='youtube') {
  console.log(JSON.stringify(results.items?.map(item=>({title:item.snippet.title,author:item.snippet.channelTitle,watch:'https://www.youtube.com/watch?v='+item.id.videoId}))??[],null,2));
} else if(provider==='pexels') {
  console.log(JSON.stringify(results.videos?.map(item=>({page:item.url,author:item.user.name,preview:item.image,license:'https://www.pexels.com/license/'}))??[],null,2));
} else {
  console.log(JSON.stringify(results,null,2));
}
