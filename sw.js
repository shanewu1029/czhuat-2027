// 離線快取（R16 雙快取層）：
// 1. CORE_CACHE：只放核心檔（index.html、manifest、7 張版本化圖示），安裝時立即完成並接管（< 1 秒）。
// 2. MEDIA_CACHE：獨立版本保存景點導覽與住宿照片，文字改版不重抓舊照片；背景分批補存，單張失敗不影響安裝。
// 3. 拿掉 ./ 與 ./index.html 重複快取；導覽請求一律先連網、失敗退回 ./index.html。
const CORE_CACHE = 'cz-hu-at-core-746e46a160'
const MEDIA_CACHE = 'cz-hu-at-media-v1'
const CORE = ['./index.html', './manifest.webmanifest', './icons/d37b68bd6277/icon-192.png','./icons/d37b68bd6277/icon-512.png','./icons/d37b68bd6277/maskable-192.png','./icons/d37b68bd6277/maskable-512.png','./icons/d37b68bd6277/apple-touch-icon-180.png','./icons/d37b68bd6277/favicon-32.png','./icons/d37b68bd6277/favicon.svg']
const PHOTOS = ['./images/guides/astronomical-clock-1.webp','./images/guides/astronomical-clock-2.webp','./images/guides/buda-palace-1.webp','./images/guides/buda-palace-2.webp','./images/guides/chain-bridge-1.webp','./images/guides/chain-bridge-2.webp','./images/guides/charles-bridge-1.webp','./images/guides/charles-bridge-2.webp','./images/guides/cloak-bridge-1.webp','./images/guides/cloak-bridge-2.webp','./images/guides/dancing-house-1.webp','./images/guides/dancing-house-2.webp','./images/guides/danube-shoes-1.webp','./images/guides/danube-shoes-2.webp','./images/guides/diana-tower-1.webp','./images/guides/diana-tower-2.webp','./images/guides/fishermans-bastion-1.webp','./images/guides/fishermans-bastion-2.webp','./images/guides/hallstatt-viewpoint-1.webp','./images/guides/hallstatt-viewpoint-2.webp','./images/guides/heroes-square-1.webp','./images/guides/heroes-square-2.webp','./images/guides/hofburg-1.webp','./images/guides/hofburg-2.webp','./images/guides/hungarian-opera-1.webp','./images/guides/hungarian-opera-2.webp','./images/guides/hungarian-parliament-1.webp','./images/guides/hungarian-parliament-2.webp','./images/guides/krumlov-tower-1.webp','./images/guides/krumlov-tower-2.webp','./images/guides/lennon-wall-1.webp','./images/guides/lennon-wall-2.webp','./images/guides/matthias-church-1.webp','./images/guides/matthias-church-2.webp','./images/guides/mill-colonnade-1.webp','./images/guides/mill-colonnade-2.webp','./images/guides/powder-gate-1.webp','./images/guides/powder-gate-2.webp','./images/guides/prague-castle-1.webp','./images/guides/prague-castle-2.webp','./images/guides/schoenbrunn-1.webp','./images/guides/schoenbrunn-2.webp','./images/guides/stephen-basilica-1.webp','./images/guides/stephen-basilica-2.webp','./images/guides/stephens-cathedral-1.webp','./images/guides/stephens-cathedral-2.webp','./images/guides/szechenyi-baths-1.webp','./images/guides/szechenyi-baths-2.webp','./images/guides/upper-belvedere-1.webp','./images/guides/upper-belvedere-2.webp','./images/guides/vienna-opera-1.webp','./images/guides/vienna-opera-2.webp','./images/guides/vysehrad-1.webp','./images/guides/vysehrad-2.webp','./images/food/alomlangos-1.webp','./images/food/alomlangos-2.webp','./images/food/aranysarkany-1.webp','./images/food/aranysarkany-2.webp','./images/food/authentic-ck-1.webp','./images/food/authentic-ck-2.webp','./images/food/bluegrass-1.webp','./images/food/bluegrass-2.webp','./images/food/bors-1.webp','./images/food/bors-2.webp','./images/food/bread-gap-1.webp','./images/food/bread-gap-2.webp','./images/food/cafe-louvre-1.webp','./images/food/cafe-louvre-2.webp','./images/food/casa-mexa-1.webp','./images/food/casa-mexa-2.webp','./images/food/casa-mexa-3.webp','./images/food/cejka-1.webp','./images/food/cejka-2.webp','./images/food/cerny-medved-1.webp','./images/food/cerny-medved-2.webp','./images/food/cerveny-pav-1.webp','./images/food/cerveny-pav-2.webp','./images/food/chinkalnia-1.webp','./images/food/chinkalnia-2.webp','./images/food/chinkalnia-3.webp','./images/food/chutnej-1.webp','./images/food/chutnej-2.webp','./images/food/cinnahaven-1.webp','./images/food/cinnahaven-2.webp','./images/food/cinnahaven-3.webp','./images/food/claro-1.webp','./images/food/claro-2.webp','./images/food/czech-slovak-1.webp','./images/food/czech-slovak-2.webp','./images/food/dear-watson-1.webp','./images/food/dear-watson-2.webp','./images/food/deryne-1.webp','./images/food/deryne-2.webp','./images/food/dorothea-1.webp','./images/food/dorothea-2.webp','./images/food/dvorek-1.webp','./images/food/dvorek-2.webp','./images/food/egy-csipet-torta-1.webp','./images/food/egy-csipet-torta-2.webp','./images/food/egy-csipet-torta-3.webp','./images/food/elysee-1.webp','./images/food/elysee-2.webp','./images/food/farina-1.webp','./images/food/farina-2.webp','./images/food/fika-linz-1.webp','./images/food/fika-linz-2.webp','./images/food/fika-linz-3.webp','./images/food/finefine-1.webp','./images/food/finefine-2.webp','./images/food/fleischer-1.webp','./images/food/fleischer-2.webp','./images/food/global-gyros-1.webp','./images/food/global-gyros-2.webp','./images/food/global-gyros-3.webp','./images/food/greek-heaven-1.webp','./images/food/greek-heaven-2.webp','./images/food/gundel-1.webp','./images/food/gundel-2.webp','./images/food/gundel-3.webp','./images/food/holunderstrauch-1.webp','./images/food/holunderstrauch-2.webp','./images/food/hoppacska-1.webp','./images/food/hoppacska-2.webp','./images/food/hungarikon-haz-1.webp','./images/food/hungarikon-haz-2.webp','./images/food/hungarikon-haz-3.webp','./images/food/hunyadi-bisztro-1.webp','./images/food/hunyadi-bisztro-2.webp','./images/food/hunyadi-bisztro-3.webp','./images/food/ildiko-konyhaja-1.webp','./images/food/ildiko-konyhaja-2.webp','./images/food/jelenka-1.webp','./images/food/jelenka-2.webp','./images/food/karak-1.webp','./images/food/karak-2.webp','./images/food/kat-mydlar-1.webp','./images/food/kat-mydlar-2.webp','./images/food/kat-mydlar-3.webp','./images/food/kebab-house-1.webp','./images/food/kebab-house-2.webp','./images/food/kebab-house-3.webp','./images/food/kkodari-1.webp','./images/food/kkodari-2.webp','./images/food/kkodari-3.webp','./images/food/kozo-1.webp','./images/food/kozo-2.webp','./images/food/krystal-1.webp','./images/food/krystal-2.webp','./images/food/la-hospoda-1.webp','./images/food/la-hospoda-2.webp','./images/food/la-perla-1.webp','./images/food/la-perla-2.webp','./images/food/la-sera-1.webp','./images/food/la-sera-2.webp','./images/food/lanchid-sorozo-1.webp','./images/food/lanchid-sorozo-2.webp','./images/food/letensky-tulipan-1.webp','./images/food/letensky-tulipan-2.webp','./images/food/ligeti-langos-1.webp','./images/food/ligeti-langos-2.webp','./images/food/lumiere-ck-1.webp','./images/food/lumiere-ck-2.webp','./images/food/mamadam-1.webp','./images/food/mamadam-2.webp','./images/food/mamadam-3.webp','./images/food/market-bites-1.webp','./images/food/market-bites-2.webp','./images/food/matilda-1.webp','./images/food/matilda-2.webp','./images/food/mats-wurst-1.webp','./images/food/mats-wurst-2.webp','./images/food/melker-stiftskeller-1.webp','./images/food/melker-stiftskeller-2.webp','./images/food/mozaik-1.webp','./images/food/mozaik-2.webp','./images/food/mundwerkstatt-1.webp','./images/food/mundwerkstatt-2.webp','./images/food/mustek-1.webp','./images/food/mustek-2.webp','./images/food/mustek-3.webp','./images/food/negro-mangalica-1.webp','./images/food/negro-mangalica-2.webp','./images/food/nk-bakery-1.webp','./images/food/nk-bakery-2.webp','./images/food/panedolce-1.webp','./images/food/panedolce-2.webp','./images/food/panedolce-3.webp','./images/food/papaiolo-1.webp','./images/food/papaiolo-2.webp','./images/food/papas-1.webp','./images/food/papas-2.webp','./images/food/papas-3.webp','./images/food/paprika-1.webp','./images/food/paprika-2.webp','./images/food/parisienne-kv-1.webp','./images/food/parisienne-kv-2.webp','./images/food/persia-1.webp','./images/food/persia-2.webp','./images/food/persia-3.webp','./images/food/petruska-1.webp','./images/food/petruska-2.webp','./images/food/piros-paprika-1.webp','./images/food/piros-paprika-2.webp','./images/food/pitem-pite-1.webp','./images/food/pitem-pite-2.webp','./images/food/pitem-pite-3.webp','./images/food/pizzaservis-1.webp','./images/food/pizzaservis-2.webp','./images/food/puder-1.webp','./images/food/puder-2.webp','./images/food/rene-wurst-1.webp','./images/food/rene-wurst-2.webp','./images/food/retesvar-1.webp','./images/food/retesvar-2.webp','./images/food/roesel-1.webp','./images/food/roesel-2.webp','./images/food/rosenstein-1.webp','./images/food/rosenstein-2.webp','./images/food/salz-stueberl-1.webp','./images/food/salz-stueberl-2.webp','./images/food/santo-spirito-1.webp','./images/food/santo-spirito-2.webp','./images/food/sarajevo-1.webp','./images/food/sarajevo-2.webp','./images/food/seecafe-hallstatt-1.webp','./images/food/seecafe-hallstatt-2.webp','./images/food/sisters-kavezo-1.webp','./images/food/sisters-kavezo-2.webp','./images/food/sisters-kavezo-3.webp','./images/food/spejle-1.webp','./images/food/spejle-2.webp','./images/food/spejle-3.webp','./images/food/st-martin-1.webp','./images/food/st-martin-2.webp','./images/food/stex-1.webp','./images/food/stex-2.webp','./images/food/stex-3.webp','./images/food/svoi-1.webp','./images/food/svoi-2.webp','./images/food/takumi-1.webp','./images/food/takumi-2.webp','./images/food/takumi-3.webp','./images/food/terv-1.webp','./images/food/terv-2.webp','./images/food/the-bell-1.webp','./images/food/the-bell-2.webp','./images/food/the-spot-1.webp','./images/food/the-spot-2.webp','./images/food/tramway-1.webp','./images/food/tramway-2.webp','./images/food/u-kotrby-1.webp','./images/food/u-kotrby-2.webp','./images/food/u-marie-1.webp','./images/food/u-marie-2.webp','./images/food/u-zaludu-1.webp','./images/food/u-zaludu-2.webp','./images/food/varosliget-cafe-1.webp','./images/food/varosliget-cafe-2.webp','./images/food/varosliget-cafe-3.webp','./images/food/wohnzimmer-1.webp','./images/food/wohnzimmer-2.webp','./images/food/wurst-volksgarten-1.webp','./images/food/wurst-volksgarten-2.webp','./images/stays/a_bb-1.webp','./images/stays/a_bb-2.webp','./images/stays/a_bb-3.webp','./images/stays/a_gardena-1.webp','./images/stays/a_gardena-2.webp','./images/stays/a_gardena-3.webp','./images/stays/a_premier-1.webp','./images/stays/a_premier-2.webp','./images/stays/a_premier-3.webp','./images/stays/a_prince-1.webp','./images/stays/a_prince-2.webp','./images/stays/a_prince-3.webp','./images/stays/ab-1031175823380807093-1.webp','./images/stays/ab-1031175823380807093-2.webp','./images/stays/ab-1031175823380807093-3.webp','./images/stays/ab-1100007422950966966-1.webp','./images/stays/ab-1100007422950966966-2.webp','./images/stays/ab-1100007422950966966-3.webp','./images/stays/ab-1160958972838044467-1.webp','./images/stays/ab-1160958972838044467-2.webp','./images/stays/ab-1160958972838044467-3.webp','./images/stays/ab-1191980717752022057-1.webp','./images/stays/ab-1191980717752022057-2.webp','./images/stays/ab-1191980717752022057-3.webp','./images/stays/ab-1389027942722016025-1.webp','./images/stays/ab-1389027942722016025-2.webp','./images/stays/ab-1389027942722016025-3.webp','./images/stays/ab-1400516155903626230-1.webp','./images/stays/ab-1400516155903626230-2.webp','./images/stays/ab-1400516155903626230-3.webp','./images/stays/ab-1429849355951098239-1.webp','./images/stays/ab-1429849355951098239-2.webp','./images/stays/ab-1429849355951098239-3.webp','./images/stays/ab-1437796825946466813-1.webp','./images/stays/ab-1437796825946466813-2.webp','./images/stays/ab-1437796825946466813-3.webp','./images/stays/ab-1536191284818746944-1.webp','./images/stays/ab-1536191284818746944-2.webp','./images/stays/ab-1536191284818746944-3.webp','./images/stays/ab-1554254527117018534-1.webp','./images/stays/ab-1554254527117018534-2.webp','./images/stays/ab-1554254527117018534-3.webp','./images/stays/ab-16747846-1.webp','./images/stays/ab-16747846-2.webp','./images/stays/ab-16747846-3.webp','./images/stays/ab-1708586818603439797-1.webp','./images/stays/ab-1708586818603439797-2.webp','./images/stays/ab-1708586818603439797-3.webp','./images/stays/ab-21679194-1.webp','./images/stays/ab-21679194-2.webp','./images/stays/ab-21679194-3.webp','./images/stays/ab-22721910-1.webp','./images/stays/ab-22721910-2.webp','./images/stays/ab-22721910-3.webp','./images/stays/ab-24255785-1.webp','./images/stays/ab-24255785-2.webp','./images/stays/ab-24255785-3.webp','./images/stays/ab-29627285-1.webp','./images/stays/ab-29627285-2.webp','./images/stays/ab-29627285-3.webp','./images/stays/ab-37495301-1.webp','./images/stays/ab-37495301-2.webp','./images/stays/ab-37495301-3.webp','./images/stays/ab-43153791-1.webp','./images/stays/ab-43153791-2.webp','./images/stays/ab-43153791-3.webp','./images/stays/ab-47407773-1.webp','./images/stays/ab-47407773-2.webp','./images/stays/ab-47407773-3.webp','./images/stays/ab-51242629-1.webp','./images/stays/ab-51242629-2.webp','./images/stays/ab-51242629-3.webp','./images/stays/ab-5795176-1.webp','./images/stays/ab-5795176-2.webp','./images/stays/ab-5795176-3.webp','./images/stays/ab-6069280-1.webp','./images/stays/ab-6069280-2.webp','./images/stays/ab-6069280-3.webp','./images/stays/ab-851474384692814442-1.webp','./images/stays/ab-851474384692814442-2.webp','./images/stays/ab-851474384692814442-3.webp','./images/stays/ab-971693923380158953-1.webp','./images/stays/ab-971693923380158953-2.webp','./images/stays/ab-971693923380158953-3.webp','./images/stays/b_conti-1.webp','./images/stays/b_conti-2.webp','./images/stays/b_conti-3.webp','./images/stays/b_daily-1.webp','./images/stays/b_daily-2.webp','./images/stays/b_daily-3.webp','./images/stays/b_eliza-1.webp','./images/stays/b_eliza-2.webp','./images/stays/b_eliza-3.webp','./images/stays/b_lime-1.webp','./images/stays/b_lime-2.webp','./images/stays/b_lime-3.webp','./images/stays/bk-7seasons-1.webp','./images/stays/bk-7seasons-2.webp','./images/stays/bk-7seasons-3.webp','./images/stays/bk-aaron-1.webp','./images/stays/bk-aaron-2.webp','./images/stays/bk-aaron-3.webp','./images/stays/bk-amberlyn-1.webp','./images/stays/bk-amberlyn-2.webp','./images/stays/bk-amberlyn-3.webp','./images/stays/bk-arcadie-1.webp','./images/stays/bk-arcadie-2.webp','./images/stays/bk-arcadie-3.webp','./images/stays/bk-baltazar-1.webp','./images/stays/bk-baltazar-2.webp','./images/stays/bk-baltazar-3.webp','./images/stays/bk-castleview-1.webp','./images/stays/bk-castleview-2.webp','./images/stays/bk-castleview-3.webp','./images/stays/bk-certkaca-1.webp','./images/stays/bk-certkaca-2.webp','./images/stays/bk-certkaca-3.webp','./images/stays/bk-citypop-1.webp','./images/stays/bk-citypop-2.webp','./images/stays/bk-citypop-3.webp','./images/stays/bk-corvinhotel-1.webp','./images/stays/bk-corvinhotel-2.webp','./images/stays/bk-corvinhotel-3.webp','./images/stays/bk-cozyview-1.webp','./images/stays/bk-cozyview-2.webp','./images/stays/bk-cozyview-3.webp','./images/stays/bk-escala-1.webp','./images/stays/bk-escala-2.webp','./images/stays/bk-escala-3.webp','./images/stays/bk-esmoa-1.webp','./images/stays/bk-esmoa-2.webp','./images/stays/bk-esmoa-3.webp','./images/stays/bk-gabriels-1.webp','./images/stays/bk-gabriels-2.webp','./images/stays/bk-gabriels-3.webp','./images/stays/bk-goldenangel-1.webp','./images/stays/bk-goldenangel-2.webp','./images/stays/bk-goldenangel-3.webp','./images/stays/bk-goldenangel1br-1.webp','./images/stays/bk-goldenangel1br-2.webp','./images/stays/bk-goldenangel1br-3.webp','./images/stays/bk-gregory-1.webp','./images/stays/bk-gregory-2.webp','./images/stays/bk-gregory-3.webp','./images/stays/bk-habyt-1.webp','./images/stays/bk-habyt-2.webp','./images/stays/bk-habyt-3.webp','./images/stays/bk-hartig-1.webp','./images/stays/bk-hartig-2.webp','./images/stays/bk-hartig-3.webp','./images/stays/bk-jozsef-1.webp','./images/stays/bk-jozsef-2.webp','./images/stays/bk-jozsef-3.webp','./images/stays/bk-k46-1.webp','./images/stays/bk-k46-2.webp','./images/stays/bk-k46-3.webp','./images/stays/bk-karlzeit-1.webp','./images/stays/bk-karlzeit-2.webp','./images/stays/bk-karlzeit-3.webp','./images/stays/bk-kovarna-1.webp','./images/stays/bk-kovarna-2.webp','./images/stays/bk-kovarna-3.webp','./images/stays/bk-leon-1.webp','./images/stays/bk-leon-2.webp','./images/stays/bk-leon-3.webp','./images/stays/bk-little-1.webp','./images/stays/bk-little-2.webp','./images/stays/bk-little-3.webp','./images/stays/bk-marone-1.webp','./images/stays/bk-marone-2.webp','./images/stays/bk-marone-3.webp','./images/stays/bk-masaryk-1.webp','./images/stays/bk-masaryk-2.webp','./images/stays/bk-masaryk-3.webp','./images/stays/bk-mono-1.webp','./images/stays/bk-mono-2.webp','./images/stays/bk-mono-3.webp','./images/stays/bk-motelone-1.webp','./images/stays/bk-motelone-2.webp','./images/stays/bk-motelone-3.webp','./images/stays/bk-muzeum-1.webp','./images/stays/bk-muzeum-2.webp','./images/stays/bk-muzeum-3.webp','./images/stays/bk-numapoise-1.webp','./images/stays/bk-numapoise-2.webp','./images/stays/bk-numapoise-3.webp','./images/stays/bk-povode-1.webp','./images/stays/bk-povode-2.webp','./images/stays/bk-povode-3.webp','./images/stays/bk-res44-1.webp','./images/stays/bk-res44-2.webp','./images/stays/bk-res44-3.webp','./images/stays/bk-resinn-1.webp','./images/stays/bk-resinn-2.webp','./images/stays/bk-resinn-3.webp','./images/stays/bk-retreat-1.webp','./images/stays/bk-retreat-2.webp','./images/stays/bk-retreat-3.webp','./images/stays/bk-rioca2-1.webp','./images/stays/bk-rioca2-2.webp','./images/stays/bk-rioca2-3.webp','./images/stays/bk-rock-1.webp','./images/stays/bk-rock-2.webp','./images/stays/bk-rock-3.webp','./images/stays/bk-threecorners-1.webp','./images/stays/bk-threecorners-2.webp','./images/stays/bk-threecorners-3.webp','./images/stays/bk-tilia-1.webp','./images/stays/bk-tilia-2.webp','./images/stays/bk-tilia-3.webp','./images/stays/bk-urban-1.webp','./images/stays/bk-urban-2.webp','./images/stays/bk-urban-3.webp','./images/stays/bk-urban48-1.webp','./images/stays/bk-urban48-2.webp','./images/stays/bk-urban48-3.webp','./images/stays/bk-uzamku-1.webp','./images/stays/bk-uzamku-2.webp','./images/stays/bk-uzamku-3.webp','./images/stays/bk-zenit-1.webp','./images/stays/bk-zenit-2.webp','./images/stays/bk-zenit-3.webp','./images/stays/bk-zichy-1.webp','./images/stays/bk-zichy-2.webp','./images/stays/bk-zichy-3.webp','./images/stays/c_budapest-1.webp','./images/stays/c_budapest-2.webp','./images/stays/c_budapest-3.webp','./images/stays/c_ck-1.webp','./images/stays/c_ck-2.webp','./images/stays/c_ck-3.webp','./images/stays/c_last-1.webp','./images/stays/c_last-2.webp','./images/stays/c_last-3.webp','./images/stays/c_prague-1.webp','./images/stays/c_prague-2.webp','./images/stays/c_prague-3.webp','./images/stays/c_vienna-1.webp','./images/stays/c_vienna-2.webp','./images/stays/c_vienna-3.webp']
let topUp = null

