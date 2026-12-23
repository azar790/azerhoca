const groups = [
  {id:'sine', name:'Sinə', zone:'chest', moves:[
    ['Sinə pressi','Sinə press aparatı','press','Oturacağı elə tənzimlə ki, tutacaqlar sinənin ortası səviyyəsində olsun.','Kürəyini dayağa söykə, ayaqlarını yerə bas.','İrəli itələ, dirsəkləri kilidləmədən yavaşca geri qayıt.'],
    ['Sinə açışı','Pec deck aparatı','fly','Tutacaqları sinə səviyyəsində saxla.','Dirsəkləri azca bük və qolları sinənin önündə birləşdir.','Çiyinləri qaldırmadan kontrollu şəkildə geri aç.']
  ]},
  {id:'qol-qabagi',name:'Qol qabağı',zone:'biceps',moves:[
    ['Qantellə qol bükmə','Qantel','curl','Dirsəklərini gövdənə yaxın saxla.','Ovuc içləri qabağa baxsın, qantelləri qaldır.','Gövdəni yelləmədən yavaşca endir.'],
    ['Kabeldə qol bükmə','Aşağı tros və düz tutacaq','cableCurl','Trosu ən aşağı mövqeyə qoy və tutacağı altdan tut.','Dirsəkləri yanlarında saxlayıb tutacağı qaldır.','Biləkləri düz saxla və tutacağı yavaş endir.']
  ]},
  {id:'qol-arxasi',name:'Qol arxası',zone:'triceps',moves:[
    ['Trosu aşağı itələmə','Yuxarı tros və kəndir','pushdown','Dirsəkləri gövdənə yaxın, çiyinləri rahat saxla.','Kəndiri aşağı itələyib qolları düzəlt.','Dirsəkləri yerindən oynatmadan yavaşca geri qayıt.'],
    ['Baş üzərindən qol açma','Bir qantel','extension','Qanteli iki əllə baş üzərində tut, qabırğaları irəli çıxarma.','Dirsəkləri yuxarı yönəldib qanteli başın arxasına kontrollu endir.','Üst qolları sabit saxlayıb dirsəkləri aç.']
  ]},
  {id:'ciyin',name:'Çiyin',zone:'shoulders',moves:[
    ['Çiyin pressi','Çiyin press aparatı','overhead','Oturacağı elə qur ki, tutacaqlar çiyin hündürlüyünə yaxın olsun.','Kürəyi dayağa söykə və tutacaqları yuxarı itələ.','Belini həddən artıq əymədən, çəkini yavaş endir.'],
    ['Qolları yana qaldırma','Qantel','raise','Qantelləri yanlarında, dirsəkləri azca bükülü saxla.','Qolları bir az qabağa yönəldib çiyin hündürlüyünə qədər qaldır.','Çiyinləri qulağa çəkmədən qantelləri yavaş endir.']
  ]},
  {id:'kurek',name:'Kürək',zone:'back',moves:[
    ['Yuxarı trosu sinəyə çəkmə','Lat pulldown aparatı','pulldown','Bud dayağını tənzimlə və çubuğu çiyin enindən bir az geniş tut.','Dirsəkləri aşağı çəkərək çubuğu sinənin yuxarı hissəsinə gətir.','Gövdəni yelləmədən çubuğu yavaşca yuxarı burax.'],
    ['Oturaraq trosu çəkmə','Seated row aparatı','row','Ayaqları dayağa qoy, dizləri azca bük və kürəyi neytral saxla.','Dirsəkləri arxaya aparıb tutacağı qarnına doğru çək.','Gövdəni yelləmədən qolları yavaşca uzat.']
  ]},
  {id:'ayaq',name:'Ayaq',zone:'legs',moves:[
    ['Ayaq pressi','Leg press aparatı','legPress','Ayaqları platformaya təxminən çiyin enində qoy.','Dizləri ayaq barmaqları istiqamətində bük. Çanaq oturacaqdan qalxana qədər enmə.','Platformanı ayağın bütün səthi ilə itələ, dizləri kilidləmə.'],
    ['Oturaraq diz açma','Leg extension aparatı','legExtension','Dizlərini aparatın dönmə oxuna, yastığı topuqların üstünə uyğunlaşdır.','Kürəyini dayağa söykə və ayaqlarını kontrollu qaldır.','Çəkini yavaş endir, yellənmə.'],
    ['Oturaraq diz bükmə','Seated leg curl aparatı','legCurl','Dizlərini dönmə oxuna uyğunlaşdır və bud dayağını bərkit.','Dabanlarını aşağı və oturacağa doğru çək.','Çanağı sabit saxla və ayaqları yavaşca qabağa qaytar.']
  ]}
];

