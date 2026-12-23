import {mkdir,readFile,writeFile} from 'node:fs/promises';

const [offlinePath,forkPath,editionPath,reviewedPath] = process.argv.slice(2);
if (!offlinePath || !forkPath) throw Error('Pass the Free Exercise Dataset JSON, the Free Exercise DB with Videos JSON, and optionally the reviewed editions and additional source records JSON.');
const read = async path => JSON.parse(await readFile(path,'utf8'));
const offline = await read(offlinePath);
const fork = await read(forkPath);
const editions = editionPath ? await read(editionPath) : {};
const offlineSource = {name:'Free Exercise Dataset',url:'https://github.com/yuhonas/free-exercise-db',license:'Unlicense',licenseUrl:'https://github.com/yuhonas/free-exercise-db/blob/main/LICENSE'};
const forkSource = {name:'Free Exercise DB with Videos',url:'https://github.com/michael-lemarec/free-exercise-db-api',license:'MIT',licenseUrl:'https://github.com/michael-lemarec/free-exercise-db-api/blob/main/LICENSE',author:'Amiinwani və layihə müəllifləri'};
const normalize = value => String(value ?? '').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g,' ').trim();
const muscle = value => {
  const s = normalize(value);
  if (/pectoral|chest/.test(s)) return 'chest';
  if (/delt|shoulder/.test(s)) return 'shoulders';
  if (/biceps femoris|hamstring/.test(s)) return 'hamstrings';
  if (/biceps|brachialis/.test(s)) return 'biceps';
  if (/triceps/.test(s)) return 'triceps';
  if (/forearm|wrist/.test(s)) return 'forearms';
  if (/lat(s|issimus)|back|spine|erector|rhomboid/.test(s)) return 'back';
  if (/quadriceps|quads/.test(s)) return 'quadriceps';
  if (/glute/.test(s)) return 'glutes';
  if (/calf|calves|soleus|gastrocnemius/.test(s)) return 'calves';
  if (/abdominal|oblique|rectus|^abs$|hip flexor/.test(s)) return 'abs';
  if (/traps|trapezius/.test(s)) return 'traps';
  if (/abductor/.test(s)) return 'abductors';
  if (/adductor/.test(s)) return 'adductors';
  if (/neck|sternocleido/.test(s)) return 'neck';
  return 'full';
};
const equipment = value => {
  const s = normalize(value);
  if (/smith/.test(s)) return 'smith';
  if (/dumbbell/.test(s)) return 'dumbbell';
  if (/^e z|^ez/.test(s)) return 'ez';
  if (/barbell/.test(s)) return 'barbell';
  if (/cable/.test(s)) return 'cable';
  if (/machine/.test(s)) return 'machine';
  if (/kettlebell/.test(s)) return 'kettlebell';
  if (/band/.test(s)) return 'band';
  if (/body/.test(s)) return 'bodyweight';
  return 'other';
};
const titleRules = [
  [/^(barbell|dumbbell|kettlebell) (front|back|incline|decline|seated|standing)?\s*(bench press|biceps curl|shoulder press|squat|front raise|lateral raise|row|curl|deadlift|lunge|shrug|fly)$/, (m) => {
    const gear={barbell:'Ştanqla',dumbbell:'Qantellə',kettlebell:'Girya ilə'};
    const posture={front:'ön ',back:'arxa ',incline:'maili skamyada ',decline:'enişli skamyada ',seated:'oturaraq ',standing:'ayaqüstə '};
    const action={'bench press':'sinə pressi','biceps curl':'biseps bükməsi','shoulder press':'çiyin pressi',squat:'çömbəlmə','front raise':'qolu önə qaldırma','lateral raise':'qolu yana qaldırma',row:'kürəyə çəkmə',curl:'qol bükmə',deadlift:'dartma',lunge:'addımlı çömbəlmə',shrug:'çiyin qaldırma',fly:'qol açışı'};
    return gear[m[1]]+' '+(posture[m[2]] ?? '')+action[m[3]];
  }],
  [/^(dumbbell|barbell|kettlebell) (goblet squat|sumo squat|reverse lunge|romanian deadlift|calf raise)$/,m=>({dumbbell:'Qantellə ',barbell:'Ştanqla ',kettlebell:'Girya ilə '})[m[1]]+({'goblet squat':'sinə önündə çəki ilə çömbəlmə','sumo squat':'geniş duruşla çömbəlmə','reverse lunge':'geriyə addımlı çömbəlmə','romanian deadlift':'Rumın dartması','calf raise':'baldır qaldırma'})[m[2]]],
];
const specificTitles = {'barbell back squat':'Ştanqla arxa çömbəlmə','kettlebell farmer walk':'Girya ilə yüklü yeriş','jump rope':'İplə tullanma','walking':'Yeriş','running treadmill':'Qaçış aparatında qaçış','pull ups':'Turnikdə dartınma','push ups':'Qollarla yerdən təkan','plank':'Plank','side plank':'Yan plank','cat cow stretch':'Pişik-inək dartınması','neck stretch':'Boyun dartınması','hip flexor stretch':'Bud bükücülərinin dartınması','standing calf raise':'Ayaqüstə baldır qaldırma','bent over barbell row':'Əyilərək ştanq çəkməsi'};
function localized(name) {
  const key=normalize(name);
  if (specificTitles[key]) return specificTitles[key];
  for(const [rule,translate] of titleRules) {
    const match=key.match(rule);
    if(match) return translate(match);
  }
  return null;
}
const mapped = {
  'seated machine chest press':'press','machine chest press':'press','leverage chest press':'press','pec deck fly':'fly','butterfly':'fly',
  'lever incline hammer chest press':'sine-0','leverage incline chest press':'sine-0','standing cable chest fly':'sine-1','cable standing fly':'sine-1','cable crossover':'sine-1',
  'dumbbell bench press':'sine-2','incline dumbbell bench press':'sine-3','dumbbell incline bench press':'sine-3',
  'barbell bench press':'sine-4','barbell bench press medium grip':'sine-4','dumbbell biceps curl':'curl',
  'standing biceps cable curl':'cableCurl','machine preacher curls':'qol-qabagi-0','machine bicep curl':'qol-qabagi-0',
  'lever preacher curl':'qol-qabagi-0','cable one arm curl':'qol-qabagi-1','standing one arm cable curl':'qol-qabagi-1',
  'hammer curls':'qol-qabagi-2','ez bar biceps curl':'qol-qabagi-3','ez bar curl':'qol-qabagi-3',
  'incline dumbbell curl':'qol-qabagi-4','dumbbell incline biceps curl':'qol-qabagi-4','dumbbell incline curl':'qol-qabagi-4',
  'cable rope triceps pushdown':'pushdown','triceps pushdown rope attachment':'pushdown',
  'dip machine':'qol-arxasi-0','lever seated dip':'qol-arxasi-0','cable rope overhead triceps extension':'qol-arxasi-1',
  'dumbbell lying triceps extension':'qol-arxasi-2','dumbbell kickback':'qol-arxasi-3','tricep dumbbell kickback':'qol-arxasi-3',
  'close grip barbell bench press':'qol-arxasi-4','barbell close grip bench press':'qol-arxasi-4',
  'dumbbell lateral raise':'raise','side lateral raise':'raise','lever seated reverse fly':'ciyin-0','reverse machine flyes':'ciyin-0',
  'cable one arm lateral raise':'ciyin-1','seated dumbbell shoulder press':'ciyin-2','dumbbell shoulder press':'ciyin-2',
  'military press':'ciyin-4','standing military press':'ciyin-4','wide grip cable lat pulldown':'pulldown',
  'wide grip lat pulldown':'pulldown','seated cable rows':'row','seated cable row v grip':'row',
  'one arm dumbbell row':'kurek-2','dumbbell incline row':'kurek-3','dumbbell hammer grip incline bench row':'kurek-3',
  'bent over barbell row':'kurek-4','lever horizontal leg press':'legPress','leg press':'legPress',
  'leg extensions':'legExtension','lever leg extension':'legExtension','seated leg curl':'legCurl','lever seated leg curl':'legCurl',
  'sled hack squat':'ayaq-0','hack squat':'ayaq-0','lever seated calf raise':'ayaq-1','seated calf raise':'ayaq-1',
  'goblet squat':'ayaq-2','dumbbell goblet squat':'ayaq-2','dumbbell rear lunge':'ayaq-4',
  'dumbbell standing calf raise':'ayaq-5','standing dumbbell calf raise':'ayaq-5',
};
const textArray = value => Array.isArray(value) ? [...new Set(value.filter(x=>typeof x==='string'&&x.trim()).map(x=>x.trim()))] : [];
const added=new Map();
let invalid=0,duplicates=0,originalMatches=0;
function ingest(row, isFork) {
  if (!row || typeof row.id!=='string' || typeof row.name!=='string' || !row.name.trim()) {invalid++;return;}
  const english=row.name.trim();
  const category = row.category==='cardio'||row.bodyPart==='cardio' ? 'cardio'
    : row.category==='stretching'||/stretch/.test(normalize(english)) ? 'stretching'
    : /mobility/.test(normalize(english)) ? 'mobility' : row.category==='plyometrics' ? 'power' : 'strength';
  const base=normalize(english);
  const equipmentKey=category==='cardio' && /treadmill|bike|elliptical|rower|ergometer/.test(base) ? 'cardio'
    : /smith machine|^smith /.test(base) ? 'smith' : /^band assisted/.test(base) ? 'band' : equipment(row.equipment);
  const match=mapped[base];
  const primary=[...new Set((isFork?[row.target]:row.primaryMuscles??[]).map(muscle))];
  const secondary=[...new Set((row.secondaryMuscles??[]).map(muscle))].filter(x=>!primary.includes(x));
  const group = category==='cardio'||category==='stretching'||category==='mobility' ? category
    : ['quadriceps','hamstrings','calves','adductors','abductors'].includes(primary[0]) ? 'legs' : primary[0] ?? 'full';
  const key=match ? 'existing:'+match : base+'|'+equipmentKey;
  const edition=editions[key] ?? {};
  const steps=textArray(isFork ? row.steps : row.instructions);
  const path=(!isFork && row.images?.[0]) || '';
  const photo=typeof path==='string' && /^[\w./(), -]+\.(jpg|png|webp)$/i.test(path) && !path.includes('..')
    ? 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/'+path.split('/').map(encodeURIComponent).join('/') : null;
  const coaching={
    steps, cues:textArray(row.formCues), mistakes:textArray(row.commonMistakes),
    breathing:typeof row.breathing==='string'?row.breathing:null,
  };
  const prior=added.get(key);
  if (prior) {
    duplicates++;
    prior.secondary=[...new Set([...prior.secondary,...secondary])];
    if(isFork) {
      prior.coaching={...coaching,steps:coaching.steps.length?coaching.steps:prior.coaching.steps};
      prior.attribution.fitness=forkSource;
    } else if (photo && !prior.photo) {
      prior.photo=photo;
      prior.attribution.photo=offlineSource;
    }
    return;
  }
  if (match) originalMatches++;
  const az=edition.name ?? localized(english);
  added.set(key,{
    id:match ?? 'import-'+base.replaceAll(' ','-')+'-'+equipmentKey,
    ...(match?{match}:{}), english, name:az??english, nameAz:az??null, equipmentKey,
    category, group, primary:primary.length?primary:['full'],secondary,
    aliases:textArray(row.aliases), difficulty:row.level??row.difficulty??null,
    photo, coaching, coachingAz:edition.coaching??null,
    attribution:{fitness:isFork?forkSource:offlineSource,photo:photo?offlineSource:null},
  });
}
offline.forEach(row=>ingest(row,false));
fork.forEach(row=>ingest(row,true));
if (reviewedPath) {
  for (const record of await read(reviewedPath)) {
    const key=normalize(record.english)+'|'+record.equipmentKey;
    if (!record.id || !record.english || !record.coachingAz?.steps?.length) {invalid++;continue;}
    if (added.has(key)) {duplicates++;continue;}
    added.set(key,record);
  }
}
const rows=[...added.values()];
const coaches = new Map();
for (const row of rows) {
  if (row.coaching?.steps?.length || row.coaching?.cues?.length || row.coaching?.breathing) {
    const bucket = [...row.id].reduce((sum,char)=>(sum*31+char.charCodeAt(0))>>>0,0) % 24;
    const bucketRows = coaches.get(bucket) ?? {};
    bucketRows[row.id] = row.coaching;
    coaches.set(bucket,bucketRows);
    row.coachingBucket=bucket;
  }
  delete row.coaching;
  if (row.attribution?.fitness?.name === offlineSource.name) row.attribution.fitness='offline';
  if (row.attribution?.fitness?.name === forkSource.name) row.attribution.fitness='fork';
  if (row.attribution?.photo?.name === offlineSource.name) row.attribution.photo='offline';
}
await mkdir('public/library-coaching',{recursive:true});
await Promise.all([...coaches].map(([chunk,details])=>writeFile('public/library-coaching/'+chunk+'.json',JSON.stringify(details)+'\n')));
await writeFile('src/library-data.json',JSON.stringify(rows)+'\n');
const report={offlineRows:offline.length,forkRows:fork.length,identicalForkRowsExcluded:fork.length*2,mergedDuplicates:duplicates,invalidRecords:invalid,mergedIntoExisting:originalMatches,newExercises:rows.length-originalMatches,totalExercises:44+rows.length-originalMatches,translatedImportedNames:rows.filter(x=>x.nameAz&&!x.match).length};
await writeFile('src/library-report.json',JSON.stringify(report,null,2)+'\n');
console.log(report);
