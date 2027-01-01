# Dünyan sessiz

Gözünü kapatınca oyun yok oluyorsa ses eksiktir. Dünyaya ses veren beş prompt.

[![Videoyu izle](demo.gif)](video.mp4)

[▶ Videonun tamamı: video.mp4](video.mp4)

## Nasıl kullanılır?

Önce yapay zekâ asistanından three.js ile basit, çalışan bir sahne iste ya da elindeki oyunun kodunu ver. Promptları sırayla yaz. Her birinden sonra oyunu aç, beğenince sonrakine geç. Kahraman, ejderha, kılıç gibi sözcüklerin yerine kendi oyunundakileri yaz.

Promptlar İngilizce; kutunun sağ üstündeki düğmeyle kopyalanır. Aynı prompt sende başka bir sonuç verebilir.

## Kaynak kod

Oyunun tamamı [oyun](oyun) klasöründe. three.js 0.170 internetten gelir, derleme adımı yok.

```bash
git clone https://github.com/timhatipoglu/prompt-oyun-sesi.git
cd prompt-oyun-sesi/oyun
npx serve
```

Terminalde çıkan adresi tarayıcıda aç. Dosyaya çift tıklayınca açılmaz; tarayıcı modelleri yerel sunucudan ister.

Tuşlar: W yürü, Shift koş, C sin, fareyi basılı tutup sürükle: kamera, tekerlek: yaklaş, H yazıları gizle, P dondur, R baştan. Boşluk vur, Q yana yuvarlan. Ejderha başını çevirince yaklaş; ağzı parlayınca yuvarlan, ateşten sonra vur. Ses ilk tuşla açılır; adım sesi bastığın zemine göre değişir.

## Promptlar

### 1. Zemin · Ground

Ayak sesi bastığın zemine göre değişir.

```text
Match every footstep to the ground: snow, mud, stone, water.
```

Videodaki kod:

```
play(SOUNDS[groundUnder(foot)])
```

### 2. Yer · Place

Her sesin bir yeri olur, uzaklaştıkça kısılır.

```text
Give every sound a place. The farther it is, the quieter it gets.
```

Videodaki kod:

```
sound.position.copy(fire.position)
```

### 3. Yankı · Echo

Yüksek sesler vadide yankılanır.

```text
This is a huge valley. Let every loud sound echo.
```

Videodaki kod:

```
reverb.buffer = valley
```

### 4. Öncelik · Focus

Ejderha ses çıkarınca geri kalan her şey kısılır.

```text
When the dragon speaks, everything else goes quiet.
```

Videodaki kod:

```
if (dragon.speaks)
    others.gain.value = 0.2
```

### 5. Sessizlik · Silence

Büyük vuruştan önce yarım saniye tam sessizlik olur.

```text
Cut all sound for half a second before the big hit.
```

Videodaki kod:

```
await silence(0.5)
strike()
```

## Öteki videoların promptları

- [Çirkin oyun, 35 dokunuş](https://github.com/timhatipoglu/prompt-35-grafik-dokunusu)
- [Gerçekçi kale, 6 prompt](https://github.com/timhatipoglu/prompt-gercekci-kale)
- [Telefonda 10 FPS: suçlu kim?](https://github.com/timhatipoglu/prompt-telefonda-fps)
- [Yapay zekân dün öğrendiğini neden unutuyor?](https://github.com/timhatipoglu/prompt-kalici-hafiza)
- [Son söylediğin neden geçmiyor?](https://github.com/timhatipoglu/prompt-kural-kavgasi)
- [Karda yürüyorsun, iz yok](https://github.com/timhatipoglu/prompt-karda-iz)
- [Aynı prompt, aynı oyun: seninki hangisi?](https://github.com/timhatipoglu/prompt-senin-oyunun)
- [60 FPS ama oyun donuyor](https://github.com/timhatipoglu/prompt-oyun-donuyor)
- [Yakından bak: hangisi plastik?](https://github.com/timhatipoglu/prompt-blender-kahraman)
- [Ejderha istedim, bu geldi](https://github.com/timhatipoglu/prompt-ejderha)
- [Düşmanın seni görmüyor](https://github.com/timhatipoglu/prompt-dusman-gorusu)
- [Güzel ama oynanmıyor](https://github.com/timhatipoglu/prompt-vurus-hissi)
- [Arkadaşın boş ekran gördü](https://github.com/timhatipoglu/prompt-bos-ekran)
- [Herkes aynı yerde bırakıyor](https://github.com/timhatipoglu/prompt-adil-dovus)
- [İkinci bölümü ekledin, oyun bozuldu](https://github.com/timhatipoglu/prompt-ikinci-bolum)
- [Oyununu üç saniyede geçiyorlar](https://github.com/timhatipoglu/prompt-oyun-fragmani)
- [Oyunu yayınladın, oynayan yok](https://github.com/timhatipoglu/prompt-ilk-oyuncular)
- [Herkes oynuyor, kazancın sıfır](https://github.com/timhatipoglu/prompt-oyundan-kazanc)
- [Gerçekçi gece araba oyunu, 14 prompt](https://github.com/timhatipoglu/prompt-gece-araba-oyunu)
- [Gerçek Ankara sokaklarında dolmuş oyunu, 11 prompt](https://github.com/timhatipoglu/prompt-ankara-dolmus-oyunu)
- [Ankara dolmuşunu diskoya çevirdim](https://github.com/timhatipoglu/prompt-ankara-dolmus-disko)
- [Gerçek Ankara'da dolmuş oyunu, 10 prompt](https://github.com/timhatipoglu/prompt-ankara-on-istek)
- [Bu Adana'yı yapay zekâ yaptı, 10 prompt](https://github.com/timhatipoglu/prompt-adana-yagmur)

## Kaynaklar

- Doku, ağaç ve kaya: Poly Haven, CC0
- Gövde ve hareketler: Quaternius Universal Animation Library, CC0
- Ses efektleri: Kenney ve Freesound, CC0
- Kahraman zırhı ve ejderha: Blender ile bu videolar için yapıldı, MIT
- Anlatım: kendi sesimin yapay zekâ klonu
- Görüntüler: yapay zekâyla yazılan kod

## Lisans

Kod, promptlar ve metinler MIT lisanslıdır (LICENSE). `oyun` klasöründeki 3B model, doku, harita ve sesler yukarıda yazan sahiplerinin lisansıyla paylaşılır; bunları kullanırsan aynı atıfları koru. Video ve GIF MIT kapsamında değildir.

Videoda görünen ad ve logolar sahiplerine aittir; bu deponun o şirketlerle bağlantısı yoktur.
