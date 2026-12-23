import React, {useRef, useState} from 'react';
import mediaCatalog from './exercise-media.json';

const failed = new Set();
const rank = asset => asset.kind==='video' ? (/\.mp4(?:$|\?)/i.test(asset.url) && asset.height>=1080 ? 0 : asset.height>=720 ? 1 : 2.5) : asset.kind==='gif' ? 3 : 2;
const labels = {video:'Real video',youtube:'YouTube',vimeo:'Vimeo',gif:'GIF animasiya'};
export function sourcesFor(id, override) {
  const assets = mediaCatalog[id] ?? [];
  const ordered = [...assets].sort((a,b) =>
    (rank(a) - rank(b)) || (b.height ?? 0)-(a.height ?? 0));
  return override ? [override,...ordered] : ordered;
}

function manualMedia(value, author, license) {
  let url;
  try { url = new URL(value); } catch { return null; }
  if (url.protocol!=='https:' || url.username || url.password) return null;
  if (['youtube.com','www.youtube.com','youtu.be'].includes(url.hostname)) {
    const id = url.hostname==='youtu.be' ? url.pathname.slice(1) : url.searchParams.get('v') ?? url.pathname.match(/^\/shorts\/([^/]+)$/)?.[1];
    if (!/^[\w-]{11}$/.test(id ?? '')) return null;
    return {kind:'youtube',url:'https://www.youtube-nocookie.com/embed/'+id,source:'YouTube',page:'https://www.youtube.com/watch?v='+id,author,license:'Rəsmi YouTube pleyeri'};
  }
  if (['vimeo.com','player.vimeo.com'].includes(url.hostname)) {
    const id=url.pathname.match(/^\/(?:video\/)?(\d+)$/)?.[1];
    if (!id) return null;
    return {kind:'vimeo',url:'https://player.vimeo.com/video/'+id,source:'Vimeo',page:'https://vimeo.com/'+id,author,license:'Rəsmi Vimeo pleyeri'};
  }
  if (!/\.(mp4|webm)$/i.test(url.pathname) || !author || !license) return null;
  return {kind:'video',url:url.href,source:'Şəxsi keçid',page:url.href,author,license};
}

export function Credit({item}) {
  if (!item) return null;
  const licenseLabel = item.license==='Unlicense' ? 'İctimai mülkiyyət (mənbə məlumatı)' : item.license;
  return <span className="text-xs text-muted">
    <a className="underline" href={item.page ?? item.url} target="_blank" rel="noreferrer">{item.source ?? item.name}</a>
    {item.author && ' · '+item.author}
    {item.license && <> · {item.licenseUrl
      ? <a className="underline" href={item.licenseUrl} target="_blank" rel="noreferrer">{licenseLabel}</a> : licenseLabel}</>}
  </span>;
}

export function ExerciseMedia({move, override, onOverride, photoCredit}) {
  const sources=sourcesFor(move.id,override);
  const initial=sources.find(asset=>!failed.has(asset.url));
  const [chosen,setChosen]=useState(null);
  const [omitted,setOmitted]=useState([]);
  const [embed,setEmbed]=useState(false);
  const [speed,setSpeed]=useState(1);
  const [message,setMessage]=useState('');
  const player=useRef(null);
  const filtered=sources.filter(asset=>!omitted.includes(asset.url) && !failed.has(asset.url));
  const asset=filtered.find(item=>item.url===chosen) ?? filtered[0] ?? initial;
  const available=asset && !failed.has(asset.url) && !omitted.includes(asset.url);

  function select(url) {
    setChosen(url);
    setEmbed(false);
    setSpeed(1);
  }
  function skip() {
    if (!asset) return;
    failed.add(asset.url);
    setOmitted(previous=>[...previous,asset.url]);
    select(null);
  }
  function save(event) {
    event.preventDefault();
    const form=new FormData(event.currentTarget);
    const next=manualMedia(form.get('url'),form.get('author').trim(),form.get('license').trim());
    if (!next) {setMessage('YouTube, Vimeo və ya müəllif və lisenziyası göstərilən HTTPS MP4/WebM keçidi yaz.');return;}
    onOverride(next);
    failed.delete(next.url);
    setOmitted(previous=>previous.filter(item=>item!==next.url));
    select(next.url);
    setMessage('Əvəzləmə bu cihazda yadda saxlandı.');
  }

  return <section className="mt-4" aria-label="Hərəkətin nümayişi">
    {filtered.length>1 && <label className="mb-2 block text-sm font-semibold">Nümayiş
      <select className="library-input mt-1" value={asset?.url??''} onChange={e=>select(e.target.value)}>
        {filtered.map(item=><option key={item.url} value={item.url}>{labels[item.kind]} · {item.model==='male'?'Kişi · ':''}{item.source}</option>)}
      </select>
    </label>}
    {available ? <>
      {asset.kind==='video' ? <video key={asset.url} ref={player} className="demo-video" src={asset.url} poster={move.photo??undefined}
        controls autoPlay playsInline loop muted preload="metadata" onError={skip} aria-label={move.name+' — real video'}/>
      : asset.kind==='gif' ? <img key={asset.url} src={asset.url} className="form-gif" alt={move.name+' — animasiya'} onError={skip}/>
      : embed ? <iframe className="embed-frame" src={asset.url} title={move.name+' — '+asset.source} allowFullScreen allow="encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin"/>
      : <button className="primary" onClick={()=>setEmbed(true)}>▶ {asset.source} videosunu oynat</button>}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
        {asset.kind==='video' && <div className="flex gap-2" aria-label="Oxutma sürəti">
          {[0.5,1].map(rate=><button className="filter" key={rate} aria-pressed={speed===rate} onClick={()=>{player.current.playbackRate=rate;setSpeed(rate);}}>{rate===0.5?'0,5× Yavaş':'1× Normal'}</button>)}
        </div>}
        <Credit item={asset}/>
        {['youtube','vimeo'].includes(asset.kind) && <button className="detail-link" onClick={skip}>Açılmır</button>}
      </div>
    </> : <>
      {move.photo && <img className="form-photo" src={move.photo} alt={move.name+' — icra görünüşü'} onError={event=>{event.currentTarget.hidden=true;}}/>}
      <p className="mt-2 text-sm text-muted">{sources.length ? 'Nümayiş yüklənmədi.' : 'Bu kartda şəkil və ya icra təlimatı var. Uyğun video və ya GIF hələ əlavə edilməyib.'}</p>
      <Credit item={photoCredit}/>
    </>}
    <details className="mt-3 text-sm">
      <summary className="cursor-pointer font-bold">Videonu əl ilə əvəz et</summary>
      <form className="mt-2 grid gap-2" onSubmit={save}>
        <label>Video keçidi<input className="library-input" name="url" type="url" required placeholder="https://"/></label>
        <label>Müəllif<input className="library-input" name="author"/></label>
        <label>Lisenziya (MP4 / WebM)<input className="library-input" name="license"/></label>
        <div className="flex gap-2"><button className="filter" type="submit">Yadda saxla</button>
          {override && <button className="filter" type="button" onClick={()=>{onOverride(null);select(null);setMessage('Əvəzləmə silindi.');}}>Əvəzləməni sil</button>}</div>
        {message && <p role="status">{message}</p>}
      </form>
    </details>
  </section>;
}
