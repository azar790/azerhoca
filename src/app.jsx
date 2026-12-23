import React, {useEffect, useRef, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {catalog} from './catalog.js';
import {anatomy} from './legacy.js';
import {formDetails} from './form.js';
import videos from './videos.json';
import youtube from './youtube.json';
import demonstrations from './demonstrations.json';
import photoSources from './photo-sources.json';
import './style.css';

const types = {all:'Hamısı', machine:'Aparat', free:'Sərbəst çəki'};
const groupColors = ['peach','blue','lavender','mint','amber','rose'];
const moves = new Map(catalog.flatMap(group => group.moves.map(move => [move.id, {...move, zone:group.zone}])));
const icons = {
  logo:'M3 10v4m4-8v12m10-12v12m4-8v4M7 12h10',
  library:'M4 5h6v6H4z M14 5h6v6h-6z M4 15h6v6H4z M14 15h6v6h-6z',
  list:'M9 6h11M9 12h11M9 18h11M4 6h.01M4 12h.01M4 18h.01',
  arrow:'M5 12h14m-6-6 6 6-6 6',
  machine:'M4 20V4h16v16M4 15h16M9 7h6v5H9z',
  free:'M3 10v4m4-8v12m10-12v12m4-8v4M7 12h10',
  plus:'M12 5v14M5 12h14',
  close:'m6 6 12 12M18 6 6 18',
  check:'m5 12 4 4L19 6',
  up:'m6 15 6-6 6 6',
  down:'m6 9 6 6 6-6',
  reset:'M5 11a7 7 0 1 1 2 6M5 5v6h6',
  info:'M12 11v6m0-10h.01M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0',
};
function Icon({name, size = 20}) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={icons[name]}/></svg>;
}
function readStorage(key, fallback) {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; }
  catch { return fallback; }
}
function useSaved(key, initial) {
  const [value, setValue] = useState(() => readStorage(key, initial));
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }, [key, value]);
  return [value,setValue];
}
function Illustration({html, className = ''}) {
  return <div className={className} aria-hidden="true" dangerouslySetInnerHTML={{__html:html}}/>;
}
function YouTubeDemo({id, name, poster}) {
  const [playing,setPlaying] = useState(false);
  return <section className="mt-4">
    <h3 className="mb-2 font-extrabold">Real insanla icra</h3>
    {playing
      ? <iframe className="youtube-frame" title={name + ' — YouTube'} src={'https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1'} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
      : <button type="button" className="youtube-poster" onClick={() => setPlaying(true)} aria-label={name + ' — videonu oynat'}>
        <img src={poster} alt=""/>
        <span className="youtube-play" aria-hidden="true">▶</span>
      </button>}
    <a className="detail-link" href={'https://www.youtube.com/watch?v='+id} target="_blank" rel="noreferrer">YouTube-da aç <Icon name="arrow" size={16}/></a>
  </section>;
}

