#!/bin/bash
# ==============================================================
# deploy.sh — Statik dosyaları Ubuntu sunucusuna gönderir
# Kullanım: bash scripts/deploy.sh
# NOT: Bu dosyayı çalıştırılabilir yapmak için:
#       chmod +x scripts/deploy.sh
# ==============================================================

# ─────────────────────────────────────────────────────────────
# 1. PLACEHOLDER DEĞİŞKENLER — Kendi sunucu bilgilerinle değiştir
# ─────────────────────────────────────────────────────────────
SERVER_IP="192.168.1.100"              # Sunucu IP adresi
SERVER_USER="deploy_user"             # SSH kullanıcı adı
SSH_KEY_PATH="~/.ssh/id_rsa"          # SSH özel anahtar yolu
REMOTE_DIR="/var/www/html/"           # Nginx/Apache varsayılan dizini

# ─────────────────────────────────────────────────────────────
# 2. KAYNAK DİZİN — Projedeki statik dosyalar
# ─────────────────────────────────────────────────────────────
LOCAL_SRC="src/"

# ─────────────────────────────────────────────────────────────
# 3. ÖN KONTROLLER
# ─────────────────────────────────────────────────────────────
echo "=========================================="
echo " DAĞITIM BAŞLIYOR"
echo "=========================================="
echo "Hedef Sunucu : ${SERVER_USER}@${SERVER_IP}"
echo "Hedef Dizin   : ${REMOTE_DIR}"
echo "Kaynak Dizin  : ${LOCAL_SRC}"
echo "------------------------------------------"

# Kaynak dizinin var olup olmadığını kontrol et
if [ ! -d "${LOCAL_SRC}" ]; then
    echo "HATA: '${LOCAL_SRC}' dizini bulunamadı!"
    exit 1
fi

# ─────────────────────────────────────────────────────────────
# 4. DOSYA TRANSFERİ — rsync ile senkronizasyon
#    -a : Arşiv modu (izinler, tarihler korunur)
#    -v : Ayrıntılı çıktı
#    -z : Sıkıştırma (transfer hızını artırır)
#    --delete : Sunucudaki eski/silinmiş dosyaları temizle
# ─────────────────────────────────────────────────────────────
rsync -avz --delete \
    -e "ssh -i ${SSH_KEY_PATH} -o StrictHostKeyChecking=no" \
    "${LOCAL_SRC}" \
    "${SERVER_USER}@${SERVER_IP}:${REMOTE_DIR}"

# ─────────────────────────────────────────────────────────────
# 5. SONUÇ KONTROLÜ
# ─────────────────────────────────────────────────────────────
if [ $? -eq 0 ]; then
    echo "=========================================="
    echo " ✅ DAĞITIM BAŞARILI!"
    echo "=========================================="
else
    echo "=========================================="
    echo " ❌ DAĞITIM BAŞARISIZ!"
    echo "=========================================="
    exit 1
fi
