# tr

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 menu label and adjacent-currency detection. Paste after 1.4.14 publishes.

## Summary

Bir fiyatı vurgulayın, sağ tıklayın ve küçük bir kartta dönüştürülmüş halini görün. Para birimlerinizi bir kez ayarlayın.

## Description

Kanada doları fiyatlı bir otel, euro fiyatlı bir tren bileti veya yen fiyatlı bir uçuş mu ayırtıyorsunuz? Fiyatı vurgulayın, sağ tıklayın ve seçiminizin hemen yanında küçük bir kartta kendi para biriminizde görün.

Sayfayı yenilemek yok. Sitenin para birimi ayarını değiştirip rezervasyon akışındaki yerinizi kaybetmek yok. Dönüştürücü sekmesi açıp sayıyı yeniden yazmak yok.

Nasıl çalışır:

- Bir fiyatı vurgulayın ve sağ tıklayın. Menünün ilk öğesi tek tıklamayla varsayılan hedef para biriminize dönüştürür; fiyat para birimini belirtiyorsa onu algılar.
- Alt menüler her iki yönde de başka para birimleri sunar ve kartın kendisinde tam liste için açılır listeler vardır, bu yüzden para birimlerini değiştirmek asla ikinci bir sağ tıklama gerektirmez.
- Varsayılan kaynak ve hedef para birimlerinizi bir kez, araç çubuğu açılır penceresinde veya karttan ayarlayın. Bunlar menüyü ve Ctrl+Shift+Y klavye kısayolunu yönetir.
- Fiyat para birimini belirtiyorsa, örneğin C$450 veya €525, bu otomatik olarak kullanılır. Yalın bir $450 varsayılanınızı kullanır, çünkü Kanada sitesinde Kanada doları anlamına gelir.
- Yalnızca sayıyı vurgulamak da işe yarar: seçime değen bir para birimi işareti, boşluklara izin verilir, alınır ve vurgulama onu içerecek şekilde genişler.
- "$120 gecelik, toplam $840" gibi bütün bir fiyat bloğunu vurgulayın, her tutar dönüştürülür.
- Sayfadan ayrılmadan sonucu kopyalayın veya çifti değiştirin.

Kurlar, Frankfurter (frankfurter.dev) üzerinden merkez bankalarının günlük referans kurlarıdır ve her kartta tarihleriyle gösterilir. Rezervasyon yaparken fiyatları karşılaştırmak için idealdir. Kartınızı veren kuruluşun kuru biraz farklı olacaktır.

Önce gizlilik: vurguladığınız tutar kendi bilgisayarınızda dönüştürülür ve asla hiçbir yere gönderilmez. Hesap, analiz ve veri toplama yoktur. Uzantı web sitelerine kalıcı erişim istemez; kartını bir sayfada yalnızca siz orada çağırdığınızda gösterebilir.

MIT lisansı altında ücretsiz ve açık kaynaklıdır. Tam kaynak kodu GitHub üzerinde https://github.com/dairong/highlight-currency-converter adresindedir; burada uzantının tam olarak ne yaptığını okuyabilir, sorun bildirebilir veya iyileştirme önerebilirsiniz.
