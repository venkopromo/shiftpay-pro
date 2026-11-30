# Финансов Компас Pro (PWA)

Готов пакет за качване в **GitHub Pages** и свързване с **Firebase Realtime Database**.

## Как да го качиш в GitHub (за 2 минути):
1. Разархивирай този ZIP файл в папка на компютъра/телефона.
2. Влез в GitHub -> **New repository** (например `finansov-kompas`).
3. Натисни **Add file -> Upload files** и качи всички 6 файла (`index.html`, `manifest.json`, `sw.js`, `icon-192.svg`, `icon-512.svg`, `README.md`).
4. Натисни **Commit changes**.
5. Отиди в **Settings -> Pages -> Branch -> избери `main` -> Save**.
6. След ~1 минута сайтът ти ще е жив на `https://venkopromo.github.io/finansov-kompas/` и ще можеш да го инсталираш директно на телефона от Chrome (**Инсталирай приложението / Add to Home Screen**).

## Как да свържеш Firebase (за синхрон между два телефона):
1. Влез в **Firebase Console** -> създай или отвори проект -> **Build -> Realtime Database -> Create Database** (избери регион Europe / Belgium).
2. В таб **Rules** задай временен или защитен достъп и копирай адреса на базата (напр. `https://името-на-проекта-default-rtdb.europe-west1.firebasedatabase.app`).
3. В самото приложение натисни бутона **☁️ Облак** горе вдясно, постави адреса и име на стая (напр. `venko-emilia-2026`) и натисни **Запази и синхронизирай**.
