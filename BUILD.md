# Qasr Shooter — yig‘ish va joylash

O‘yin oddiy statik sayt. Kompyuterda `index.html` ni brauzerda ochish kifoya. Telefon, GitHub va Render uchun quyidagi tartib.

## 1. Kompyuterda ochish

Papka: `C:\Users\user\Desktop\ooo.cpp`

Terminalda:

```
npm start
```

Brauzer: http://127.0.0.1:8765/

Menyuda **O‘yinni boshlash** ni bosing. Sichqoncha qaraydi, chap tugma otadi.

## 2. Telefonda PWA (eng oson ko‘rsatuv)

1. Sayt Renderda ochilgach, telefonda Chrome bilan shu manzilni oching.
2. Chrome menyusi → **Add to Home screen** / **Ilovani o‘rnatish**.
3. Uy ekranidagi belgi to‘liq ekranda ochiladi.
4. Telefonni yonboshlab ushlang. Chap doira — yurish, o‘ng tomon — qarash, **Otish** — o‘q uzish.

## 3. GitHub ga qo‘yish

1. https://github.com/new oching.
2. Repository name: `qasr-shooter`. Public qiling. README qo‘shmang (fayllar kompyuterda bor).
3. Kompyuterda, loyiha papkasida:

```
git init
git add .
git commit -m "Qasr Shooter prototipi"
git branch -M main
git remote add origin https://github.com/SIZNING-LOGIN/qasr-shooter.git
git push -u origin main
```

`SIZNING-LOGIN` o‘rniga o‘z GitHub nomingizni yozing.

## 4. Render

1. https://dashboard.render.com → **New** → **Blueprint**.
2. GitHub repozitoriyini ulang (`qasr-shooter`).
3. Render `render.yaml` ni o‘qiydi. **Apply** ni bosing.
4. Bir-ikki daqiqadan keyin `https://qasr-shooter.onrender.com` ga o‘xshash manzil chiqadi. Shu manzilni taqdimotda ochasiz.
5. Keyingi `git push` lardan keyin Render o‘zi yangilaydi, chunki repo ulangan.

Ixtiyoriy: Render → xizmat → **Settings** → **Deploy Hook**. Chiqqan manzilni GitHubda **Settings → Secrets and variables → Actions → Variables** ga `RENDER_DEPLOY_HOOK_URL` nomi bilan qo‘ysangiz, APK yig‘ilganda ham Render qayta yuklanadi.

## 5. Android APK

GitHub ga `main` ga push qilganingizda **Actions** ishga tushadi.

1. Repoda **Actions** yorlig‘ini oching.
2. **Build APK** yashil bo‘lishini kuting (birinchi marta 8–12 daqiqa).
3. O‘sha ishning pastidagi **Artifacts** → `qasr-shooter-apk` ni yuklab oling.
4. APK ni telefonga yuboring va o‘rnating. Noma’lum manba so‘rasa, shu fayl uchun ruxsat bering.

APK debug yig‘im. Do‘kon uchun emas, taqdimot uchun.
