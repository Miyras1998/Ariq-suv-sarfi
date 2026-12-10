# ariqsuvsarfi.uz — Google Play Market га чиқариш қўлланмаси

## 1. Сайтни янгилаш (GitHub)
Қўшилган/ўзгарган файллар (барчасини репозиторийга юкланг, `.well-known` ва `.nojekyll` ни ҳам):
- `manifest.json`, `sw.js`, `offline.html`
- `icon-maskable-192.png`, `icon-maskable-512.png`
- `screenshots/screen-1..4.png`
- `.nojekyll`  (GitHub Pages `.well-known` папкасини кўрсатиши учун керак)
- `.well-known/assetlinks.json`  (7-қадамда тўлдирилади)
- Барча `*.html` (тест огоҳлантириш чизиғи олиб ташланди)

## 2. PWABuilder орқали .aab ясаш
1. https://www.pwabuilder.com → `https://ariqsuvsarfi.uz` → Start.
2. Package for stores → Android → Google Play.
3. Package ID: `uz.ariqsuvsarfi.app` (ўзгартирсангиз assetlinks.json даги `package_name` ни ҳам ўзгартиринг).
4. Signing key: **New** → Generate → ZIP ни юклаб олинг.
5. ZIP ичидаги кил файли (`.keystore`) ва пароллар ёзилган файлни **сақлаб қўйинг**: йўқотсангиз илова янгиланмайди.

## 3. assetlinks.json
ZIP ичидаги `signing-key-info.txt` дан **SHA-256 fingerprint** ни олиб, `.well-known/assetlinks.json` даги
`ШУ_ЕРГА_SHA-256_БАРМОҚ_ИЗИНИ_ҚЎЙИНГ` ўрнига қўйинг. Play Console → App integrity (Play App Signing) да
ҳам SHA-256 пайдо бўлади: уни ҳам рўйхатга қўшинг (икки мазмунни массивга вергул билан ёзинг).
Текшириш: https://ariqsuvsarfi.uz/.well-known/assetlinks.json очилсин.

## 4. Play Console
- Ҳисоб: бир марталик 25 доллар. Шахсий ҳисоблар учун одатда 12 синовчи билан 14 кунлик ёпиқ тест талаб қилинади (қоидани Console да текширинг).
- Иловани яратинг: ном, тил, «Илова», «Бепул».
- Privacy policy: `https://ariqsuvsarfi.uz/privacy.html`
- Ads: иловада реклама бор-йўқлигини тўғри белгиланг (AdSense қоидаларини алоҳида текширинг).
- Content rating анкетаси, Target audience: 18+ (ёки 13+; болалар учун эмас).
- `.aab` ни Internal/Closed testing га юкланг.
- Графика: иконка 512×512 (`icon-512.png`), feature graphic 1024×500 (алоҳида ясаш керак), скриншотлар (`screenshots/`).

## 5. Data safety анкетаси учун жавоблар (сайт ҳақиқатда нима қилишига қараб)
- Йиғиладиган маълумот: Email, ном (рўйхатдан ўтганда, Firebase Auth), ҳисоблаш тарихи (Firestore), изоҳлар, ташхис/аналитика (Firebase Analytics).
- Маълумот сотилмайди. Узатилишда шифрланади (HTTPS).
- Фойдаланувчи ўз маълумотини ўчиришни сўраши мумкин (info@ariqsuvsarfi.uz). Play акаунтни ўчириш усули кўрсатилишини талаб қилиши мумкин — акаунтни ўчириш саҳифаси ҳали сайтда йўқ.

## 6. Дўкон матни

### O'zbekcha
**Номи (30 белги):** Ariq suv sarfi
**Қисқа тавсиф (80):** Ариқдаги сув сарфини (м³/сек) ва ҳовуз ҳажмини тез ҳисобланг
**Тўлиқ тавсиф:**
Ariqsuvsarfi — суғориш ариқларидаги сув сарфини ҳисоблаш учун бепул калькулятор.
• Сув юзаси кенглиги, ариқ туби, чуқурлик ва оқим тезлигини киритинг — Q = S × v ҳисобланади
• Умумий оққан сув миқдори (м³) соатлар бўйича
• Тўғри бурчакли ва думалоқ ҳовуз, резервуар ҳажми (литр ва м³)
• Ҳисоблашлар тарихи ва Excel га юклаб олиш
• Ўзбек, рус, қорақалпоқ ва инглиз тиллари
Натижалар тахминий бўлиб, расмий ҳужжат ўрнини босмайди.

### Русский
**Название:** Расход воды в арыке
**Кратко:** Быстрый расчёт расхода воды в арыке (м³/с) и объёма бассейна
**Полное:** Бесплатный калькулятор для расчёта расхода воды в оросительных каналах. Введите ширину по поверхности, ширину по дну, глубину и скорость течения — приложение рассчитает Q = S × v и общий объём воды за период. Также: объём прямоугольного и круглого бассейна, история расчётов с выгрузкой в Excel, интерфейс на узбекском, русском, каракалпакском и английском. Результаты приблизительные и не заменяют официальных документов.

### English
**Title:** Canal Water Flow
**Short:** Quickly calculate irrigation canal flow (m³/s) and reservoir volume
**Full:** A free calculator for water flow in irrigation canals. Enter surface width, bottom width, depth and flow speed to get Q = S × v and the total volume over time. Also includes rectangular and cylindrical pool volume, calculation history with Excel export, and Uzbek, Russian, Karakalpak and English interfaces. Results are approximate and do not replace official documents.

## 7. Билиш керак
- `icon-512.png` паст сифатли манбадан катталаштирилган, жуда аниқ эмас. Яхшироқ (вектор/катта) иконка тайёрласангиз, дўкон ва иловада чиройли чиқади.
- Google орқали кириш иловада синаб кўрилмаган: телефонда албатта текширинг.
- Оффлайн: ҳисоблаш ишлайди, лекин Firebase (кириш, булутли тарих) интернет талаб қилади.