function ExerciseModal({move, selected, onToggle, onClose}) {
  const panel = useRef(null);
  const video = useRef(null);
  const [speed,setSpeed] = useState(1);
  const demo = videos[move.id];
  const external = demonstrations[move.id];
  const youtubeId = youtube[move.id];
  const poster = exercisePhoto(move.id);
  const {muscles, position} = formDetails(move.id);
  function changeSpeed(next) {
    video.current.playbackRate = next;
    setSpeed(next);
  }
  useEffect(() => {
    const dialog = panel.current;
    dialog.showModal();
    return () => { if (dialog.open) dialog.close(); };
  }, []);
  return <dialog ref={panel} onCancel={onClose} onClick={event => { if (event.target === panel.current) onClose(); }} aria-labelledby="exercise-name">
    <div className="p-5 sm:p-7">
      <div className="flex items-center justify-between gap-4">
        <span className="chip"><Icon name={move.type} size={16}/>{types[move.type]}</span>
        <button className="icon-button" onClick={onClose} aria-label="Bağla" autoFocus><Icon name="close"/></button>
      </div>
      <h2 id="exercise-name" className="mt-4 text-3xl font-black tracking-tight">{move.name}</h2>
      <div className="mt-2 flex items-center justify-between gap-3 text-sm text-muted"><span>{move.equipment}</span><span className="dose">3 × 12</span></div>
      {demo ? <section className="mt-4">
        <h3 className="mb-2 font-extrabold">Real insanla icra</h3>
        <video ref={video} className="demo-video" src={demo.url} poster={poster} controls playsInline loop muted preload="metadata" aria-label={move.name + ' videosu'}/>
        <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-2" role="group" aria-label="Oxutma sürəti">
            {[0.5,1].map(rate => <button key={rate} className="filter" aria-pressed={speed===rate} onClick={() => changeSpeed(rate)}>{rate===0.5?'0,5× Yavaş':'1× Normal'}</button>)}
          </div>
          <div className="text-xs text-muted">
            <a className="underline" href={'https://wger.de/en/exercise/'+demo.exercise+'/view/'} target="_blank" rel="noreferrer">wger · {demo.author}</a>
            {' · '}<a className="underline" href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noreferrer">CC BY-SA 4.0</a>
          </div>
        </div>
      </section> : youtubeId ? <>
        <YouTubeDemo id={youtubeId} name={move.name} poster={poster}/>
        {external && <a className="block text-sm text-muted underline" href={external.url} target="_blank" rel="noreferrer">Animasiya · {external.source}</a>}
        {photoSources[move.id] && <a className="mt-2 block text-xs text-muted underline" href={photoSources[move.id]} target="_blank" rel="noreferrer">Foto · Free Exercise DB</a>}
      </> : <section className="mt-4">
        <img src={poster} alt={move.name + ' — icra görünüşü'} className="form-photo"/>
        {external
          ? <a className="detail-link" href={external.url} target="_blank" rel="noreferrer">Hərəkətli nümayişə bax · {external.source} <Icon name="arrow" size={16}/></a>
          : <p className="mt-2 text-sm text-muted">Bu variant üçün hərəkətli nümayiş hələ əlavə edilməyib.</p>}
        {photoSources[move.id] && <a className="block text-xs text-muted underline" href={photoSources[move.id]} target="_blank" rel="noreferrer">Foto · Free Exercise DB</a>}
      </section>}
      <div className="mt-4 grid grid-cols-[74px_1fr] items-center gap-3 rounded-xl bg-[#f2efff] p-3">
        <Illustration className="form-anatomy" html={anatomy(move.zone)}/>
        <div>
          <h3 className="text-sm font-extrabold">Əsas işləyən əzələlər</h3>
          <ul className="mt-1 flex flex-wrap gap-1">{muscles.map(muscle => <li className="dose" key={muscle}>{muscle}</li>)}</ul>
        </div>
      </div>
      <div className="mt-3 rounded-xl bg-[#ffefe4] p-3 text-sm leading-relaxed"><h3 className="font-extrabold">Tutuş və bədən mövqeyi</h3>{position}</div>
      <ol className="my-5 grid gap-2">
        {move.steps.map((step,index) => <li key={step} className="flex gap-3 rounded-xl bg-[#f6f5fa] p-3 text-sm leading-relaxed"><span className="step">{index+1}</span><div><strong className="block">{['Hazırlıq','Hərəkət','Nəzarət'][index]}</strong>{step}</div></li>)}
      </ol>
      <button className="primary w-full justify-center" onClick={() => onToggle(move.id)}><Icon name={selected?'check':'plus'}/>{selected?'Plana əlavə edilib · çıxar':'Məşqimə əlavə et'}</button>
    </div>
  </dialog>;
}

function exercisePhoto(id) {
  return '/exercises/' + id + '.webp';
}

function ExerciseCard({move, selected, open, toggle}) {
  const mediaLabel = videos[move.id] || youtube[move.id] ? 'Video' : demonstrations[move.id] ? 'Nümayiş' : '';
  return <article className="exercise-card">
    <div className="flex items-start gap-3">
      <button type="button" className="exercise-photo" onClick={open} aria-label={move.name + ' — şəklə və icraya bax'}>
        <img src={exercisePhoto(move.id)} alt="" loading="lazy"/>
      </button>
      <div className="min-w-0 pt-0.5">
        <h3 className="text-lg leading-tight font-extrabold">{move.name}</h3>
        <p className="mt-1 text-sm text-muted">{move.equipment}</p>
        <div className="mt-2 flex flex-wrap items-center gap-2">
          <span className="dose">3 × 12</span>
          {mediaLabel && <span className="text-xs font-bold text-muted">▶ {mediaLabel}</span>}
        </div>
      </div>
    </div>
    <div className="mt-auto flex items-center justify-between gap-2 pt-3">
      <button className="detail-link" onClick={open}>İcraya bax <Icon name="arrow" size={16}/></button>
      <button className="icon-button" aria-label={move.name + (selected?' — plandan çıxar':' — plana əlavə et')} aria-pressed={selected} onClick={toggle}><Icon name={selected?'check':'plus'}/></button>
    </div>
  </article>;
}

