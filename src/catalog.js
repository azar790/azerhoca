import {groups} from './legacy.js';

const additions = {
  sine: [
    ['machine','Maili sinə pressi','Maili sinə press aparatı','Oturacağı tutacaqlar üst sinə səviyyəsində olacaq şəkildə qur.','Kürəyini dayağa söykəyib yuxarı və irəli itələ.','Dirsəkləri kilidləmədən çəkini yavaş qaytar.'],
    ['machine','Trosla sinə açışı','İki tərəfli tros','Tutacaqları çiyin səviyyəsində qur, bir ayağını irəli qoy.','Dirsəkləri az büküb əllərini sinənin önündə birləşdir.','Çiyinləri qaldırmadan kontrollu geri aç.'],
    ['free','Düz skamyada qantel pressi','Qantel və düz skamya','Ayaqlarını yerə bas, qantelləri sinənin yanında tut.','Qantelləri sinənin üzərinə itələ, biləklərin düz qalsın.','Dirsəkləri gövdəyə təxminən 45° saxlayaraq yavaş endir.'],
    ['free','Maili skamyada qantel pressi','Qantel və maili skamya','Skamyanı təxminən 30° qur, ayaqları yerə bas.','Qantelləri üst sinənin üzərinə itələ.','Dirsəkləri həddən artıq yana açmadan çəkini endir.'],
    ['free','Ştanqla sinə pressi','Ştanq, düz skamya və təhlükəsizlik dayaqları','Dayaqları tənzimlə, ayaqları yerə bas və çubuğu çiyin enindən bir qədər geniş tut.','Çubuğu aşağı sinəyə kontrollu endir, sonra yuxarı itələ.','Ağır setdə köməkçi və ya təhlükəsizlik dayaqları istifadə et.'],
  ],
  'qol-qabagi': [
    ['machine','Dayaqlı qol bükmə','Biseps aparatı','Oturacağı üst qolların dayağa rahat oturacağı hündürlükdə qur.','Dirsəkləri dayaqda saxlayaraq tutacağı qaldır.','Qolu qəfil açmadan çəkini aşağı qaytar.'],
    ['machine','Tək qolla tros bükmə','Aşağı tros və tək tutacaq','Üzün aparata baxsın, dirsəyi gövdəyə yaxın tut.','Ovucu yuxarı saxlayıb tutacağı çiyinə tərəf çək.','Gövdəni yelləmədən geri qayıt. Hər qola tətbiq et.'],
    ['free','Çəkic tutuşu ilə qol bükmə','Qantel','Qantelləri ovuc içləri bir-birinə baxacaq şəkildə tut.','Dirsəkləri yanlarında saxla və qantelləri qaldır.','Biləkləri düz saxlayıb kontrollu endir.'],
    ['free','EZ ştanqla qol bükmə','EZ ştanq','Çubuğu aşağıdan tut, ayaqlarını omba enində saxla.','Dirsəkləri sabit saxlayıb ştanqı qaldır.','Belini arxaya əymədən çəkini endir.'],
    ['free','Maili skamyada qol bükmə','Qantel və maili skamya','Kürəyini skamyaya söykə, qolları yanlarda sərbəst saxla.','Dirsəyi irəli çəkmədən qantelləri bük.','Çiyinlər rahat qalsın, çəkini yavaş endir.'],
  ],
  'qol-arxasi': [
    ['machine','Oturaq dip pressi','Dip press aparatı','Oturacağı tutacaqlar rahat çatacaq şəkildə tənzimlə.','Dirsəkləri bədənə yaxın saxlayıb aşağı itələ.','Çiyinləri qaldırmadan təkrar yuxarı qayıt.'],
    ['machine','Trosla baş üzərindən qol açma','Tros və kəndir','Aparata arxanı çevir, bir ayağını irəli qoy və dirsəkləri yuxarı yönəlt.','Üst qolları sabit saxlayıb kəndiri irəli uzat.','Belini qövsə salmadan dirsəkləri bük.'],
    ['free','Uzanaraq qantellə qol açma','Qantel və düz skamya','Skamyada uzan, qantelləri sinənin üzərində neytral tutuşla saxla.','Dirsəkləri büküb qantelləri başın yanına gətir.','Üst qolları sabit saxla və dirsəkləri aç.'],
    ['free','Qantellə arxaya qol açma','Qantel və dayaq','Bir əlinlə dayağa söykən, kürəyi neytral saxla.','Üst qolu gövdə boyunca saxlayıb dirsəyi arxaya aç.','Dirsəyi yerindən tərpətmədən yavaş geri dön. Hər qola tətbiq et.'],
    ['free','Dar tutuşla ştanq pressi','Ştanq və düz skamya','Əllər təxminən çiyin enində olsun, ayaqları yerə bas.','Dirsəkləri gövdəyə yaxın saxlayıb ştanqı aşağı sinəyə endir.','Biləkləri düz saxlayıb yuxarı itələ. Təhlükəsizlik dayaqları istifadə et.'],
  ],
  ciyin: [
    ['machine','Arxa çiyin açışı','Reverse pec deck aparatı','Üzün aparata baxsın, tutacaqları çiyin səviyyəsində tut.','Dirsəkləri az büküb qolları yana aç.','Sinəni dayaqdan ayırmadan yavaş geri qayıt.'],
    ['machine','Trosla yana qaldırma','Aşağı tros və tək tutacaq','Aparata yan dayan, tutacağı uzaq əlinlə götür.','Dirsəyi az büküb qolu çiyin səviyyəsinə qədər qaldır.','Gövdəni yana əymədən endir. Hər qola tətbiq et.'],
    ['free','Oturaq qantel pressi','Qantel və arxalıqlı skamya','Qantelləri çiyin səviyyəsində tut, ayaqlarını yerə bas.','Belini çox əymədən qantelləri baş üzərinə qaldır.','Dirsəkləri kontrollu şəkildə çiyin səviyyəsinə endir.'],
    ['free','Əyilərək arxa çiyin açışı','Qantel','Dizləri yüngül bük, ombadan əyil və kürəyi neytral saxla.','Dirsəkləri az büküb qantelləri iki yana aç.','Çiyinləri qulağa çəkmədən yavaş endir.'],
    ['free','Ştanqla başüstü press','Ştanq və dayaq','Ştanqı üst sinə səviyyəsində tut, qarnını yığ.','Belini çox əymədən çubuğu başının üzərinə itələ.','Çubuğu kontrollu şəkildə üst sinəyə qaytar.'],
  ],
  kurek: [
    ['machine','Sinə dayaqlı kürək çəkməsi','Sinə dayaqlı row aparatı','Oturacağı tutacaqlar aşağı sinə səviyyəsinə uyğun olacaq şəkildə qur.','Sinəni dayaqda saxla və dirsəkləri arxaya çək.','Qolları kontrollu uzat.'],
    ['machine','Köməkli turnik','Çəki dəstəkli turnik aparatı','Rahat tutuş seç və dizlərini platformaya qoy.','Dirsəkləri aşağı çəkərək özünü yuxarı qaldır.','Yellənmədən aşağı en. Daha çox dəstək çəkisi hərəkəti asanlaşdırır.'],
    ['free','Tək qolla qantel çəkməsi','Qantel və düz skamya','Bir əlini skamyaya qoy və kürəyi neytral saxla.','Qanteli dirsəyinlə ombaya tərəf çək.','Sinəni çevirmədən qanteli endir. Hər qola tətbiq et.'],
    ['free','Sinə dayaqlı qantel çəkməsi','Qantel və maili skamya','Sinəni maili skamyaya söykə, qolları aşağı uzat.','Dirsəkləri arxaya apararaq qantelləri qabırğalara tərəf çək.','Sinəni dayaqdan qaldırmadan çəkini endir.'],
    ['free','Əyilərək ştanq çəkməsi','Ştanq','Dizləri az bük və ombadan əyilərək kürəyi neytral saxla.','Gövdəni sabit saxlayıb ştanqı qarına tərəf çək.','Ştanqı yavaş endir və mövqeyini qoru.'],
  ],
  ayaq: [
    ['machine','Hack squat','Hack squat aparatı','Ayaqları platformaya çiyin enində qoy və kürəyini dayağa söykə.','Dizləri ayaq barmaqları istiqamətində büküb rahat dərinliyə en.','Dabanları basaraq qalx və dizləri kilidləmə.'],
    ['machine','Baldır qaldırma','Oturaq baldır aparatı','Ayağın ön hissəsini platformaya qoy, diz üstü dayağı tənzimlə.','Dabanları qaldır və qısa dayan.','Dabanları kontrollu endir, hoppanma.'],
    ['free','Qantellə goblet squat','Qantel','Bir qanteli sinəyə yaxın tut, ayaqlarını rahat enə qoy.','Dizləri ayaq barmaqları istiqamətində bükərək otur.','Ayaqların bütün səthi ilə döşəməni itələyib qalx.'],
    ['free','Qantellə Rumın dartması','Qantel','Qantelləri budun önündə tut, dizləri az bük.','Ombanı arxaya apar, qantelləri ayaqlara yaxın endir.','Kürəyi neytral saxlayaraq ombanı irəli gətir və qalx.'],
    ['free','Qantellə geriyə addım','Qantel','Qantelləri yanlarında tut və bir ayaqla arxaya addımla.','Ön ayağı yerə möhkəm basıb hər iki dizi bük.','Ön ayaqla itələyərək qalx. Hər iki tərəfdə təkrarla.'],
    ['free','Qantellə baldır qaldırma','Qantel və sabit dayaq','Bir əlinlə dayağa söykən, qanteli digər əlinlə tut.','Dabanlarını qaldır, ayaq biləklərini düz saxla.','Dabanları yavaş endir.'],
  ],
};

const freeVisuals = new Set(['curl', 'extension', 'raise']);
export const catalog = groups.map(group => {
  const originals = group.moves.map(([name, equipment, visual, ...steps]) => ({
    id: visual, name, equipment, visual, steps, type: freeVisuals.has(visual) ? 'free' : 'machine',
  }));
  const more = additions[group.id].map(([type, name, equipment, ...steps], index) => ({
    id: group.id + '-' + index, type, name, equipment, steps,
  }));
  return {...group, moves: [...originals, ...more]};
});
