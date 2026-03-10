// ==============================================================
// Jenkinsfile — Statik Kripto Dashboard CI/CD Pipeline
// NOT: Bu proje saf HTML/CSS/JS olduğu için npm, node veya
//      derleme (build) adımı YOKTUR. Sadece dosya transferi yapar.
// ==============================================================

pipeline {
    agent any

    // ─────────────────────────────────────────────────────────
    // ORTAM DEĞİŞKENLERİ
    // Jenkins Credentials üzerinden SSH anahtarını çek
    // ─────────────────────────────────────────────────────────
    environment {
        SERVER_IP   = '192.168.1.100'       // Hedef sunucu IP
        SERVER_USER = 'deploy_user'         // SSH kullanıcı adı
        SSH_KEY     = credentials('ssh-key-deploy') // Jenkins'te tanımlı SSH credential ID
    }

    stages {

        // ═══════════════════════════════════════════════════
        // AŞAMA 1: HAZIRLIK
        // Çalışma alanını temizle ve Git reposunu çek
        // ═══════════════════════════════════════════════════
        stage('Hazırlık') {
            steps {
                echo '🧹 Çalışma alanı temizleniyor...'
                cleanWs()

                echo '📥 Git reposu çekiliyor...'
                checkout scm
            }
        }

        // ═══════════════════════════════════════════════════
        // AŞAMA 2: DAĞITIM
        // deploy.sh ile dosyaları Ubuntu sunucusuna gönder
        // ═══════════════════════════════════════════════════
        stage('Dağıtım') {
            steps {
                echo '🚀 Dağıtım scripti çalıştırılıyor...'

                // Scripti çalıştırılabilir yap ve başlat
                sh '''
                    chmod +x scripts/deploy.sh
                    bash scripts/deploy.sh
                '''
            }
        }
    }

    // ─────────────────────────────────────────────────────────
    // PIPELINE SONRASI EYLEMLER
    // ─────────────────────────────────────────────────────────
    post {
        success {
            echo '✅ Pipeline başarıyla tamamlandı! Dosyalar sunucuya aktarıldı.'
        }
        failure {
            echo '❌ Pipeline başarısız oldu! Logları kontrol edin.'
        }
    }
}