function App() {
  const initial = catalog.findIndex(group => '#' + group.id === location.hash);
  const [groupIndex,setGroupIndex] = useState(Math.max(0,initial));
  const [filter,setFilter] = useState('all');
  const [page,setPage] = useState('catalog');
  const [active,setActive] = useState(null);
  const [plan,setPlan] = useSaved('azerhoca-plan',[]);
  const [sets,setSets] = useSaved('azerhoca-sets',{});
  const catalogHeading = useRef(null);
  const group = catalog[groupIndex];
  const exercises = group.moves.filter(move => filter==='all' || filter===move.type);
  const planned = plan.map(id => moves.get(id)).filter(Boolean);
  const complete = planned.reduce((total,move) => total+(sets[move.id]?.length ?? 0),0);

  useEffect(() => {
    function onHash() {
      const index = catalog.findIndex(item => '#' + item.id === location.hash);
      setGroupIndex(Math.max(0,index));
      setFilter('all');
    }
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  function chooseGroup(index) {
    setGroupIndex(index);
    setFilter('all');
    history.replaceState(null,'','#'+catalog[index].id);
    catalogHeading.current?.scrollIntoView({behavior:'smooth',block:'start'});
  }
  function showPage(next) {
    setPage(next);
    window.scrollTo({top:0});
  }
  function togglePlan(id) {
    setPlan(previous => previous.includes(id) ? previous.filter(item => item!==id) : [...previous,id]);
  }
  function moveInPlan(id, offset) {
    setPlan(previous => {
      const index = previous.indexOf(id);
      const other = index + offset;
      if (index < 0 || other < 0 || other >= previous.length) return previous;
      const next = [...previous];
      [next[index],next[other]] = [next[other],next[index]];
      return next;
    });
  }
  function toggleSet(id, number) {
    setSets(previous => {
      const done = previous[id] ?? [];
      return {...previous,[id]:done.includes(number) ? done.filter(set => set!==number) : [...done,number]};
    });
  }

  return <>
    <header className="top-bar">
      <div className="shell flex h-[68px] items-center justify-between gap-4">
        <button className="brand" onClick={() => showPage('catalog')}><span className="brand-icon"><Icon name="logo" size={23}/></span>AzerHoca<span className="brand-dot">.</span></button>
        <nav className="flex gap-1 sm:gap-2" aria-label="Əsas menyu">
          <button className="nav-button" aria-current={page==='catalog'?'page':undefined} onClick={() => showPage('catalog')}><Icon name="library" size={16}/><span>Hərəkətlər</span></button>
          <button className="nav-button" aria-current={page==='plan'?'page':undefined} onClick={() => showPage('plan')}><Icon name="list" size={17}/><span>Məşqim</span>{planned.length>0 && <span className="nav-count">{planned.length}</span>}</button>
        </nav>
      </div>
    </header>

    <main className="shell py-5 sm:py-8">
      {page==='catalog' ? <>
        <section className="hero">
          <div className="relative z-10 max-w-[600px]">
            <p className="mb-3 text-xs font-bold tracking-[.12em] uppercase text-[#ffb895]">Məşq kitabxanası</p>
            <h1 className="max-w-[10ch] text-[clamp(2.4rem,7vw,4.8rem)] leading-[.94] font-black tracking-[-.075em]">Hansı əzələni işləyirsən?</h1>
            <p className="mt-4 max-w-[31ch] text-sm text-[#e0ddeb] sm:text-base">Əzələni seç, zalındakı avadanlığa uyğun məşqini yığ.</p>
          </div>
          <Illustration className={'hero-body '+groupColors[groupIndex]} html={anatomy(group.zone)}/>
        </section>

        <section className="mt-7" aria-labelledby="muscles-heading">
          <h2 id="muscles-heading" className="section-title mb-3">Əzələ qrupları</h2>
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 sm:gap-3">
            {catalog.map((item,index) => <button key={item.id} className={'muscle '+groupColors[index]} aria-pressed={groupIndex===index} onClick={() => chooseGroup(index)}>
              <Illustration className="muscle-body" html={anatomy(item.zone)}/>
              <strong>{item.name}</strong>
            </button>)}
          </div>
        </section>

        <section className="mt-8 scroll-mt-5" ref={catalogHeading} aria-labelledby="moves-heading">
          <div className="flex items-end justify-between gap-3">
            <h2 id="moves-heading" className="section-title">{group.name} hərəkətləri</h2>
            <span className="shrink-0 text-sm font-semibold text-muted" role="status">{exercises.length} hərəkət</span>
          </div>
          <div className="my-4 flex flex-wrap gap-2" aria-label="Avadanlıq filtri">
            {Object.entries(types).map(([key,label]) => <button className="filter" key={key} aria-pressed={filter===key} onClick={() => setFilter(key)}>{key!=='all' && <Icon name={key} size={16}/>} {label}</button>)}
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {exercises.map(move => <ExerciseCard key={move.id} move={move} selected={plan.includes(move.id)} open={() => setActive(moves.get(move.id))} toggle={() => togglePlan(move.id)}/>)}
          </div>
        </section>
      </> : <section className="mx-auto max-w-[720px]">
        <div className="hero plan-hero">
          <div>
            <h1 className="text-5xl font-black tracking-[-.065em] sm:text-6xl">Məşqim</h1>
            <p className="mt-3 text-[#e0ddeb]">{planned.length} hərəkət · {complete}/{planned.length*3} set</p>
            {planned.length>0 && <progress className="mt-4 w-full max-w-72" value={complete} max={planned.length*3} aria-label="Tamamlanmış setlər"/>}
          </div>
        </div>
        {planned.length===0 ? <div className="exercise-card mt-4 items-start"><p>Məşqinə əlavə etmək üçün kitabxanadan hərəkət seç.</p><button className="primary mt-4" onClick={() => showPage('catalog')}>Hərəkət seç <Icon name="arrow"/></button></div> : <>
          <div className="my-4 flex justify-end"><button className="filter" onClick={() => setSets({})}><Icon name="reset" size={17}/> Setləri sıfırla</button></div>
          <ol className="grid gap-3">
            {planned.map((move,index) => <li key={move.id} className="exercise-card">
              <div className="flex items-start justify-between gap-2">
                <div><span className="text-xs font-bold text-muted">{index+1} / {planned.length}</span><h2 className="text-lg font-extrabold">{move.name}</h2><span className="text-sm text-muted">{move.equipment}</span></div>
                <div className="flex gap-1">
                  <button className="icon-button" disabled={index===0} aria-label="Yuxarı keçir" onClick={() => moveInPlan(move.id,-1)}><Icon name="up" size={17}/></button>
                  <button className="icon-button" disabled={index===planned.length-1} aria-label="Aşağı keçir" onClick={() => moveInPlan(move.id,1)}><Icon name="down" size={17}/></button>
                  <button className="icon-button" aria-label="Plandan çıxar" onClick={() => togglePlan(move.id)}><Icon name="close" size={17}/></button>
                </div>
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2" aria-label="Setlər">
                {[1,2,3].map(number => <button className="set-button" key={number} aria-pressed={sets[move.id]?.includes(number) ?? false} onClick={() => toggleSet(move.id,number)}>{number}. set <small>12 təkrar</small></button>)}
              </div>
              <button className="detail-link mt-3 self-start" onClick={() => setActive(move)}>İcraya bax <Icon name="arrow" size={16}/></button>
            </li>)}
          </ol>
        </>}
      </section>}
      <footer className="mt-8 flex items-start gap-2 border-t border-[#dedce8] py-5 text-sm text-muted"><Icon name="info" size={17}/> Yüngül çəki ilə başla. Ağrı hiss etsən, hərəkəti dayandır.</footer>
    </main>
    {active && <ExerciseModal key={active.id} move={active} selected={plan.includes(active.id)} onToggle={togglePlan} onClose={() => setActive(null)}/>}
  </>;
}
createRoot(document.getElementById('root')).render(<App/>);
