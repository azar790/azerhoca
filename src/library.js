import {catalog as original} from './catalog.js';
import imported from './library-data.json';

const attributions = {
  offline:{name:'Free Exercise Dataset',url:'https://github.com/yuhonas/free-exercise-db',license:'Unlicense',licenseUrl:'https://github.com/yuhonas/free-exercise-db/blob/main/LICENSE'},
  fork:{name:'Free Exercise DB with Videos',url:'https://github.com/michael-lemarec/free-exercise-db-api',license:'MIT',licenseUrl:'https://github.com/michael-lemarec/free-exercise-db-api/blob/main/LICENSE',author:'Amiinwani və layihə müəllifləri'},
};
const credits = attribution => Object.fromEntries(Object.entries(attribution ?? {}).map(([key,value])=>[key,attributions[value] ?? value]));
const coachingCache = new Map();
export async function getCoaching(move) {
  const {coachingBucket,id}=move;
  if (coachingBucket===undefined) return null;
  if (!coachingCache.has(coachingBucket)) {
    coachingCache.set(coachingBucket,fetch('/library-coaching/'+coachingBucket+'.json').then(response=>{
      if(!response.ok) throw Error('Exercise coaching request failed');
      return response.json();
    }).catch(error=>{coachingCache.delete(coachingBucket);throw error;}));
  }
  return (await coachingCache.get(coachingBucket))[id] ?? null;
}

export const equipmentLabels = {
  dumbbell:'Qantel', barbell:'Ştanq', ez:'EZ ştanq', smith:'Smith aparatı', cable:'Tros',
  machine:'Trenajor', kettlebell:'Girya', bodyweight:'Bədən çəkisi', band:'Rezin lent',
  cardio:'Kardio avadanlığı', other:'Digər avadanlıq',
};
export const muscleLabels = {
  chest:'Sinə', back:'Kürək', shoulders:'Çiyin', biceps:'Biseps', triceps:'Triseps',
  forearms:'Ön qol', quadriceps:'Budun önü', hamstrings:'Budun arxası',
  glutes:'Omba', calves:'Baldır', abs:'Qarın', traps:'Trapesiya',
  full:'Bütün bədən', adductors:'Budun içi', abductors:'Budun yanı', neck:'Boyun',
};
export const categoryLabels = {
  strength:'Güc', cardio:'Kardio', stretching:'Dartınma', mobility:'Hərəkətlilik',
  power:'Partlayıcı güc',
};
const groupDetails = {
  chest:['sine','Sinə','chest'], biceps:['qol-qabagi','Qol qabağı','biceps'], triceps:['qol-arxasi','Qol arxası','triceps'],
  shoulders:['ciyin','Çiyin','shoulders'], back:['kurek','Kürək','back'],
  legs:['ayaq','Ayaq','legs'], forearms:['on-qol','Ön qol','biceps'], glutes:['omba','Omba','legs'],
  abs:['qarin','Qarın','chest'], traps:['trapesiya','Trapesiya','back'], full:['butun-beden','Bütün bədən',''],
  cardio:['kardio','Kardio',''], stretching:['dartinma','Dartınma',''], mobility:['hereketlilik','Hərəkətlilik',''],
};

export const names = {
  press:'Seated Machine Chest Press', fly:'Pec Deck Fly', 'sine-0':'Incline Machine Chest Press',
  'sine-1':'Standing Cable Chest Fly', 'sine-2':'Dumbbell Bench Press',
  'sine-3':'Incline Dumbbell Bench Press', 'sine-4':'Barbell Bench Press',
  curl:'Dumbbell Biceps Curl', cableCurl:'Standing Straight-Bar Cable Biceps Curl',
  'qol-qabagi-0':'Machine Preacher Curl', 'qol-qabagi-1':'Single-Arm Cable Biceps Curl',
  'qol-qabagi-2':'Dumbbell Hammer Curl', 'qol-qabagi-3':'EZ Bar Biceps Curl',
  'qol-qabagi-4':'Incline Dumbbell Biceps Curl', pushdown:'Cable Rope Triceps Pushdown',
  extension:'Dumbbell Overhead Triceps Extension', 'qol-arxasi-0':'Seated Machine Dip',
  'qol-arxasi-1':'Cable Rope Overhead Triceps Extension', 'qol-arxasi-2':'Lying Dumbbell Triceps Extension',
  'qol-arxasi-3':'Dumbbell Triceps Kickback', 'qol-arxasi-4':'Close-Grip Barbell Bench Press',
  overhead:'Machine Shoulder Press', raise:'Dumbbell Lateral Raise', 'ciyin-0':'Reverse Pec Deck Fly',
  'ciyin-1':'Single-Arm Cable Lateral Raise', 'ciyin-2':'Seated Dumbbell Shoulder Press',
  'ciyin-3':'Bent-Over Dumbbell Reverse Fly', 'ciyin-4':'Standing Barbell Overhead Press',
  pulldown:'Wide-Grip Lat Pulldown', row:'Seated Cable Row',
  'kurek-0':'Chest-Supported Machine Row', 'kurek-1':'Machine-Assisted Pull-Up',
  'kurek-2':'One-Arm Dumbbell Row', 'kurek-3':'Chest-Supported Dumbbell Row',
  'kurek-4':'Barbell Bent-Over Row', legPress:'Leg Press', legExtension:'Seated Leg Extension',
  legCurl:'Seated Leg Curl', 'ayaq-0':'Machine Hack Squat', 'ayaq-1':'Seated Machine Calf Raise',
  'ayaq-2':'Dumbbell Goblet Squat', 'ayaq-3':'Dumbbell Romanian Deadlift',
  'ayaq-4':'Dumbbell Reverse Lunge', 'ayaq-5':'Standing Dumbbell Calf Raise',
};

