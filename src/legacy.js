const groups = [
  {id:'sine', name:'Sinə', zone:'chest', moves:[
    ['Sinə pressi','Sinə press aparatı','press','Oturacağı elə tənzimlə ki, tutacaqlar sinənin ortası səviyyəsində olsun.','Kürəyini dayağa söykə, ayaqlarını yerə bas.','İrəli itələ, dirsəkləri kilidləmədən yavaşca geri qayıt.'],
    ['Sinə açışı','Pec deck aparatı','fly','Tutacaqları sinə səviyyəsində saxla.','Dirsəkləri azca bük və qolları sinənin önündə birləşdir.','Çiyinləri qaldırmadan kontrollu şəkildə geri aç.']
  ]},
  {id:'qol-qabagi',name:'Qol qabağı',zone:'biceps',moves:[
    ['Qantellə qol bükmə','Qantel','curl','Dirsəklərini gövdənə yaxın saxla.','Ovuc içləri qabağa baxsın, qantelləri qaldır.','Gövdəni yelləmədən yavaşca endir.'],
    ['Kabeldə qol bükmə','Aşağı tros və düz tutacaq','cableCurl','Trosu ən aşağı mövqeyə qoy. Düz çubuğu iki əllə, ovuclar yuxarı baxacaq şəkildə tut.','Dirsəkləri yanlarında saxlayıb tutacağı qaldır.','Biləkləri düz saxla və tutacağı yavaş endir.']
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

export {groups, anatomy};
