# tr

Prepared for the Chrome Web Store dashboard. Not yet applied: the extension was submitted as version 1.3.2 on December 28, 2026 and is pending review, so it is not on the Chrome Web Store yet. Paste these after the first release is published.

## Summary

Bir fiyatı vurgulayın, sağ tıklayın ve küçük bir kartta dönüştürülmüş halini görün. Para birimlerinizi bir kez ayarlayın.

## Description

Kanada doları fiyatlı bir otel, euro fiyatlı bir tren bileti veya yen fiyatlı bir uçuş mu ayırtıyorsunuz? Fiyatı vurgulayın, sağ tıklayın ve seçiminizin hemen yanında küçük bir kartta kendi para biriminizde görün.

Sayfayı yenilemek yok. Sitenin para birimi ayarını değiştirip rezervasyon akışındaki yerinizi kaybetmek yok. Dönüştürücü sekmesi açıp sayıyı yeniden yazmak yok.

Nasıl çalışır:

- Bir fiyatı vurgulayın ve sağ tıklayın. Menünün ilk öğesi, varsayılan para birimlerinizle, örneğin CAD ile USD arasında, tek tıklamayla dönüştürür.
- Alt menüler her iki yönde de başka para birimleri sunar ve kartın kendisinde tam liste için açılır listeler vardır, bu yüzden para birimlerini değiştirmek asla ikinci bir sağ tıklama gerektirmez.
- Varsayılan kaynak ve hedef para birimlerinizi bir kez, araç çubuğu açılır penceresinde veya karttan ayarlayın. Bunlar menüyü ve Ctrl+Shift+Y klavye kısayolunu yönetir.
- Fiyat para birimini belirtiyorsa, örneğin C$450 veya €525, bu otomatik olarak kullanılır. Yalın bir $450 varsayılanınızı kullanır, çünkü Kanada sitesinde Kanada doları anlamına gelir.
- "$120 gecelik, toplam $840" gibi bütün bir fiyat bloğunu vurgulayın, her tutar dönüştürülür.
- Sayfadan ayrılmadan sonucu kopyalayın veya çifti değiştirin.

Kurlar, Frankfurter (frankfurter.dev) üzerinden merkez bankalarının günlük referans kurlarıdır ve her kartta tarihleriyle gösterilir. Rezervasyon yaparken fiyatları karşılaştırmak için idealdir. Kartınızı veren kuruluşun kuru biraz farklı olacaktır.

Önce gizlilik: vurguladığınız tutar kendi bilgisayarınızda dönüştürülür ve asla hiçbir yere gönderilmez. Hesap, analiz ve veri toplama yoktur. Uzantı web sitelerine kalıcı erişim istemez; kartını bir sayfada yalnızca siz orada çağırdığınızda gösterebilir.

MIT lisansı altında ücretsiz ve açık kaynaklıdır. Tam kaynak kodu GitHub üzerinde https://github.com/dairong/highlight-currency-converter adresindedir; burada uzantının tam olarak ne yaptığını okuyabilir, sorun bildirebilir veya iyileştirme önerebilirsiniz.
