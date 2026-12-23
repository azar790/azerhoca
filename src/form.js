const chest = 'Böyük sinə əzələsi';
const biceps = 'Biseps';
const triceps = 'Triseps';
const lats = 'Enli kürək əzələsi';
const quads = 'Budun ön əzələləri';
const hamstrings = 'Budun arxa əzələləri';
const glutes = 'Ombanın böyük əzələsi';
const frontDelt = 'Ön deltoid';
const sideDelt = 'Yan deltoid';
const rearDelt = 'Arxa deltoid';
const chestPressGrip = 'Tutacaqları tam tut, biləkləri ön qolla eyni xəttdə saxla.';
const cableGrip = 'Tutacağı möhkəm tut, biləyi bükmə və dirsəyi nəzarətdə saxla.';
const rowGrip = 'Ovuc içləri bir-birinə baxsın. Biləkləri düz saxla və dirsəkləri arxaya apar.';
const feet = 'Ayağın bütün səthini yerə bas. Dizləri ayaq barmaqlarının istiqamətində saxla.';
const dumbbellPressGrip = 'Qantelləri baş barmaqla sarıyıb tut. Biləklər dirsəklərin üstündə qalsın.';
const entries = {
  press: [[chest], chestPressGrip],
  fly: [[chest], 'Tutacaqları eyni hündürlükdə tut. Dirsəkləri azca bük və bu bucağı saxla.'],
  'sine-0': [[chest,frontDelt], chestPressGrip],
  'sine-1': [[chest], 'Hər əlinlə bir tutacağı tut. Əllər yaxınlaşanda biləkləri içəri bükmə.'],
  'sine-2': [[chest], dumbbellPressGrip],
  'sine-3': [[chest,frontDelt], dumbbellPressGrip],
  'sine-4': [[chest,triceps], 'Ovuc içləri qabağa baxsın, baş barmaqları ştanqa dola. Biləkləri dirsəklərin üstündə saxla.'],
  curl: [[biceps], 'Ovuc içləri qabağa və yuxarı baxsın. Biləkləri bükmədən dirsəkləri yanlarında saxla.'],
  cableCurl: [[biceps], 'Çubuğu altdan, ovuclar yuxarı baxacaq şəkildə tut. Biləkləri düz saxla.'],
  'qol-qabagi-0': [[biceps], 'Tutacaqları aşağıdan tut. Dirsəklər və üst qollar dayaqdan qalxmasın.'],
  'qol-qabagi-1': [[biceps], 'Tək tutacağı altdan tut, ovucu yuxarı çevir. Dirsək yanından irəli getməsin.'],
  'qol-qabagi-2': [[biceps,'Braxialis'], 'Ovuc içləri bir-birinə baxsın və baş barmaq yuxarı qalsın.'],
  'qol-qabagi-3': [[biceps], 'EZ ştanqın bucaqlı hissəsini altdan tut. Biləyini içəri qatlama.'],
  'qol-qabagi-4': [[biceps], 'Ovuc içlərini yuxarı çevir. Çiyinləri skamyada və dirsəkləri sabit saxla.'],
  pushdown: [[triceps], 'Kəndirin hər ucunu bir əllə tut, ovuclar üz-üzə baxsın. Dirsəklər yanlarda qalsın.'],
  extension: [[triceps], 'Bir qantelin üst başlığını iki əllə altdan dəstəklə. Dirsəklər qabağa və yuxarı yönəlsin.'],
  'qol-arxasi-0': [[triceps], 'Tutacaqları baş barmaqla sarı. Dirsəkləri gövdəyə yaxın saxlayıb aşağı itələ.'],
  'qol-arxasi-1': [[triceps], 'Kəndirin uclarını ovuclar üz-üzə tut. Üst qolları hərəkət boyunca sabit saxla.'],
  'qol-arxasi-2': [[triceps], 'Ovuc içləri bir-birinə baxsın. Qantelləri endirəndə dirsəkləri yana açma.'],
  'qol-arxasi-3': [[triceps], 'Qanteli neytral tutuşla saxla. Dirsəyi gövdənin yanında sabit saxla.'],
  'qol-arxasi-4': [[triceps,chest], 'Ştanqı təxminən çiyin enində tam tut. Biləklər dirsəklərin üstündə qalsın.'],
  overhead: [[frontDelt,sideDelt], chestPressGrip],
  raise: [[sideDelt], 'Qantelləri tam tut, biləkləri düz saxla. Dirsəkləri az bük və baş barmaqları aşağı çevirmə.'],
  'ciyin-0': [[rearDelt], 'Tutacaqları bərabər hündürlükdə tut. Dirsəkləri az bük və biləkləri düz saxla.'],
  'ciyin-1': [[sideDelt], cableGrip],
  'ciyin-2': [[frontDelt,sideDelt], dumbbellPressGrip],
  'ciyin-3': [[rearDelt], 'Qantelləri tam tut, dirsəklər az bükülü qalsın. Qolları çəkini yelləmədən yana aç.'],
  'ciyin-4': [[frontDelt,triceps], 'Çubuğu çiyindən azca geniş tam tut. Biləkləri ön qolun üstündə saxla.'],
  pulldown: [[lats], 'Çubuğu yuxarıdan, çiyindən bir qədər geniş tut. Dirsəkləri aşağı və yana çək.'],
  row: [[lats,'Kürəyin orta hissəsi'], rowGrip],
  'kurek-0': [[lats,'Kürəyin orta hissəsi'], rowGrip],
  'kurek-1': [[lats,biceps], 'Tutacaqları baş barmaqlarınla sarı. Hər iki əllə eyni tutuş seç və dirsəkləri aşağı çək.'],
  'kurek-2': [[lats], 'Qanteli neytral tutuşla saxla. Dirsəyi ombaya çək, biləyi düz tut.'],
  'kurek-3': [[lats,'Kürəyin orta hissəsi'], rowGrip],
  'kurek-4': [[lats,'Kürəyin orta hissəsi'], 'Ştanqı yuxarıdan tam tut. Biləkləri düz saxla və dirsəkləri arxaya çək.'],
  legPress: [[quads,glutes], 'Ayaqları eyni hündürlükdə platformaya qoy. Dabanları qaldırma və dizləri içəri buraxma.'],
  legExtension: [[quads], 'Ayaqlar irəli baxsın. Yastıq ayağın üstündə deyil, topuqdan yuxarıda dayansın.'],
  legCurl: [[hamstrings], 'Ayaqları paralel saxla. Dabanları dartarkən çanağı dayaqdan ayırma.'],
  'ayaq-0': [[quads,glutes], feet],
  'ayaq-1': [['Baldırın dərin əzələsi'], 'Pəncənin ön hissəsini platformaya qoy. Dabanları eyni xətt üzrə qaldır və endir.'],
  'ayaq-2': [[quads,glutes], 'Qanteli sinənin yanında iki əllə möhkəm tut. Dizlər ayaq barmaqlarının istiqamətində getsin.'],
  'ayaq-3': [[hamstrings,glutes], 'Qantelləri düz biləklərlə tut. Ombanı arxaya aparanda qantellər ayaqlara yaxın qalsın.'],
  'ayaq-4': [[quads,glutes], feet],
  'ayaq-5': [['Baldır əzələləri'], 'Qantelləri rahat tutuşla yanlarında saxla. Dabanları birlikdə qaldır, ayaq biləklərini çölə çevirmə.'],
};

export function formDetails(id) {
  const form = entries[id];
  if (!form) return null;
  const [muscles, position] = form;
  return {muscles, position};
}
