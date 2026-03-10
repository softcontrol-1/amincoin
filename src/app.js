// ============================================================
// src/app.js — Çoklu Coin Destekli Finans Kokpiti Motoru
// Teknoloji: Vanilla JS + localStorage (Framework yok)
// ============================================================

// ─────────────────────────────────────────────────────────────
// 1. COIN VERİTABANI — Sabit fiyatlar ve localStorage anahtarları
// ─────────────────────────────────────────────────────────────
const COINS = [
    { id: "myBTC", name: "Bitcoin", ticker: "BTC", price: 2150000, buyAmount: 0.01 },
    { id: "myETH", name: "Ethereum", ticker: "ETH", price: 85000, buyAmount: 0.1 },
    { id: "mySOL", name: "Solana", ticker: "SOL", price: 4500, buyAmount: 1 },
    { id: "myDOGE", name: "Dogecoin", ticker: "DOGE", price: 8.5, buyAmount: 1000 },
    { id: "myPEPE", name: "Pepe", ticker: "PEPE", price: 0.035, buyAmount: 100000 }
];

// ─────────────────────────────────────────────────────────────
// 2. localStorage BAŞLATICI
// İlk ziyarette TRY bakiyesini ve tüm coinleri sıfır olarak oluştur
// ─────────────────────────────────────────────────────────────
if (!localStorage.getItem("tryBalance")) {
    localStorage.setItem("tryBalance", "100000"); // 100.000 TL başlangıç
}

COINS.forEach(coin => {
    if (!localStorage.getItem(coin.id)) {
        localStorage.setItem(coin.id, "0");
    }
});

// ─────────────────────────────────────────────────────────────
// 3. GÜNCEL BAKİYELERİ OKUMA
// ─────────────────────────────────────────────────────────────
let currentTRY = parseFloat(localStorage.getItem("tryBalance"));

/**
 * Belirli bir coinin güncel miktarını localStorage'dan okur.
 * @param {string} coinId — localStorage anahtarı (ör. "myBTC")
 * @returns {number}
 */
function getCoinBalance(coinId) {
    return parseFloat(localStorage.getItem(coinId)) || 0;
}

// ─────────────────────────────────────────────────────────────
// 4. KOKPİT SAYFASI — Piyasa Kartları (#market-data)
// Her coin için bir kart oluştur: Ad, Fiyat, Al Butonu
// ─────────────────────────────────────────────────────────────
const marketContainer = document.getElementById("market-data");