async function saveCore(cache) {
  for (const url of CORE) {
    const response = await fetch(new Request(url, { cache: 'no-cache' }))
    if (!response.ok) throw new Error('core fetch failed: ' + url + ' (' + response.status + ')')
    await cache.put(url, response)
  }
}

async function savePhotos(cache) {
  const missing = []
  for (const url of PHOTOS) if (!(await cache.match(url))) missing.push(url)
  let next = 0
  const worker = async () => {
    while (next < missing.length) {
      const url = missing[next++]
      try {
        const response = await fetch(url, { cache: 'no-cache' })
        if (response.ok) await cache.put(url, response)
      } catch {}
    }
  }
  await Promise.all(Array.from({ length: Math.min(6, missing.length) }, worker))
}

async function pruneOldPhotos(cache) {
  const valid = new Set(PHOTOS.map(url => new URL(url, self.location.href).href))
  for (const req of await cache.keys()) {
    if (!valid.has(req.url)) await cache.delete(req)
  }
}

async function offlineStatus() {
  const coreCache = await caches.open(CORE_CACHE)
  const mediaCache = await caches.open(MEDIA_CACHE)
  const core = (await Promise.all(CORE.map(url => coreCache.match(url)))).every(Boolean)
  const photos = (await Promise.all(PHOTOS.map(url => mediaCache.match(url)))).filter(Boolean).length
  return { type: 'offline-status', core, photos, total: PHOTOS.length, cache: CORE_CACHE, mediaCache: MEDIA_CACHE, version: CORE_CACHE.slice('cz-hu-at-core-'.length) }
}