const apparatus = move => {
  if (move.type==='machine') return move.id==='pulldown' || move.id==='row' || /tros/i.test(move.equipment) ? 'cable' : 'machine';
  if (/^ez/i.test(move.equipment)) return 'ez';
  return /ştanq/i.test(move.equipment) ? 'barbell' : 'dumbbell';
};
const groupsById = new Map(Object.values(groupDetails).map(([id,name,zone]) => [id,{id,name,zone,moves:[]}]));
const seed = new Map();
const legMuscles = {
  legPress:['quadriceps','glutes'],legExtension:['quadriceps'],legCurl:['hamstrings'],
  'ayaq-0':['quadriceps','glutes'],'ayaq-1':['calves'],'ayaq-2':['quadriceps','glutes'],
  'ayaq-3':['hamstrings','glutes'],'ayaq-4':['quadriceps','glutes'],'ayaq-5':['calves'],
};
const seedSecondary = {
  press:['triceps','shoulders'],fly:['shoulders'], 'sine-0':['shoulders','triceps'], 'sine-2':['triceps','shoulders'],
  'sine-3':['triceps','shoulders'], 'sine-4':['triceps','shoulders'],
  curl:['forearms'],cableCurl:['forearms'],'qol-qabagi-2':['forearms'],'qol-qabagi-3':['forearms'],
  overhead:['triceps'],'ciyin-2':['triceps'],'ciyin-4':['triceps'],'ciyin-3':['back'],
  pulldown:['biceps'],row:['biceps','traps'],'kurek-0':['biceps','traps'],'kurek-1':['biceps'],
  'kurek-2':['biceps'],'kurek-3':['biceps','traps'],'kurek-4':['biceps','traps'],
  legPress:['hamstrings','calves'],'ayaq-0':['hamstrings'],'ayaq-3':['back'],
};
for (const group of original) {
  for (const move of group.moves) {
    const entry = {
      ...move, english:names[move.id], equipmentKey:apparatus(move), category:'strength',
      primary:legMuscles[move.id] ?? [({sine:'chest',kurek:'back',ciyin:'shoulders','qol-qabagi':'biceps','qol-arxasi':'triceps'})[group.id]],
      secondary:seedSecondary[move.id] ?? [], zone:group.zone, groupId:group.id, photo:'/exercises/'+move.id+'.webp',
    };
    seed.set(entry.id,entry);
    groupsById.get(group.id).moves.push(entry);
  }
}
for (const record of imported) {
  if (record.match) {
    const move = seed.get(record.match);
    if (move) {
      move.secondary = [...new Set([...move.secondary,...record.secondary])].filter(key=>!move.primary.includes(key));
      move.coachingBucket ??= record.coachingBucket;
      move.coachingAz ??= record.coachingAz;
      move.dataAttribution ??= credits(record.attribution);
    }
  } else {
    const group = groupsById.get(groupDetails[record.group]?.[0] ?? 'butun-beden');
    group.moves.push({
      ...record, type:['machine','smith','cable','cardio'].includes(record.equipmentKey) ? 'machine' : 'free',
      equipment:equipmentLabels[record.equipmentKey], zone:group.zone, groupId:group.id,
      steps:[], dataAttribution:credits(record.attribution),
    });
  }
}

export const libraryGroups = [...groupsById.values()].filter(group => group.moves.length);
export const libraryMoves = libraryGroups.flatMap(group => group.moves);
export const searchable = value => value.toLowerCase().normalize('NFKD').replace(/\p{Mark}/gu,'').replaceAll('ı','i').replaceAll('ə','e');