if (marketContainer) {
    marketContainer.innerHTML = "";

    COINS.forEach(coin => {
        const balance = getCoinBalance(coin.id);
        const cost = coin.price * coin.buyAmount;

        // Kart elemanı oluştur
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3 style="color: var(--metin-gri); margin-bottom: 6px;">
                ${coin.name} (${coin.ticker})
            </h3>
            <h2 style="margin: 8px 0; font-size: 1.4rem;">
                ₺${coin.price.toLocaleString("tr-TR")}
            </h2>
            <p style="color: var(--metin-gri); font-size: 0.85rem; margin-bottom: 4px;">
                Eldeki: ${balance.toLocaleString("tr-TR", { maximumFractionDigits: 6 })} ${coin.ticker}
            </p>
            <p style="color: var(--metin-gri); font-size: 0.85rem; margin-bottom: 12px;">
                TRY Bakiye: ₺${currentTRY.toLocaleString("tr-TR")}
            </p>
            <button
                class="buy-btn"
                data-coin-id="${coin.id}"
                data-buy-amount="${coin.buyAmount}"
                data-cost="${cost}"
                style="
                    padding: 10px 16px;
                    background: var(--sari-ana);
                    color: var(--siyah-ana);
                    border: none;
                    cursor: pointer;
                    border-radius: 5px;
                    font-weight: bold;
                    width: 100%;
                    font-size: 0.9rem;
                    transition: opacity 0.2s;
                "
            >
                ${coin.buyAmount.toLocaleString("tr-TR")} ${coin.ticker} Al — ₺${cost.toLocaleString("tr-TR")}
            </button>
        `;

        marketContainer.appendChild(card);
    });

    // ── ALIM MOTORU ──
    // Tüm "Al" butonlarına tek seferde event listener bağla
    document.querySelectorAll(".buy-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const coinId = btn.dataset.coinId;
            const buyAmount = parseFloat(btn.dataset.buyAmount);
            const cost = parseFloat(btn.dataset.cost);

            // Bakiye kontrolü
            if (currentTRY < cost) {
                alert("❌ Hata: Yetersiz TRY Bakiyesi!");
                return;
            }

            // İşlemi gerçekleştir
            currentTRY -= cost;
            const newCoinBalance = getCoinBalance(coinId) + buyAmount;

            // localStorage güncelle
            localStorage.setItem("tryBalance", currentTRY.toString());
            localStorage.setItem(coinId, newCoinBalance.toString());

            alert("✅ İşlem Başarılı! Alım gerçekleşti.");
            location.reload(); // Sayfayı yenile — senkronizasyon
        });
    });
}

// ─────────────────────────────────────────────────────────────
// 5. CÜZDAN SAYFASI — Varlık Tablosu (#wallet-data)
// Bakiyesi > 0 olan coinleri listele + Sat butonu + Toplam satırı
// ─────────────────────────────────────────────────────────────
const walletContainer = document.getElementById("wallet-data");

if (walletContainer) {
    walletContainer.innerHTML = "";

    let totalPortfolioValue = currentTRY; // TRY zaten portföyün parçası

    // ── Kripto varlık satırları ──
    COINS.forEach(coin => {
        const balance = getCoinBalance(coin.id);

        // Bakiyesi 0 olan coinleri gösterme
        if (balance <= 0) return;

        const value = balance * coin.price;
        totalPortfolioValue += value;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>${coin.name} (${coin.ticker})</td>
            <td>${balance.toLocaleString("tr-TR", { maximumFractionDigits: 6 })} ${coin.ticker}</td>
            <td>₺${value.toLocaleString("tr-TR", { maximumFractionDigits: 2 })}</td>
            <td>
                <button
                    class="sell-btn"
                    data-coin-id="${coin.id}"
                    data-ticker="${coin.ticker}"
                    data-price="${coin.price}"
                    data-balance="${balance}"
                    style="
                        padding: 6px 14px;
                        background: #e74c3c;
                        color: #fff;
                        border: none;
                        cursor: pointer;
                        border-radius: 5px;
                        font-weight: bold;
                        font-size: 0.8rem;
                        transition: opacity 0.2s;
                    "
                >
                    Tümünü Sat
                </button>
            </td>
        `;
        walletContainer.appendChild(row);
    });

    // ── Nakit (TRY) satırı ──
    const tryRow = document.createElement("tr");
    tryRow.innerHTML = `
        <td>Türk Lirası (TRY)</td>
        <td>—</td>
        <td>₺${currentTRY.toLocaleString("tr-TR", { maximumFractionDigits: 2 })}</td>
        <td></td>
    `;
    walletContainer.appendChild(tryRow);

    // ── Toplam Portföy Değeri satırı ──
    const totalRow = document.createElement("tr");
    totalRow.innerHTML = `
        <td style="color: var(--sari-ana); font-weight: bold; border-top: 2px solid var(--sari-ana);">
            TOPLAM PORTFÖY DEĞERİ
        </td>
        <td style="border-top: 2px solid var(--sari-ana);">—</td>
        <td style="color: var(--sari-ana); font-weight: bold; border-top: 2px solid var(--sari-ana);">
            ₺${totalPortfolioValue.toLocaleString("tr-TR", { maximumFractionDigits: 2 })}
        </td>
        <td style="border-top: 2px solid var(--sari-ana);"></td>
    `;
    walletContainer.appendChild(totalRow);

    // ── SATIM MOTORU ──
    // Tüm "Sat" butonlarına event listener bağla
    document.querySelectorAll(".sell-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const coinId = btn.dataset.coinId;
            const ticker = btn.dataset.ticker;
            const price = parseFloat(btn.dataset.price);
            const balance = parseFloat(btn.dataset.balance);

            if (balance <= 0) {
                alert("❌ Hata: Satılacak varlık yok!");
                return;
            }

            // Tüm bakiyeyi TRY'ye çevir
            const revenue = balance * price;
            currentTRY += revenue;

            // localStorage güncelle
            localStorage.setItem("tryBalance", currentTRY.toString());
            localStorage.setItem(coinId, "0");

            alert(
                `✅ Satış Başarılı!\n` +
                `${balance.toLocaleString("tr-TR", { maximumFractionDigits: 6 })} ${ticker} satıldı.\n` +
                `Kazanılan: ₺${revenue.toLocaleString("tr-TR", { maximumFractionDigits: 2 })}`
            );
            location.reload(); // Sayfayı yenile — senkronizasyon
        });
    });
}
// Ayarlar Sayfası: Sistemi Sıfırlama Motoru
const resetBtn = document.getElementById("reset-btn");
if (resetBtn) {
    resetBtn.addEventListener("click", () => {
        // Kullanıcıdan son bir onay al
        const onay = confirm("Tüm bakiyen ve coinlerin silinecek. Emin misin?");
        if (onay) {
            localStorage.clear(); // Tarayıcı hafızasını yok et
            alert("Sistem başarıyla sıfırlandı.");
            window.location.href = "index.html"; // Ana sayfaya fırlat
        }
    });
}