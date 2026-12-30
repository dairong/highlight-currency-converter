# fil

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

I-highlight ang presyo, i-right-click, tingnan ang conversion sa maliit na card. Itakda ang currency minsan, palitan anumang oras.

## Description

Nagbu-book ka ba ng hotel na presyo sa Canadian dollars, tiket ng tren sa euro, o flight sa yen? I-highlight ang presyo, i-right-click, at tingnan ito sa currency mo sa maliit na card sa tabi mismo ng pinili mo.

Walang pag-refresh ng page. Walang pagpapalit ng currency setting ng site at pagkawala ng puwesto mo sa booking. Walang pagbukas ng converter tab at pag-type ulit ng numero.

Paano ito gumagana:

- I-highlight ang anumang presyo at i-right-click. Ang unang item sa menu ay nagko-convert sa isang click papunta sa default mong target na currency, at tinutukoy nito ang currency ng presyo kapag binanggit ito.
- Nag-aalok ang mga submenu ng ibang currency sa alinmang direksyon, at may dropdown ang card mismo para sa buong listahan, kaya hindi kailanman kailangan ng pangalawang right-click para magpalit ng currency.
- Itakda nang minsan ang default mong convert-from at convert-to na currency, sa toolbar popup o mula sa card. Sila ang nagpapatakbo sa menu at sa Ctrl+Shift+Y keyboard shortcut (maaaring baguhin sa Mga Setting).
- Kung binanggit ng presyo ang currency nito, tulad ng C$450 o €525, awtomatiko itong ginagamit. Ang $450 lang ay gumagamit ng default mo, dahil sa Canadian site ibig sabihin nito ay Canadian dollars.
- Gumagana rin kung numero lang ang i-highlight: ang currency marker na dumidikit sa selection, kahit may espasyo, ay napupulot at lumalawak ang highlight para isama ito.
- I-highlight ang buong bloke ng presyo, tulad ng "$120 bawat gabi, $840 kabuuan", at bawat numero ay mako-convert.
- Kopyahin ang resulta, o ipalit ang pares, nang hindi umaalis sa page.

Ang mga rate ay arawang reference rate mula sa mga central bank sa pamamagitan ng Frankfurter (frankfurter.dev), ipinapakita kasama ang petsa sa bawat card. Mainam ang mga ito sa paghahambing ng presyo habang nagbu-book ka. Medyo magkaiba ang rate ng card issuer mo.

Privacy muna: ang halagang i-highlight mo ay kino-convert sa sarili mong computer at hindi kailanman ipinapadala kahit saan. Walang account, walang analytics, at walang pangongolekta ng data. Hindi humihingi ang extension ng permanenteng access sa mga website; maaari lang nitong iguhit ang card sa page kapag tinawag mo ito roon.

- Nagko-convert din ang popup sa toolbar ng halagang itype mo, at pinupunan ito mula sa kasalukuyang seleksyon mo kung mayroon. Ipinapakita ng Mga Setting ang shortcut na itinalaga ng Chrome, at hinahayaan ng Baguhin ang shortcut na i-edit o burahin ito.

- Sumusuporta ng 30 currency at nagbabasa ng North American at European na format ng numero. Ang interface ay nasa 54 na locale, kabilang ang right-to-left na Arabic, Persian, at Hebrew, at sumusunod sa light o dark mode. Gumagana sa iframe; sa mga pahinang hindi makapagguhit ang mga extension, bumubukas ang conversion sa maliit na popup window.

- Naka-cache ang mga rate nang 20 oras. Kung mabigo ang refresh, ginagamit ang huling na-save na talahanayan at sinasabi ng card na luma na ito. Maaaring magtakda ng opsyonal na custom rate server sa Mga Setting, na may Frankfurter bilang fallback. Nakakatulong ang Kopyahin ang diagnostics sa popup sa mga bug report at walang seleksyong teksto o halaga.

Libre at open source sa ilalim ng MIT licence. Ang buong source code ay nasa GitHub sa https://github.com/dairong/highlight-currency-converter, kung saan mababasa mo kung ano talaga ang ginagawa ng extension, makapag-uulat ng problema, o makapagmumungkahi ng pagpapabuti.

Isang paalala tungkol sa babala ng Chrome sa pag-install: kung gumagamit ka ng Enhanced protection, maaaring sabihin ng Chrome na hindi pinagkakatiwalaan ng Enhanced Safe Browsing ang extension na ito. Iyon ang karaniwang abiso ng Google para sa bagong developer sa Chrome Web Store, at ayon sa Google, karaniwang ilang buwan ang kailangan para maitatag ang tiwala. Hindi ito pagtuklas ng malware o paglabag sa patakaran.
