# AzerHoca məşq kitabxanası

Canlı kataloq 1 168 hərəkətdən ibarətdir. Mövcud 44 hərəkətin identifikatorları qorunub, 1 124 yeni hərəkət əlavə edilib. 38 mənbə qeydi hazır kartlarla birləşdirilib. Üç GitHub forkunda eyni 317 qeydin olduğu SHA-256 ilə təsdiqləndi və iki təkrar nüsxənin 634 sətri oxunmadı. İdxal zamanı eyni normallaşdırılmış ad və avadanlıq açarına düşən əlavə 61 qeyd birləşdirildi. 0 etibarsız metadata sətri aşkarlandı. Fərqli avadanlıq, tutuş və mövqe variantları mümkün qədər ayrı saxlanır.

74 hərəkət üçün 77 real insan nümayişi var. Bunlara 39 wger MP4, 5 Wikimedia Commons WebM və 33 Precision Nutrition Vimeo nümayişi daxildir. 257 ExerciseDB GIF-i ilə birlikdə 330 kartda ən azı bir hərəkətli nümayiş görünür. Əvvəlki media siyahısı yeni uyğunluq siyahısı ilə əvəz olundu. Qadın nümayişləri kataloqdan çıxarılıb. Eyni hərəkətin kişi videosu olan kartlarda həmin video saxlanılıb, iki aparat kartında yoxlanmış kişi fiqurlu animasiya göstərilir.

İngiliscə orijinal təlimat, mənbədə varsa, kart açılarkən yüklənir. Əvvəlki 44 kartın Azərbaycan dilində qaydaları qorunub. 38 yeni kartın Azərbaycan dilində adı var, onlardan seçilmiş kartlarda Azərbaycan dilində icra mətni də əlavə edilib. Kataloqun qalan hissəsinin tam lokallaşdırılması hələ tamamlanmayıb.

Son media yoxlamasında ExerciseDB-nin 1 500 qeydi nəzərdən keçirildi. Nümayişsiz 261 karta 17 kişi videosu və 244 GIF əlavə edildi. İlk 44 kartdan 42-sində nümayiş var. Düz çubuqla kabeldə qol bükmə və çiyin səviyyəsində trosla sinə açışı üçün yoxlanmış dəqiq nümayiş tapılmadı.

## Mənbələr və pulsuz limitlər

| Mənbə | Yoxlama nəticəsi | Kataloqda istifadəsi və limit |
| --- | --- | --- |
| Free Exercise DB with Videos, üç GitHub forkı | Üçündə də `data/exercises.json`, `openapi.yaml` və MIT lisenziyası açıldı. Demo API 410, sınaq MP4 faylları 401 qaytardı. | 317 sətirlik bir metadata nüsxəsi istifadə olundu. Demo sənədində 4 sorğu/IP göstərilir. Özün host etmək videoların bağlı anbarını açmır. |
| WorkoutDB | Sayt və sənədlər açıldı. Rəsmi API və OpenAPI cavabları 404 `Application not found`. | İdxaldan kənardadır. Sənədləşdirilmiş pulsuz limit ayda 5 000 sorğudur və API açarı tələb olunur. |
| Precision Nutrition | Rəsmi cədvəl açıldı. 33 kişi variantı üçün Vimeo oEmbed cavabı və önizləmə yoxlandı. | Rəsmi Vimeo pleyeri. Video faylları kopyalanmadı. Cədvəl və açılan embed üçün API açarı tələb olunmadı. |
| Wikimedia Commons | Kateqoriya API-si açıldı. Seçilmiş 5 kişi videosu oxundu və hərəkət kadrları yoxlandı. | Aktiv. Hər faylın müəllifi, mənbə səhifəsi və lisenziyası saxlanır. Açıq oxuma üçün API açarı lazım deyil və istifadə qaydaları qüvvədədir. |
| Pexels | Açar olmadan 401. | İdxaldan kənardadır. Standart pulsuz limit saatda 200 və ayda 20 000 sorğudur. |
| YouTube Data API v3 | Açar olmadan 403. | Axtarış idxaldan kənardadır. Standart sənədlərdə gündə 100 `search.list` çağırışı göstərilir. Əl ilə verilən dəstəklənən keçidlər rəsmi YouTube pleyerində açılır. |
| ExerciseDB | Pulsuz siyahı və GIF faylları açıldı, sürətli sorğularda 429 müşahidə olundu. | 257 GIF yoxlanıb əlavə edildi. Şəxsi və qeyri-kommersiya istifadə şərtləri və AscendAPI krediti tətbiq olunur. |
| wger | Açıq video və lisenziya endpointləri işləyir. 39 uyğun MP4 faylı yoxlandı. | Aktiv. CC BY-SA 4.0 və müəllif hər videoda göstərilir. Açıq oxuma üçün açar tələb olunmur. |
| Free Exercise Dataset | JSON və Unlicense lisenziya faylı açıldı. | 897 metadata sətri birləşdirildi. Seçilmiş kartlar mənbə şəkillərini tənbəl yükləyir. Açar və abunə tələb olunmur. |

## Yeniləmə və yoxlama

İdxalçıya yerli Free Exercise Dataset JSON-u, Free Exercise DB with Videos JSON-u, `scripts/library-editions.json` və `scripts/reviewed-exercises.json` fayllarını ötür. İdxalçı normallaşdırılmış kataloqu, nəticə statistikasını və kart açıldıqda yüklənən kiçik təlimat fayllarını yenidən yaradır.

Video uyğunluğu ayrıca `src/exercise-media.json` faylında saxlanır. Yeni material əlavə edərkən avadanlığı, tutuşu, bədən mövqeyini, media faylının açılmasını və istifadə icazəsini yoxla. Rəsmi embed-in bu saytda açılması provayderin pleyer qaydalarından asılıdır. Kartda provayder səhifəsi və növbəti mənbəyə keçid var.

Açarı olan mənbələr üçün `scripts/find-media.mjs` yalnız yerli mühitdə, müvafiq `PEXELS_API_KEY`, `YOUTUBE_API_KEY` və ya `WORKOUTDB_API_KEY` ilə işə düşür. Açarlar tətbiqin frontend paketinə və GitHub-a yazılmır. Axtarış nəticələri avtomatik yayımlanmır. Ödənişli plan və abunə aktivləşdirilməyib.
