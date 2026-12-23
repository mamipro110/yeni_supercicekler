let kullanicilar = JSON.parse(localStorage.getItem("superCiceklerKullanicilar")) || [];
let aktifDogrulamaKodu = "";

document.addEventListener("DOMContentLoaded", () => {
    const kayitBtn = document.getElementById("kayit-btn");
    const girisBtn = document.getElementById("giris-btn");
    const infoBar = document.getElementById("info-bar");

    if (!kayitBtn || !girisBtn) return;

    yeniKodUret();

    const aktifKullanici = JSON.parse(localStorage.getItem("superCiceklerAktifKullanici"));
    if (aktifKullanici && infoBar) {
        infoBar.textContent = `Hoş geldiniz, ${aktifKullanici.adSoyad}!`;
    }

    kayitBtn.addEventListener("click", () => {
        const adSoyad = document.getElementById("kayit-ad").value.trim();
        const sifre = document.getElementById("kayit-sifre").value;
        const sifre2 = document.getElementById("kayit-sifre2").value;
        const eposta = document.getElementById("kayit-eposta").value.trim();

        if (!adSoyad || !sifre || !sifre2 || !eposta) {
            alert("Lütfen tüm kayıt alanlarını doldurun.");
            return;
        }

        if (sifre !== sifre2) {
            alert("Şifreler birbiriyle eşleşmiyor!");
            return;
        }

        const varMi = kullanicilar.some(u => u.adSoyad.toLowerCase() === adSoyad.toLowerCase() || u.eposta === eposta);
        if (varMi) {
            alert("Bu Ad Soyad veya E-posta ile zaten kayıt olunmuş.");
            return;
        }

        kullanicilar.push({ adSoyad, sifre, eposta });
        localStorage.setItem("superCiceklerKullanicilar", JSON.stringify(kullanicilar));

        alert("Kaydınız başarıyla oluşturuldu! Sol taraftan giriş yapabilirsiniz.");
        document.getElementById("kayit-ad").value = "";
        document.getElementById("kayit-sifre").value = "";
        document.getElementById("kayit-sifre2").value = "";
        document.getElementById("kayit-eposta").value = "";
    });

    girisBtn.addEventListener("click", () => {
        const adSoyad = document.getElementById("giris-ad").value.trim();
        const sifre = document.getElementById("giris-sifre").value;
        const girilenKod = document.getElementById("giris-kod").value.trim();

        if (!adSoyad || !sifre || !girilenKod) {
            alert("Lütfen Ad Soyad, şifre ve doğrulama kodunu girin.");
            return;
        }

        if (girilenKod !== aktifDogrulamaKodu) {
            alert("Doğrulama kodu hatalı! Yeni kod oluşturuldu.");
            document.getElementById("giris-kod").value = "";
            yeniKodUret();
            return;
        }

        const bulunan = kullanicilar.find(u => u.adSoyad.toLowerCase() === adSoyad.toLowerCase() && u.sifre === sifre);
        if (!bulunan) {
            alert("Ad Soyad veya şifre hatalı!");
            yeniKodUret();
            return;
        }

        localStorage.setItem("superCiceklerAktifKullanici", JSON.stringify(bulunan));
        if (infoBar) {
            infoBar.textContent = `Hoş geldiniz, ${bulunan.adSoyad}!`;
        }
        alert(`Giriş başarılı! Hoş geldiniz, ${bulunan.adSoyad}.`);
        document.getElementById("giris-sifre").value = "";
        document.getElementById("giris-kod").value = "";
        yeniKodUret();
    });
});

function yeniKodUret() {
    const kodEl = document.getElementById("kod-goster");
    if (!kodEl) return;
    aktifDogrulamaKodu = Math.floor(1000 + Math.random() * 9000).toString();
    kodEl.textContent = aktifDogrulamaKodu;
}
