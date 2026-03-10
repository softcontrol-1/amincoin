// src/app.js

// 1. Sahte veri seti (JSON dizisi)
const marketData = [
    { id: "BTC", name: "Bitcoin", price: "$65,230", change: "+2.4%" },
    { id: "ETH", name: "Ethereum", price: "$3,450", change: "-1.2%" },
    { id: "SOL", name: "Solana", price: "$145", change: "+5.6%" },
    { id: "AVAX", name: "Avalanche", price: "$35", change: "-0.8%" }
];

// 2. HTML içindeki hedef kutuyu bul (DOM Manipülasyonu)
const container = document.getElementById("market-data");

// 3. Verileri dön ve her biri için bir kart oluşturup kutuya at
marketData.forEach(coin => {
    // Yeni bir div elementi yarat
    const card = document.createElement("div");
    card.className = "card"; // CSS'teki .card özelliklerini alması için

    // Yükselişte yeşil, düşüşte kırmızı renk veren basit bir şart
    const color = coin.change.startsWith('+') ? '#00ff88' : '#ff4444';

    // Kartın içine basılacak HTML kalıbı
    card.innerHTML = `
        <h3 style="color: var(--metin-gri);">${coin.name} (${coin.id})</h3>
        <h2 style="margin: 10px 0;">${coin.price}</h2>
        <p style="color: ${color}; font-weight: bold;">${coin.change}</p>
    `;

    // Oluşturulan kartı ana ekrana (market-data içine) yerleştir
    container.appendChild(card);
});