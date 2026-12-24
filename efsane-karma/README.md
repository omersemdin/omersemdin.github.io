# Efsane karma

Futbolcu seçme, taktik ve lig oyunu: https://omersemdin.github.io/efsane-karma/

| Dosya | Ne işe yarar |
|---|---|
| `data.js`, `pools*.js` | Oyuncular, hocalar ve kategoriler |
| `tactics.js`, `engine.js`, `sezon.js` | Taktik, maç motoru, sezon kuralları, bahis ve transfer |
| `karar.js` | Oylama, fantezi fiyatları, şike, şaibe, gizli görev, basın toplantısı |
| `ses.js`, `sw.js` | Maç sesleri ve bildirimler |
| `saha.js` | Maç görüntüsü ve yakın kamera |
| `app.js`, `style.css` | Ekranlar ve online oda |
| `config.js` | Firebase web ayarları (gizli değildir) |
| `net.js` | Firebase bağlantısı, `kaynak/net.src.js` dosyasından üretilir |
| `kaynak/*.rules*` | Firestore ve Realtime Database güvenlik kuralları |

`net.js` yeniden üretmek için: `npm i firebase esbuild && npx esbuild kaynak/net.src.js --bundle --minify --format=iife --target=es2020 --outfile=net.js`

Dosya değiştirince `index.html` içindeki `?v=` sayısını bir artırın, yoksa telefonlar eski sürümü gösterebilir.
