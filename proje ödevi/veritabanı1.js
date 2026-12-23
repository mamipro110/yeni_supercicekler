let sepet = JSON.parse(localStorage.getItem("superCiceklerSepet")) || [];

document.addEventListener("DOMContentLoaded", () => {
    sepetiGuncelle();

    document.querySelectorAll('.qty-input').forEach(input => {
        input.addEventListener('input', function() {
            const box = this.closest('.product-box');
            const unitPrice = parseInt(box.getAttribute('data-price'));
            const qty = parseInt(this.value) || 0;
            box.querySelector('.total-price').textContent = 'Toplam: ' + (unitPrice * qty) + ' TL';
        });
    });

    document.querySelectorAll('.add-to-cart:not([disabled])').forEach(btn => {
        btn.addEventListener('click', function() {
            const box = this.closest('.product-box');
            const ad = box.querySelector('h3').textContent.trim();
            const birimFiyat = parseInt(box.getAttribute('data-price'));
            const adet = parseInt(box.querySelector('.qty-input').value) || 1;

            if (adet <= 0) return;

            const mevcut = sepet.find(item => item.ad === ad);
            if (mevcut) {
                mevcut.adet += adet;
            } else {
                sepet.push({ ad, birimFiyat, adet });
            }

            kaydetVeGuncelle();
        });
    });
});

function sepetiGuncelle() {
    const liste = document.getElementById("sepet-listesi");
    const adetSpan = document.getElementById("sepet-adet");
    const toplamSpan = document.getElementById("genel-toplam");

    if (!liste) return;

    liste.innerHTML = "";
    let toplamAdet = 0;
    let genelToplam = 0;

    if (sepet.length === 0) {
        liste.innerHTML = "<li>Sepetiniz şu an boş.</li>";
    } else {
        sepet.forEach((urun, index) => {
            const araToplam = urun.birimFiyat * urun.adet;
            toplamAdet += urun.adet;
            genelToplam += araToplam;

            const li = document.createElement("li");
            li.innerHTML = `<span>${urun.ad} (${urun.adet}x)</span> <span>${araToplam} TL <button class="sil-btn" onclick="urunuSil(${index})">x</button></span>`;
            liste.appendChild(li);
        });
    }

    adetSpan.textContent = toplamAdet;
    toplamSpan.textContent = genelToplam;
}

function urunuSil(index) {
    sepet.splice(index, 1);
    kaydetVeGuncelle();
}

function satinAl() {
    if (sepet.length === 0) {
        alert("Sepetiniz boş! Lütfen önce çiçek ekleyin.");
        return;
    }

    const toplamTutar = document.getElementById("genel-toplam").textContent;
    alert(`Çiçekleriniz satın alındı! Toplam Tutar: ${toplamTutar} TL`);

    sepet = [];
    kaydetVeGuncelle();
}

function kaydetVeGuncelle() {
    localStorage.setItem("superCiceklerSepet", JSON.stringify(sepet));
    sepetiGuncelle();
}