const line = (points, color, width) => `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
const figure = (body, viewBox = '0 0 120 100') => `<svg viewBox="${viewBox}" aria-hidden="true">${body}</svg>`;
const musclePaths = {
  chest:['48,29 58,34','72,29 62,34'],
  biceps:['42,33 36,45','78,33 84,45'],
  triceps:['42,33 36,45','78,33 84,45'],
  shoulders:['45,26 42,34','75,26 78,34'],
  back:['49,29 55,45','71,29 65,45'],
  legs:['54,59 49,74','66,59 71,74','49,75 48,88','71,75 72,88']
};
function anatomy(zone) {
  const body = '<circle cx="60" cy="14" r="8" fill="#829275"/><path d="M46 23h28l-5 20 2 11-5 8H54l-5-8 2-11z" fill="#829275"/>';
  const limbs = ['45,28 36,47 31,62','75,28 84,47 89,62','54,56 49,74 48,91','66,56 71,74 72,91'];
  const isRear = ['back','triceps'].includes(zone);
  const detail = isRear ? line('60,25 60,52','#465440',2) : '<path d="M53 14h2m10 0h2" stroke="#465440" stroke-width="1.5"/>';
  return figure(body + limbs.map(p => line(p,'#829275',8)).join('') + detail + musclePaths[zone].map(p => line(p,'#cbff63',5)).join(''));
}

const seated = ['40,30 44,58','44,58 67,59 68,84 77,84'];
const standing = ['46,24 44,58','44,58 44,83 54,83'];
const poses = {
  press: {base:seated, machine:'31,28 36,63 68,63', arms:['40,31 47,49 58,35','40,31 59,37 78,36']},
  fly: {front:true,base:['60,31 60,60','60,60 49,70 49,86','60,60 71,70 71,86'],machine:'32,77 32,38 88,38 88,77',arms:['56,33 39,39 29,33|64,33 81,39 91,33','56,33 47,39 57,42|64,33 73,39 63,42']},
  curl: {base:standing,arms:['46,27 51,48 54,69','46,27 51,48 61,29']},
  cableCurl: {base:standing,cable:'94,20 94,86',anchor:'94,86',arms:['46,27 51,48 57,65','46,27 51,48 63,31']},
  pushdown: {base:standing,cable:'94,17 94,85',anchor:'94,17',arms:['46,27 53,48 73,46','46,27 53,48 58,69']},
  extension: {base:standing,arms:['46,27 51,10 31,22','46,27 50,11 48,2']},
  overhead: {base:seated,machine:'32,30 35,64 68,64',arms:['40,31 51,40 58,25','40,31 46,18 51,4']},
  raise: {front:true,base:['60,31 60,61','60,61 48,85','60,61 72,85'],arms:['56,31 48,50 46,66|64,31 72,50 74,66','56,31 41,37 21,39|64,31 79,37 99,39']},
  pulldown: {base:seated,cable:'94,4 58,4 58,0',anchor:'58,4',arms:['40,31 47,19 58,9','40,31 43,49 58,32']},
  row: {base:['39,32 43,59','43,59 60,65 81,75 87,65'],cable:'101,37 101,85',anchor:'101,48',arms:['39,32 59,39 79,45','39,32 30,47 52,49']},
  legPress: {base:['36,42 48,66'],machine:'27,38 47,73 62,73',legs:['48,66 59,40 81,46 86,33','48,66 69,53 92,38 97,25'],arms:['36,43 39,58 53,62','36,43 39,58 53,62']},
  legExtension: {base:['40,30 44,58'],machine:'32,29 37,63 69,63',legs:['44,58 68,59 68,82 78,82','44,58 68,59 89,61 93,55'],arms:['40,32 42,47 52,57','40,32 42,47 52,57']},
  legCurl: {base:['40,30 44,58'],machine:'32,29 37,63 69,63',legs:['44,58 68,59 89,61 93,55','44,58 68,59 60,80 71,84'],arms:['40,32 42,47 52,57','40,32 42,47 52,57']}
};

function diagram(id, step) {
  const pose = poses[id];
  const [x,y] = pose.base[0].split(' ')[0].split(',').map(Number);
  const arms = pose.arms[step].split('|');
  const grip = arms[0].split(' ').at(-1);
  const [gx, gy] = grip.split(',').map(Number);
  let gear = pose.machine ? line(pose.machine,'#596552',5) : '';
  if (pose.cable) gear += line(pose.cable,'#596552',4) + line(pose.anchor + ' ' + grip,'#a5b69d',2);
  if (['curl','raise','extension'].includes(id)) {
    gear += arms.map(arm => {
      const [ax,ay] = arm.split(' ').at(-1).split(',').map(Number);
      return line(`${ax-5},${ay} ${ax+5},${ay}`,'#f3f5eb',5);
    }).join('');
  }
  if (id === 'legPress') gear += step ? line('86,43 100,17','#77856e',5) : line('75,54 90,26','#77856e',5);
  if (id === 'legExtension' || id === 'legCurl') {
    const [lx,ly] = pose.legs[step].split(' ')[2].split(',').map(Number);
    gear += `<circle cx="${lx + (id === 'legCurl' ? 0 : 4)}" cy="${ly + (id === 'legCurl' ? 4 : 0)}" r="4" fill="#77856e"/>`;
  }
  const center = pose.front ? x : x + 1;
  return figure(gear + `<circle cx="${center}" cy="${y-12}" r="7" fill="#a6b29f"/>` +
    pose.base.map(p => line(p,'#a6b29f',6)).join('') +
    arms.map(p => line(p,pose.legs ? '#a6b29f' : '#cbff63',5)).join('') +
    (pose.legs ? line(pose.legs[step],'#cbff63',6) : '') +
    (pose.cable ? `<circle cx="${gx}" cy="${gy}" r="3" fill="#f3f5eb"/>` : ''), '0 -8 120 108');
}

const app = document.querySelector('#app');
function render() {
  const group = groups.find(item => '#' + item.id === location.hash);
  if (!group) {
    app.innerHTML = `<h1>Əzələni seç</h1><div class="grid">${groups.map(item =>
      `<button class="tile" type="button" data-group="${item.id}">${anatomy(item.zone)}<strong>${item.name}</strong><small>${item.moves.length} hərəkət →</small></button>`
    ).join('')}</div>`;
    return;
  }
  app.innerHTML = `<button class="back" type="button">← Əzələ qrupları</button><h1 tabindex="-1">${group.name}</h1>` + group.moves.map(
    ([name, equipment, id, ...cues], index) => `<article class="exercise"><span class="dose" aria-label="3 set, 12 təkrar">3 × 12</span>
    <span class="label">Hərəkət ${index + 1}</span><h2>${name}</h2><span class="muted">${equipment}</span>
    <div class="poses"><figure>${diagram(id,0)}<figcaption>Başlanğıc</figcaption></figure><figure>${diagram(id,1)}<figcaption>Son vəziyyət</figcaption></figure></div>
    <details><summary>Düzgün icra</summary><ul>${cues.map(cue => `<li>${cue}</li>`).join('')}</ul></details></article>`
  ).join('');
}

let lastGroup = '';
app.addEventListener('click', event => {
  const groupButton = event.target.closest('[data-group]');
  if (groupButton) {
    lastGroup = groupButton.dataset.group;
    location.hash = lastGroup;
  } else if (event.target.closest('.back')) {
    location.hash = '';
  }
});
window.addEventListener('hashchange', () => {
  render();
  window.scrollTo(0,0);
  const target = app.querySelector('h1[tabindex]') || app.querySelector(`[data-group="${lastGroup}"]`);
  target?.focus({preventScroll:true});
});
render();
