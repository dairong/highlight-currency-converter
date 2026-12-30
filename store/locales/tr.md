# tr

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Bir fiyatı vurgulayın, sağ tıklayın ve küçük bir kartta dönüştürülmüş halini görün. Para birimlerinizi bir kez ayarlayın.

## Description

Kanada doları fiyatlı bir otel, euro fiyatlı bir tren bileti veya yen fiyatlı bir uçuş mu ayırtıyorsunuz? Fiyatı vurgulayın, sağ tıklayın ve seçiminizin hemen yanında küçük bir kartta kendi para biriminizde görün.

Sayfayı yenilemek yok. Sitenin para birimi ayarını değiştirip rezervasyon akışındaki yerinizi kaybetmek yok. Dönüştürücü sekmesi açıp sayıyı yeniden yazmak yok.

Nasıl çalışır:

- Bir fiyatı vurgulayın ve sağ tıklayın. Menünün ilk öğesi tek tıklamayla varsayılan hedef para biriminize dönüştürür; fiyat para birimini belirtiyorsa onu algılar.
- Alt menüler her iki yönde de başka para birimleri sunar ve kartın kendisinde tam liste için açılır listeler vardır, bu yüzden para birimlerini değiştirmek asla ikinci bir sağ tıklama gerektirmez.
- Varsayılan kaynak ve hedef para birimlerinizi bir kez, araç çubuğu açılır penceresinde veya karttan ayarlayın. Bunlar menüyü ve Ctrl+Shift+Y klavye kısayolunu yönetir (Ayarlar’dan değiştirilebilir).
- Fiyat para birimini belirtiyorsa, örneğin C$450 veya €525, bu otomatik olarak kullanılır. Yalın bir $450 varsayılanınızı kullanır, çünkü Kanada sitesinde Kanada doları anlamına gelir.
- Yalnızca sayıyı vurgulamak da işe yarar: seçime değen bir para birimi işareti, boşluklara izin verilir, alınır ve vurgulama onu içerecek şekilde genişler.
- "$120 gecelik, toplam $840" gibi bütün bir fiyat bloğunu vurgulayın, her tutar dönüştürülür.
- Sayfadan ayrılmadan sonucu kopyalayın veya çifti değiştirin.

Kurlar, Frankfurter (frankfurter.dev) üzerinden merkez bankalarının günlük referans kurlarıdır ve her kartta tarihleriyle gösterilir. Rezervasyon yaparken fiyatları karşılaştırmak için idealdir. Kartınızı veren kuruluşun kuru biraz farklı olacaktır.

Önce gizlilik: vurguladığınız tutar kendi bilgisayarınızda dönüştürülür ve asla hiçbir yere gönderilmez. Hesap, analiz ve veri toplama yoktur. Uzantı web sitelerine kalıcı erişim istemez; kartını bir sayfada yalnızca siz orada çağırdığınızda gösterebilir.

- Araç çubuğu penceresi yazdığınız tutarı da dönüştürür ve varsa geçerli seçiminizden önceden doldurur. Ayarlar, Chrome’un atadığı kısayolu gösterir; Kısayolu değiştir ile düzenleyebilir veya silebilirsiniz.

- 30 para birimini destekler ve Kuzey Amerika ile Avrupa sayı biçimlerini okur. Arayüz, sağdan sola Arapça, Farsça ve İbranice dahil 54 dilde sunulur ve açık veya koyu modu izler. iframe içinde çalışır; uzantıların çizim yapamadığı sayfalarda dönüşüm küçük bir açılır pencerede açılır.

- Kurlar 20 saat önbelleğe alınır. Yenileme başarısız olursa son kaydedilen tablo kullanılır ve kart eski olduğunu belirtir. Ayarlar’da isteğe bağlı özel kur sunucusu belirtilebilir, yedek olarak Frankfurter kullanılır. Penceredeki Tanılamayı kopyala hata raporlarına yardımcı olur; seçili metin veya tutar içermez.

MIT lisansı altında ücretsiz ve açık kaynaklıdır. Tam kaynak kodu GitHub üzerinde https://github.com/dairong/highlight-currency-converter adresindedir; burada uzantının tam olarak ne yaptığını okuyabilir, sorun bildirebilir veya iyileştirme önerebilirsiniz.

Chrome'un yükleme uyarısı hakkında bir not: Gelişmiş korumayı kullanıyorsanız Chrome, bu uzantının Enhanced Safe Browsing tarafından güvenilir bulunmadığını söyleyebilir. Bu, Chrome Web Mağazası'ndaki yeni bir geliştirici için Google'ın standart bildirimidir ve Google, güvenin oluşmasının genellikle birkaç ay sürdüğünü belirtir. Bu, kötü amaçlı yazılım veya politika bulgusu değildir.
