# fr

Prepared for the Chrome Web Store dashboard. Refreshed for version 1.4.14 capabilities, menu label, adjacent-currency detection, and changeable shortcut. Paste after 1.4.14 publishes.

## Summary

Surlignez un prix, clic droit, et voyez la conversion dans une petite carte. Devises par défaut à définir une fois.

## Description

Vous réservez un hôtel en dollars canadiens, un billet de train en euros ou un vol en yens ? Surlignez le prix, faites un clic droit et voyez-le dans votre propre devise, dans une petite carte juste à côté de votre sélection.

Pas de rechargement de la page. Pas de changement de devise sur le site qui vous fait perdre votre place dans la réservation. Pas d'onglet de convertisseur à ouvrir ni de nombre à retaper.

Comment ça marche :

- Surlignez n'importe quel prix et faites un clic droit. Le premier élément du menu convertit en un clic vers votre devise cible par défaut, en détectant la devise du prix lorsqu'elle est indiquée.
- Des sous-menus proposent d'autres devises dans les deux sens, et la carte elle-même a des listes déroulantes pour la liste complète, donc changer de devise ne demande jamais un second clic droit.
- Définissez une fois vos devises par défaut, de départ et d'arrivée, dans la fenêtre de la barre d'outils ou depuis la carte. Elles commandent le menu et le raccourci clavier Ctrl+Shift+Y (modifiable dans les Paramètres).
- Si le prix nomme sa devise, comme C$450 ou €525, elle est utilisée automatiquement. Un simple $450 utilise votre devise par défaut, car sur un site canadien, il signifie des dollars canadiens.
- Surligner uniquement le nombre fonctionne aussi : un symbole de devise qui touche la sélection, espaces compris, est repéré et le surlignage s'étend pour l'inclure.
- Surlignez tout un bloc de prix, comme « $120 par nuit, $840 au total », et chaque montant est converti.
- Copiez le résultat ou inversez la paire sans quitter la page.

Les taux sont les taux de référence quotidiens des banques centrales via Frankfurter (frankfurter.dev), affichés avec leur date sur chaque carte. Ils sont parfaits pour comparer les prix pendant une réservation. Le taux de votre émetteur de carte différera un peu.

La vie privée d'abord : le montant surligné est converti sur votre propre ordinateur et n'est jamais envoyé nulle part. Il n'y a ni compte, ni analyse, ni collecte de données. L'extension ne demande aucun accès permanent aux sites ; elle ne peut afficher sa carte sur une page que lorsque vous l'y invoquez.

- La fenêtre de la barre d’outils convertit aussi un montant saisi et le préremplit à partir de votre sélection actuelle s’il y en a une. Les Paramètres montrent le raccourci attribué par Chrome, et Modifier le raccourci permet de le changer ou de l’effacer.

- Prend en charge 30 devises et lit les formats de nombres nord-américains et européens. L’interface existe en 54 langues, dont l’arabe, le persan et l’hébreu de droite à gauche, et suit le mode clair ou sombre. Fonctionne dans les iframes ; sur les pages où les extensions ne peuvent pas s’afficher, la conversion s’ouvre dans une petite fenêtre.

- Les taux sont mis en cache 20 heures. Si l’actualisation échoue, le dernier tableau enregistré est utilisé et la carte indique qu’il est ancien. Un serveur de taux personnalisé facultatif peut être défini dans les Paramètres, avec Frankfurter en secours. Copier les diagnostics dans la fenêtre aide pour les rapports de bogue, sans texte sélectionné ni montants.

Gratuite et open source sous licence MIT. Le code source complet est sur GitHub à https://github.com/dairong/highlight-currency-converter, où vous pouvez lire exactement ce que fait l'extension, signaler un problème ou suggérer une amélioration.

Une remarque sur l'avertissement d'installation de Chrome : si vous utilisez la protection renforcée, Chrome peut indiquer que cette extension n'est pas approuvée par Enhanced Safe Browsing. Il s'agit de l'avis habituel de Google pour un nouveau développeur du Chrome Web Store, et Google indique que la confiance prend généralement quelques mois à s'établir. Ce n'est ni une détection de logiciel malveillant ni un constat de politique.