async function broadcast() {
  const message = await offlineStatus()
  const windows = await self.clients.matchAll({ type: 'window', includeUncontrolled: true })
  for (const client of windows) client.postMessage(message)
  return message
}

function startPhotoSync() {
  topUp = topUp || caches.open(MEDIA_CACHE)
    .then(async cache => {
      await pruneOldPhotos(cache)
      await savePhotos(cache)
    })
    .finally(() => { topUp = null })
  return topUp
}

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CORE_CACHE)
    .then(saveCore)
    .then(() => self.skipWaiting())
    .then(() => broadcast()))
})
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(key => key !== CORE_CACHE && key !== MEDIA_CACHE).map(key => caches.delete(key))))
    .then(() => self.clients.claim())
    .then(() => broadcast())
    .then(() => { startPhotoSync().then(() => broadcast()).catch(() => {}) }))
})
self.addEventListener('message', event => {
  if (event.data?.type !== 'offline-status?') return
  const reply = message => event.source?.postMessage(message)
  event.waitUntil(offlineStatus().then(async message => {
    reply(message)
    if (message.photos >= message.total) return
    await startPhotoSync()
    reply(await offlineStatus())
  }))
})
self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET' || new URL(request.url).origin !== location.origin) return
  const pathname = new URL(request.url).pathname
  const isRoot = pathname === new URL('./', self.location.href).pathname
  if (request.mode === 'navigate' || isRoot) {
    // no-cache：每次都跟網站確認版本（沒變只回 304），否則更新後 10 分鐘內還會拿到瀏覽器存的舊頁
    event.respondWith(fetch(request.url, { cache: 'no-cache' }).then(response => response.redirected ? fetch(request) : response).then(response => {
      if (response.ok) {
        const copy = response.clone()
        caches.open(CORE_CACHE).then(cache => cache.put('./index.html', copy))
      }
      return response
    }).catch(() => caches.open(CORE_CACHE).then(cache => cache.match('./index.html'))))
    return
  }
  if (/\/images\/(?:stays|guides|food)\//.test(pathname)) {
    event.respondWith(caches.open(MEDIA_CACHE).then(cache => cache.match(request).then(hit => hit || fetch(request).then(response => {
      if (response.ok) cache.put(request, response.clone())
      return response
    }))))
    return
  }
  event.respondWith(caches.open(CORE_CACHE).then(cache => cache.match(request).then(hit => hit || fetch(request))))
})
