/* Interface texts. Order: English, German, Italian, Polish, Czech */
const LANGS = ['en','de','it','pl','cs','nl','ru','uk','sv'];
const KINDS = {"Almond": ["Almond", "Mandel", "Mandorla", "Migdał", "Mandle", "Amandel", "Миндаль", "Мигдаль"], "Black seed": ["Black seed", "Schwarzkümmel", "Cumino nero", "Czarnuszka", "Černucha", "Zwarte komijn", "Чёрный тмин", "Чорний кмин"], "Coconut": ["Coconut", "Kokos", "Cocco", "Kokos", "Kokos", "Kokos", "Кокос", "Кокос"], "Argan": ["Argan", "Argan", "Argan", "Argan", "Argan", "Argan", "Арган", "Арган"], "Gergir (rocket)": ["Gergir (rocket)", "Gergir (Rucola)", "Gergir (rucola)", "Gergir (rukola)", "Gergir (rukola)", "Gergir (rucola)", "Гергир (руккола)", "Гергір (рукола)"], "Cactus and olive": ["Cactus and olive", "Kaktus und Olive", "Cactus e oliva", "Kaktus i oliwka", "Kaktus a oliva", "Cactus en olijf", "Кактус и олива", "Кактус і олива"], "Henna, almond and aloe vera": ["Henna, almond and aloe vera", "Henna, Mandel und Aloe vera", "Henné, mandorla e aloe vera", "Henna, migdał i aloes", "Henna, mandle a aloe vera", "Henna, amandel en aloë vera", "Хна, миндаль и алоэ вера", "Хна, мигдаль і алое вера"], "Shea butter": ["Shea butter", "Sheabutter", "Burro di karité", "Masło shea", "Bambucké máslo", "Sheaboter", "Масло ши", "Масло ши"]};
const TR = {}; /* filled by t-<language>.js */
const T = {
  home:['Home','Start','Home','Start','Domů'],
  shop:['Shop','Shop','Negozio','Sklep','Obchod'],
  about:['About us','Über uns','Chi siamo','O nas','O nás'],
  guides:['Guides','Ratgeber','Guide','Poradniki','Rady'],
  ordering:['How to order','So bestellst du','Come ordinare','Jak zamówić','Jak objednat'],
  contact:['Contact us','Kontakt','Contatti','Kontakt','Kontakt'],
  cats:['Categories','Kategorien','Categorie','Kategorie','Kategorie'],
  menu:['Menu','Menü','Menu','Menu','Menu'],
  close:['Close','Schließen','Chiudi','Zamknij','Zavřít'],
  search:['Search products','Produkte suchen','Cerca prodotti','Szukaj produktów','Hledat produkty'],
  wish:['Wishlist','Merkliste','Preferiti','Ulubione','Oblíbené'],
  cart:['Cart','Warenkorb','Carrello','Koszyk','Košík'],
  strip1:['Buy 2 of the same, save 10%','2 gleiche kaufen, 10% sparen','2 uguali, 10% di sconto','2 takie same: 10% taniej','2 stejné: sleva 10 %'],
  strip2:['Buy 3 of the same, save 20%','3 gleiche kaufen, 20% sparen','3 uguali, 20% di sconto','3 takie same: 20% taniej','3 stejné: sleva 20 %'],
  strip3:['Order on WhatsApp, collect in the resort','Per WhatsApp bestellen, im Resort abholen','Ordina su WhatsApp, ritira nel resort','Zamów przez WhatsApp, odbierz w hotelu','Objednejte přes WhatsApp, vyzvedněte v resortu'],
  strip4:['Nothing to pay online','Keine Online-Zahlung','Nessun pagamento online','Bez płatności online','Bez platby online'],
  h1:['You relax.\nWe take care of you.','Du entspannst.\nWir kümmern uns um dich.','Tu rilassati.\nA te ci pensiamo noi.','Ty odpoczywaj.\nMy zadbamy o ciebie.','Vy odpočívejte.\nMy se o vás postaráme.'],
  h1p:['Skin, hair and after-sun care, with a pharmacy team next to reception.','Pflege für Haut, Haar und nach der Sonne, mit einem Apothekenteam neben der Rezeption.','Pelle, capelli e doposole, con un team di farmacia accanto alla reception.','Pielęgnacja skóry i włosów, także po słońcu. Zespół apteki czeka obok recepcji.','Péče o pleť, vlasy i po opalování. Lékárenský tým najdete vedle recepce.'],
  h2:['The toothbrush that grows on a tree','Die Zahnbürste, die am Baum wächst','Lo spazzolino che cresce sull’albero','Szczoteczka, która rośnie na drzewie','Kartáček, který roste na stromě'],
  h2p:['People here have cleaned their teeth with miswak for centuries. In short trials it removed plaque about as well as a toothbrush.','Hier putzt man sich seit Jahrhunderten mit Miswak die Zähne. In kurzen Studien entfernte er Zahnbelag etwa so gut wie eine Zahnbürste.','Qui ci si pulisce i denti con il miswak da secoli. In brevi studi ha tolto la placca quasi come uno spazzolino.','Tutaj od wieków czyści się zęby miswakiem. W krótkich badaniach usuwał płytkę mniej więcej tak dobrze jak szczoteczka.','Lidé si tu miswakem čistí zuby po staletí. V krátkých studiích odstraňoval plak zhruba stejně dobře jako kartáček.'],
  shopNow:['Shop now','Jetzt einkaufen','Scopri i prodotti','Zobacz produkty','Nakupovat'],
  mwBtn:['Read its story','Zur Geschichte','Leggi la storia','Poznaj historię','Přečíst příběh'],
  shopGifts:['See gifts','Geschenke ansehen','Vedi i regali','Zobacz prezenty','Zobrazit dárky'],
  explore:['Explore categories','Kategorien entdecken','Esplora le categorie','Przeglądaj kategorie','Procházet kategorie'],
  top:['Top seller products','Bestseller','I più venduti','Bestsellery','Nejprodávanější'],
  fresh:['Picked for sun, salt and dry air','Ausgewählt für Sonne, Salz und trockene Luft','Scelti per sole, sale e aria secca','Wybrane na słońce, sól i suche powietrze','Vybráno pro slunce, sůl a suchý vzduch'],
  offers:['Special offers','Angebote','Offerte speciali','Promocje','Speciální nabídky'],
  guidesT:['Red Sea skin guides','Haut-Ratgeber fürs Rote Meer','Guide per la pelle al Mar Rosso','Poradniki na Morze Czerwone','Rady pro pokožku u Rudého moře'],
  read:['Read the guide','Ratgeber lesen','Leggi la guida','Czytaj poradnik','Přečíst'],
  viewAll:['View all','Alle ansehen','Vedi tutti','Zobacz wszystkie','Zobrazit vše'],
  why:['What your price includes','Was in deinem Preis steckt','Cosa è compreso nel prezzo','Co masz w tej cenie','Co máte v ceně'],
  inc:['included','inklusive','compreso','w cenie','v ceně'],
  tot0:['Added on top','Kommt noch dazu','Da aggiungere','Doliczamy','Navíc zaplatíte'],
  w1s:['No taxi fare to pay','Keine Taxifahrt nötig','Nessun taxi da pagare','Bez płacenia za taksówkę','Bez placení za taxi'],
  w1:['The trip to the shop','Der Weg zum Laden','Il tragitto fino al negozio','Dojazd do sklepu','Cesta do obchodu'],
  w1p:['We are next to reception. The next shops are about 15 minutes away by car, each way.','Wir sind direkt neben der Rezeption. Zu den nächsten Geschäften fährst du etwa 15 Minuten, pro Strecke.','Siamo accanto alla reception. I negozi più vicini sono a circa 15 minuti d’auto, solo andata.','Jesteśmy obok recepcji. Do najbliższych sklepów jedzie się około 15 minut w jedną stronę.','Jsme hned vedle recepce. K nejbližším obchodům se jede asi 15 minut jedním směrem.'],
  w2:['Advice from a pharmacy team','Beratung vom Apothekenteam','I consigli del team della farmacia','Porada zespołu apteki','Rada lékárenského týmu'],
  w2p:['Sensitive skin, allergies or a child with sunburn: tell us first and we help you choose.','Empfindliche Haut, Allergien oder ein Kind mit Sonnenbrand: Sag es uns, wir helfen bei der Auswahl.','Pelle sensibile, allergie o un bambino scottato: diccelo prima e ti aiutiamo a scegliere.','Wrażliwa skóra, alergie albo dziecko po oparzeniu: powiedz nam, pomożemy wybrać.','Citlivá pokožka, alergie nebo spálené dítě: řekněte nám to a pomůžeme s výběrem.'],
  w3:['Exchange at our counter','Umtausch an unserer Theke','Il cambio al nostro banco','Wymiana przy naszej ladzie','Výměna u našeho pultu'],
  w3p:['Something not right with your product? Bring it back during your stay and we exchange it.','Stimmt etwas mit dem Produkt nicht? Bring es während deines Urlaubs zurück, wir tauschen es um.','Qualcosa non va nel prodotto? Riportacelo durante il soggiorno e te lo cambiamo.','Coś jest nie tak z produktem? Przynieś go podczas pobytu, a wymienimy.','Je s výrobkem něco v nepořádku? Během pobytu ho přineste zpět a vyměníme ho.'],
  w4:['See it before you pay','Erst ansehen, dann zahlen','Guardi prima di pagare','Najpierw oglądasz, potem płacisz','Nejdřív vidíte, pak platíte'],
  w4p:['Nothing is charged online. Check the product at the counter, then pay by Visa or cash.','Online wird nichts abgebucht. Produkt an der Theke prüfen, dann mit Visa oder bar zahlen.','Online non si paga nulla. Controlla il prodotto al banco, poi paga con Visa o contanti.','Online nic nie pobieramy. Obejrzyj produkt przy ladzie, potem zapłać kartą Visa lub gotówką.','Online se nic neúčtuje. Zboží si prohlédnete u pultu a pak platíte kartou Visa nebo hotově.'],
  ctaT:['Not sure what your skin needs?','Unsicher, was deine Haut braucht?','Non sai di cosa ha bisogno la tua pelle?','Nie wiesz, czego potrzebuje twoja skóra?','Nevíte, co vaše pokožka potřebuje?'],
  ctaP:['Send us a message about your skin, your hair or the person you are shopping for. We suggest one or two products, not ten.','Schreib uns, wie deine Haut oder dein Haar ist oder für wen du suchst. Wir empfehlen ein oder zwei Produkte, nicht zehn.','Scrivici della tua pelle, dei capelli o della persona a cui fai il regalo. Ti consigliamo uno o due prodotti, non dieci.','Napisz o swojej skórze, włosach lub o osobie, dla której kupujesz. Polecimy jeden lub dwa produkty, nie dziesięć.','Napište nám o své pokožce, vlasech nebo o tom, pro koho vybíráte. Doporučíme jeden dva produkty, ne deset.'],
  ask:['Ask on WhatsApp','Per WhatsApp fragen','Chiedi su WhatsApp','Zapytaj na WhatsAppie','Zeptat se na WhatsAppu'],
  add:['Add to cart','In den Warenkorb','Aggiungi al carrello','Dodaj do koszyka','Do košíku'],
  choose:['Choose size','Größe wählen','Scegli il formato','Wybierz rozmiar','Vybrat velikost'],
  quick:['Quick view','Schnellansicht','Anteprima','Szybki podgląd','Rychlý náhled'],
  full:['Full details','Alle Details','Tutti i dettagli','Pełny opis','Všechny detaily'],
  added:['Added to cart','Im Warenkorb','Aggiunto al carrello','Dodano do koszyka','Přidáno do košíku'],
  orderWa:['Order on WhatsApp','Per WhatsApp bestellen','Ordina su WhatsApp','Zamów przez WhatsApp','Objednat přes WhatsApp'],
  scent:['Scent','Duft','Fragranza','Zapach','Vůně'],
  kind:['Kind','Sorte','Tipo','Rodzaj','Druh'],
  size:['Size','Größe','Formato','Rozmiar','Velikost'],
  less:['Decrease quantity','Weniger','Diminuisci','Mniej','Méně'],
  more:['Increase quantity','Mehr','Aumenta','Więcej','Více'],
  key:['Key ingredient','Wichtigster Inhaltsstoff','Ingrediente chiave','Główny składnik','Klíčová složka'],
  descT:['Description','Beschreibung','Descrizione','Opis','Popis'],
  info:['Additional information','Weitere Informationen','Informazioni aggiuntive','Informacje dodatkowe','Další informace'],
  feat:['Key features','Auf einen Blick','Caratteristiche','Najważniejsze cechy','Hlavní vlastnosti'],
  ben:['Benefits','Vorteile','Benefici','Korzyści','Přínosy'],
  whyC:['Why choose it?','Warum dieses Produkt?','Perché sceglierlo?','Dlaczego warto?','Proč právě tento produkt?'],
  notes:['Important notes','Wichtige Hinweise','Note importanti','Ważne informacje','Důležité informace'],
  noteL:['For external use only.|Avoid contact with the eyes.|Keep out of reach of children.|Store away from sun and heat. Do not leave the jar in a hot car or on the beach.','Nur zur äußerlichen Anwendung.|Kontakt mit den Augen vermeiden.|Außer Reichweite von Kindern aufbewahren.|Vor Sonne und Hitze schützen.','Solo per uso esterno.|Evitare il contatto con gli occhi.|Tenere fuori dalla portata dei bambini.|Conservare lontano da sole e calore.','Tylko do użytku zewnętrznego.|Unikać kontaktu z oczami.|Przechowywać poza zasięgiem dzieci.|Chronić przed słońcem i ciepłem.','Pouze k vnějšímu použití.|Zabraňte kontaktu s očima.|Uchovávejte mimo dosah dětí.|Chraňte před sluncem a teplem.'],
  noteT:['Do not swallow. Rinse your mouth after brushing.|Keep out of reach of small children.|If your gums bleed or hurt, see a dentist.|Store away from sun and heat.','Nicht schlucken. Nach dem Putzen den Mund ausspülen.|Außer Reichweite kleiner Kinder aufbewahren.|Bei blutendem oder schmerzendem Zahnfleisch zum Zahnarzt.|Vor Sonne und Hitze schützen.','Non ingerire. Sciacquare la bocca dopo l’uso.|Tenere fuori dalla portata dei bambini piccoli.|Se le gengive sanguinano o fanno male, vai dal dentista.|Conservare lontano da sole e calore.','Nie połykać. Po umyciu zębów wypłukać usta.|Przechowywać poza zasięgiem małych dzieci.|Gdy dziąsła krwawią lub bolą, idź do dentysty.|Chronić przed słońcem i ciepłem.','Nepolykejte. Po čištění si vypláchněte ústa.|Uchovávejte mimo dosah malých dětí.|Pokud dásně krvácejí nebo bolí, zajděte k zubaři.|Chraňte před sluncem a teplem.'],
  ing:['Ingredients','Inhaltsstoffe','Ingredienti','Składniki','Složení'],
  faq:['FAQ','Fragen und Antworten','Domande e risposte','Pytania i odpowiedzi','Otázky a odpovědi'],
  brand:['Brand','Marke','Marca','Marka','Značka'],
  skin:['Skin type','Hauttyp','Tipo di pelle','Typ skóry','Typ pleti'],
  hair:['Hair type','Haartyp','Tipo di capelli','Typ włosów','Typ vlasů'],
  area:['Use on','Anwendung auf','Zona','Stosowanie','Použití na'],
  origin:['Country of origin','Herkunftsland','Paese di origine','Kraj pochodzenia','Země původu'],
  egypt:['Egypt','Ägypten','Egitto','Egipt','Egypt'],
  how:['How to use','Anwendung','Come si usa','Jak stosować','Jak používat'],
  category:['Category','Kategorie','Categoria','Kategoria','Kategorie'],
  tier:['Buy more, save more','Mehr kaufen, mehr sparen','Più ne prendi, più risparmi','Kup więcej, zapłać mniej','Víc kusů, větší sleva'],
  each:['each','pro Stück','l’uno','za sztukę','za kus'],
  related:['You may also like','Das könnte dir auch gefallen','Potrebbe piacerti anche','Może ci się spodobać','Mohlo by se vám líbit'],
  prev:['Previous','Zurück','Precedente','Poprzednie','Předchozí'],
  next:['Next','Weiter','Successivo','Następne','Další'],
  all:['All products','Alle Produkte','Tutti i prodotti','Wszystkie produkty','Všechny produkty'],
  sort:['Sort by','Sortieren','Ordina per','Sortuj','Řadit'],
  s0:['Featured','Empfohlen','In evidenza','Polecane','Doporučené'],
  s1:['Price: low to high','Preis aufsteigend','Prezzo crescente','Cena rosnąco','Cena vzestupně'],
  s2:['Price: high to low','Preis absteigend','Prezzo decrescente','Cena malejąco','Cena sestupně'],
  s3:['Name','Name','Nome','Nazwa','Název'],
  onSale:['On offer only','Nur Angebote','Solo in offerta','Tylko promocje','Jen ve slevě'],
  count:['Products','Produkte','Prodotti','Produkty','Produkty'],
  none:['Nothing matches. Try another word or show all products.','Keine Treffer. Versuch ein anderes Wort oder zeig alle Produkte.','Nessun risultato. Prova un’altra parola o mostra tutti i prodotti.','Brak wyników. Spróbuj innego słowa lub pokaż wszystkie produkty.','Nic jsme nenašli. Zkuste jiné slovo nebo zobrazte vše.'],
  clear:['Show all products','Alle Produkte zeigen','Mostra tutti','Pokaż wszystkie','Zobrazit vše'],
  empty:['Your cart is empty. Add a product and it will wait here.','Dein Warenkorb ist leer. Füge ein Produkt hinzu, es wartet hier auf dich.','Il carrello è vuoto. Aggiungi un prodotto e lo troverai qui.','Koszyk jest pusty. Dodaj produkt, a poczeka tutaj.','Košík je prázdný. Přidejte produkt a počká tady.'],
  wishEmpty:['No favourites yet. Tap the heart on a product to keep it here.','Noch nichts gemerkt. Tippe auf das Herz bei einem Produkt.','Ancora nessun preferito. Tocca il cuore su un prodotto.','Brak ulubionych. Dotknij serca przy produkcie.','Zatím nic. Klepněte u produktu na srdce.'],
  browse:['Browse the shop','Zum Shop','Vai al negozio','Przejdź do sklepu','Do obchodu'],
  remove:['Remove','Entfernen','Rimuovi','Usuń','Odebrat'],
  sub:['Subtotal','Zwischensumme','Subtotale','Suma częściowa','Mezisoučet'],
  save:['Quantity saving','Mengenrabatt','Sconto quantità','Rabat za ilość','Množstevní sleva'],
  total:['Total','Gesamt','Totale','Razem','Celkem'],
  name:['Your name','Dein Name','Il tuo nome','Twoje imię','Vaše jméno'],
  room:['Room number (optional)','Zimmernummer (optional)','Numero di camera (facoltativo)','Numer pokoju (opcjonalnie)','Číslo pokoje (nepovinné)'],
  send:['Send order on WhatsApp','Bestellung per WhatsApp senden','Invia l’ordine su WhatsApp','Wyślij zamówienie przez WhatsApp','Odeslat objednávku přes WhatsApp'],
  payNote:['WhatsApp opens with your order written. You pay at the counter when you collect.','WhatsApp öffnet sich mit deiner fertigen Bestellung. Bezahlt wird bei der Abholung an der Theke.','WhatsApp si apre con l’ordine già scritto. Paghi al banco quando ritiri.','WhatsApp otworzy się z gotowym zamówieniem. Płacisz przy ladzie, przy odbiorze.','WhatsApp se otevře s hotovou objednávkou. Platíte u pultu při vyzvednutí.'],
  approx:['Dollar and pound amounts are approximate. The counter confirms the rate.','Beträge in Dollar und Pfund sind ungefähr. Der Kurs gilt an der Theke.','Gli importi in dollari e lire egiziane sono indicativi. Il cambio si conferma al banco.','Kwoty w dolarach i funtach są przybliżone. Kurs potwierdzamy przy ladzie.','Částky v dolarech a librách jsou přibližné. Kurz potvrdíme u pultu.'],
  o1:['Fill your cart','Warenkorb füllen','Riempi il carrello','Napełnij koszyk','Naplňte košík'],
  o1p:['Browse from the pool, the beach or your room. Your cart stays on your phone.','Stöbere am Pool, am Strand oder im Zimmer. Der Warenkorb bleibt auf deinem Handy.','Sfoglia dalla piscina, dalla spiaggia o dalla camera. Il carrello resta sul telefono.','Przeglądaj przy basenie, na plaży lub w pokoju. Koszyk zostaje w telefonie.','Vybírejte u bazénu, na pláži nebo na pokoji. Košík zůstane v telefonu.'],
  o2:['Send it on WhatsApp','Per WhatsApp senden','Invialo su WhatsApp','Wyślij przez WhatsApp','Odešlete přes WhatsApp'],
  o2p:['One tap opens a message with everything written. We answer and prepare your order.','Ein Tipp öffnet die fertige Nachricht. Wir antworten und bereiten alles vor.','Un tocco apre il messaggio già scritto. Rispondiamo e prepariamo l’ordine.','Jedno dotknięcie otwiera gotową wiadomość. Odpowiadamy i przygotowujemy zamówienie.','Jedním klepnutím otevřete hotovou zprávu. Odpovíme a objednávku připravíme.'],
  o3:['Collect and pay','Abholen und zahlen','Ritira e paga','Odbierz i zapłać','Vyzvedněte a zaplaťte'],
  o3p:['Come to our counter next to reception, check the products, then pay.','Komm zu unserer Theke neben der Rezeption, prüf die Produkte und zahle dann.','Vieni al nostro banco accanto alla reception, controlla i prodotti e poi paga.','Przyjdź do naszej lady obok recepcji, sprawdź produkty i zapłać.','Přijďte k našemu pultu u recepce, zboží si prohlédněte a pak zaplaťte.'],
  q:['Questions guests ask','Häufige Fragen','Domande frequenti','Częste pytania','Časté dotazy'],
  q1:['How can I pay?','Wie kann ich zahlen?','Come posso pagare?','Jak mogę zapłacić?','Jak mohu platit?'],
  a1:['At the counter by Visa, or in cash: euro, US dollars or Egyptian pounds.','An der Theke mit Visa oder bar: Euro, US-Dollar oder ägyptische Pfund.','Al banco con Visa o in contanti: euro, dollari USA o lire egiziane.','Przy ladzie kartą Visa lub gotówką: euro, dolary lub funty egipskie.','U pultu kartou Visa nebo hotově: eura, americké dolary nebo egyptské libry.'],
  q2:['Which product suits sensitive skin?','Was passt zu empfindlicher Haut?','Cosa va bene per la pelle sensibile?','Co nadaje się do skóry wrażliwej?','Co je vhodné pro citlivou pokožku?'],
  a2:['Message us before you order. With any new product, test a little on the inside of your arm and wait 24 hours.','Schreib uns vor der Bestellung. Teste neue Produkte an der Innenseite des Arms und warte 24 Stunden.','Scrivici prima di ordinare. Prova ogni nuovo prodotto sull’interno del braccio e attendi 24 ore.','Napisz do nas przed zamówieniem. Każdy nowy produkt wypróbuj na wewnętrznej stronie ramienia i odczekaj 24 godziny.','Napište nám před objednávkou. Každý nový produkt vyzkoušejte na vnitřní straně paže a počkejte 24 hodin.'],
  q3:['Do you save my data?','Speichert ihr meine Daten?','Salvate i miei dati?','Czy zapisujecie moje dane?','Ukládáte moje údaje?'],
  a3:['This site keeps your cart, name and room number only on your own phone. We see them only when you send the message.','Diese Seite speichert Warenkorb, Name und Zimmernummer nur auf deinem Handy. Wir sehen sie erst, wenn du die Nachricht sendest.','Il sito conserva carrello, nome e camera solo sul tuo telefono. Li vediamo solo quando invii il messaggio.','Strona przechowuje koszyk, imię i numer pokoju tylko w twoim telefonie. Widzimy je dopiero po wysłaniu wiadomości.','Web uchovává košík, jméno a číslo pokoje jen ve vašem telefonu. Uvidíme je, až zprávu odešlete.'],
  aboutP:['Mr. Corner is the pharmacy and cosmetics counter inside your resort near Marsa Alam. We meet guests on day two, when the first sunburn shows, and on the last evening, when someone still needs a gift. This shop is built around those two moments.','Mr. Corner ist die Apotheken- und Kosmetiktheke in deinem Resort bei Marsa Alam. Wir treffen Gäste an Tag zwei, wenn der erste Sonnenbrand da ist, und am letzten Abend, wenn noch ein Geschenk fehlt. Genau dafür ist dieser Shop gemacht.','Mr. Corner è il banco di farmacia e cosmetici nel tuo resort vicino a Marsa Alam. Incontriamo gli ospiti il secondo giorno, con la prima scottatura, e l’ultima sera, quando manca ancora un regalo. Il negozio nasce per questi due momenti.','Mr. Corner to lada apteczno-kosmetyczna w twoim hotelu koło Marsa Alam. Spotykamy gości drugiego dnia, gdy widać pierwsze oparzenie, i ostatniego wieczoru, gdy brakuje prezentu. Ten sklep powstał dla tych dwóch chwil.','Mr. Corner je lékárenský a kosmetický pult ve vašem resortu u Marsa Alam. Hosty potkáváme druhý den, kdy se objeví první spálení, a poslední večer, kdy ještě chybí dárek. Pro tyto dvě chvíle je obchod stvořený.'],
  contactP:['Send a message or come by. We are next to the resort reception.','Schreib uns oder komm vorbei. Wir sind neben der Rezeption.','Scrivici o passa da noi. Siamo accanto alla reception.','Napisz lub przyjdź. Jesteśmy obok recepcji.','Napište nebo se zastavte. Jsme vedle recepce.'],
  where:['Next to the resort reception, Marsa Alam, Red Sea, Egypt','Neben der Rezeption, Marsa Alam, Rotes Meer, Ägypten','Accanto alla reception, Marsa Alam, Mar Rosso, Egitto','Obok recepcji, Marsa Alam, Morze Czerwone, Egipt','Vedle recepce, Marsa Alam, Rudé moře, Egypt'],
  reviews:['What guests say','Das sagen Gäste','Cosa dicono gli ospiti','Opinie gości','Co říkají hosté'],
  sample:['Preview: sample products, prices and photos until the real stock is in.','Vorschau: Beispielprodukte, -preise und -fotos, bis die echte Ware da ist.','Anteprima: prodotti, prezzi e foto di esempio in attesa di quelli reali.','Podgląd: przykładowe produkty, ceny i zdjęcia do czasu prawdziwej oferty.','Náhled: ukázkové produkty, ceny a fotky, než dorazí skutečné zboží.'],
  hello:['Hello Mr. Corner, I would like to order:','Hallo Mr. Corner, ich möchte bestellen:','Ciao Mr. Corner, vorrei ordinare:','Dzień dobry Mr. Corner, chcę zamówić:','Dobrý den, Mr. Corner, chci si objednat:'],
  helloQ:['Hello Mr. Corner, I have a question:','Hallo Mr. Corner, ich habe eine Frage:','Ciao Mr. Corner, ho una domanda:','Dzień dobry Mr. Corner, mam pytanie:','Dobrý den, Mr. Corner, mám dotaz:']
};

/* The miswak story page and the video labels, all 8 languages in the order of LANGS */
const MW = {
 "en": {
  "t": "The toothbrush that grows on a tree",
  "lead": "Miswak is a twig from the arak tree, Salvadora persica. In English it is simply called the toothbrush tree.",
  "st": "Its story",
  "s": [
   [
    "Thousands of years ago",
    "People in Babylon chew the end of a twig until it opens into a small brush. Greeks, Romans and Egyptians use chewing sticks too."
   ],
   [
    "About 1,400 years ago",
    "Miswak becomes part of daily life in Islam. The habit spreads across the Arab world and never stops."
   ],
   [
    "1986",
    "The World Health Organization recommends miswak for cleaning teeth, above all where toothbrushes are hard to find."
   ],
   [
    "Today, south of Marsa Alam",
    "Arak still grows wild in Wadi El Gemal National Park, about 50 km from the town. Bedouin there cut the young branches for their teeth."
   ]
  ],
  "bt": "What it does for your teeth",
  "b": [
   [
    "Less plaque",
    "In short clinical trials, the twig cleaned about as well as a toothbrush."
   ],
   [
    "Better together",
    "Miswak plus a toothbrush worked better than the toothbrush alone, for plaque and for gums."
   ],
   [
    "A mild, herbal taste",
    "For people who find mint toothpaste too sharp."
   ]
  ],
  "src": "The trials tested the twig and lasted one to two months. Our toothpastes contain its extract. If your gums hurt or bleed, see a dentist. Source: Journal of Ethnopharmacology, 2022, review of nine trials.",
  "rt": "Miswak in our shop"
 },
 "de": {
  "t": "Die Zahnbürste, die am Baum wächst",
  "lead": "Miswak ist ein Zweig vom Arakbaum, Salvadora persica. Auf Deutsch heißt er schlicht Zahnbürstenbaum.",
  "st": "Seine Geschichte",
  "s": [
   [
    "Vor Tausenden von Jahren",
    "In Babylon kauen die Menschen das Ende eines Zweigs, bis daraus eine kleine Bürste wird. Auch Griechen, Römer und Ägypter nutzen Kauhölzer."
   ],
   [
    "Vor rund 1.400 Jahren",
    "Miswak wird im Islam Teil des Alltags. Die Gewohnheit verbreitet sich in der arabischen Welt und bleibt bis heute."
   ],
   [
    "1986",
    "Die Weltgesundheitsorganisation empfiehlt Miswak zur Zahnpflege, vor allem dort, wo Zahnbürsten schwer zu bekommen sind."
   ],
   [
    "Heute, südlich von Marsa Alam",
    "Im Nationalpark Wadi El Gemal, rund 50 km von der Stadt, wächst Arak noch wild. Beduinen schneiden dort die jungen Zweige für ihre Zähne."
   ]
  ],
  "bt": "Was er für deine Zähne tut",
  "b": [
   [
    "Weniger Zahnbelag",
    "In kurzen klinischen Studien reinigte der Zweig etwa so gut wie eine Zahnbürste."
   ],
   [
    "Zusammen noch besser",
    "Miswak plus Zahnbürste wirkte bei Belag und Zahnfleisch besser als die Zahnbürste allein."
   ],
   [
    "Milder Kräutergeschmack",
    "Für alle, denen Minzzahnpasta zu scharf ist."
   ]
  ],
  "src": "Die Studien testeten den Zweig und dauerten ein bis zwei Monate. Unsere Zahncremes enthalten seinen Extrakt. Wenn dein Zahnfleisch schmerzt oder blutet, geh zum Zahnarzt. Quelle: Journal of Ethnopharmacology, 2022, Auswertung von neun Studien.",
  "rt": "Miswak bei uns im Shop"
 },
 "it": {
  "t": "Lo spazzolino che cresce sull’albero",
  "lead": "Il miswak è un rametto dell’albero di arak, Salvadora persica. Lo chiamano semplicemente l’albero dello spazzolino.",
  "st": "La sua storia",
  "s": [
   [
    "Migliaia di anni fa",
    "A Babilonia si mastica la punta di un rametto finché diventa un piccolo spazzolino. Anche Greci, Romani ed Egizi usano bastoncini da masticare."
   ],
   [
    "Circa 1.400 anni fa",
    "Il miswak entra nella vita quotidiana dell’Islam. L’abitudine si diffonde nel mondo arabo e non si perde più."
   ],
   [
    "1986",
    "L’Organizzazione mondiale della sanità consiglia il miswak per pulire i denti, soprattutto dove gli spazzolini sono difficili da trovare."
   ],
   [
    "Oggi, a sud di Marsa Alam",
    "L’arak cresce ancora selvatico nel parco nazionale di Wadi El Gemal, a circa 50 km dalla città. I beduini ne tagliano i rami giovani per i denti."
   ]
  ],
  "bt": "Cosa fa per i tuoi denti",
  "b": [
   [
    "Meno placca",
    "In brevi studi clinici il rametto ha pulito più o meno come uno spazzolino."
   ],
   [
    "Insieme è meglio",
    "Miswak e spazzolino insieme hanno funzionato meglio del solo spazzolino, su placca e gengive."
   ],
   [
    "Gusto delicato, di erbe",
    "Per chi trova la menta troppo forte."
   ]
  ],
  "src": "Gli studi hanno provato il rametto e sono durati uno o due mesi. I nostri dentifrici contengono il suo estratto. Se le gengive fanno male o sanguinano, vai dal dentista. Fonte: Journal of Ethnopharmacology, 2022, analisi di nove studi.",
  "rt": "Il miswak nel nostro negozio"
 },
 "pl": {
  "t": "Szczoteczka, która rośnie na drzewie",
  "lead": "Miswak to gałązka drzewa arak, Salvadora persica. Nazywa się je po prostu drzewem szczoteczkowym.",
  "st": "Jego historia",
  "s": [
   [
    "Tysiące lat temu",
    "W Babilonie ludzie żują koniec gałązki, aż powstanie mała szczoteczka. Patyczków do żucia używają też Grecy, Rzymianie i Egipcjanie."
   ],
   [
    "Około 1400 lat temu",
    "Miswak staje się w islamie częścią codzienności. Zwyczaj rozchodzi się po świecie arabskim i trwa do dziś."
   ],
   [
    "1986",
    "Światowa Organizacja Zdrowia poleca miswak do czyszczenia zębów, zwłaszcza tam, gdzie trudno o szczoteczkę."
   ],
   [
    "Dziś, na południe od Marsa Alam",
    "Arak wciąż rośnie dziko w parku narodowym Wadi El Gemal, około 50 km od miasta. Beduini ścinają tam młode gałązki do czyszczenia zębów."
   ]
  ],
  "bt": "Co daje twoim zębom",
  "b": [
   [
    "Mniej płytki",
    "W krótkich badaniach klinicznych gałązka czyściła mniej więcej tak dobrze jak szczoteczka."
   ],
   [
    "Razem działa lepiej",
    "Miswak ze szczoteczką działał na płytkę i dziąsła lepiej niż sama szczoteczka."
   ],
   [
    "Łagodny, ziołowy smak",
    "Dla tych, dla których mięta jest za ostra."
   ]
  ],
  "src": "W badaniach sprawdzano gałązkę, a trwały one od jednego do dwóch miesięcy. Nasze pasty zawierają jej ekstrakt. Jeśli dziąsła bolą lub krwawią, idź do dentysty. Źródło: Journal of Ethnopharmacology, 2022, przegląd dziewięciu badań.",
  "rt": "Miswak w naszym sklepie"
 },
 "cs": {
  "t": "Kartáček, který roste na stromě",
  "lead": "Miswak je větvička stromu arak, Salvadora persica. Říká se mu prostě kartáčkový strom.",
  "st": "Jeho příběh",
  "s": [
   [
    "Před tisíci lety",
    "V Babylonu lidé žvýkají konec větvičky, dokud z něj není malý kartáček. Žvýkací dřívka používají i Řekové, Římané a Egypťané."
   ],
   [
    "Asi před 1 400 lety",
    "Miswak se v islámu stává součástí každého dne. Zvyk se rozšíří po arabském světě a vydrží dodnes."
   ],
   [
    "1986",
    "Světová zdravotnická organizace doporučuje miswak k čištění zubů, hlavně tam, kde se kartáčky těžko shánějí."
   ],
   [
    "Dnes, jižně od Marsa Alam",
    "Arak stále roste divoce v národním parku Wadi El Gemal, asi 50 km od města. Beduíni tam řežou mladé větvičky na čištění zubů."
   ]
  ],
  "bt": "Co udělá pro vaše zuby",
  "b": [
   [
    "Méně plaku",
    "V krátkých klinických studiích čistila větvička zhruba stejně dobře jako kartáček."
   ],
   [
    "Spolu ještě lépe",
    "Miswak s kartáčkem zabral na plak i dásně lépe než samotný kartáček."
   ],
   [
    "Jemná bylinková chuť",
    "Pro ty, komu je mátová pasta moc ostrá."
   ]
  ],
  "src": "Studie zkoumaly větvičku a trvaly jeden až dva měsíce. Naše pasty obsahují její extrakt. Pokud vás dásně bolí nebo krvácejí, zajděte k zubaři. Zdroj: Journal of Ethnopharmacology, 2022, přehled devíti studií.",
  "rt": "Miswak v našem obchodě"
 },
 "nl": {
  "t": "De tandenborstel die aan een boom groeit",
  "lead": "Miswak is een takje van de arakboom, Salvadora persica. Hij heet ook gewoon de tandenborstelboom.",
  "st": "Het verhaal",
  "s": [
   [
    "Duizenden jaren geleden",
    "In Babylon kauwen mensen op het uiteinde van een takje tot het een klein borsteltje wordt. Ook Grieken, Romeinen en Egyptenaren gebruiken kauwstokjes."
   ],
   [
    "Zo’n 1.400 jaar geleden",
    "Miswak wordt in de islam deel van het dagelijks leven. De gewoonte verspreidt zich door de Arabische wereld en blijft tot vandaag."
   ],
   [
    "1986",
    "De Wereldgezondheidsorganisatie raadt miswak aan om tanden te poetsen, vooral waar tandenborstels moeilijk te krijgen zijn."
   ],
   [
    "Nu, ten zuiden van Marsa Alam",
    "Arak groeit nog in het wild in nationaal park Wadi El Gemal, zo’n 50 km van de stad. Bedoeïenen snijden er de jonge takjes voor hun tanden."
   ]
  ],
  "bt": "Wat het doet voor je tanden",
  "b": [
   [
    "Minder tandplak",
    "In korte klinische onderzoeken poetste het takje ongeveer even goed als een tandenborstel."
   ],
   [
    "Samen nog beter",
    "Miswak plus tandenborstel werkte beter tegen plak en voor het tandvlees dan de tandenborstel alleen."
   ],
   [
    "Milde kruidensmaak",
    "Voor wie munttandpasta te scherp vindt."
   ]
  ],
  "src": "De onderzoeken testten het takje en duurden één tot twee maanden. Onze tandpasta’s bevatten het extract. Doet je tandvlees pijn of bloedt het, ga dan naar de tandarts. Bron: Journal of Ethnopharmacology, 2022, overzicht van negen onderzoeken.",
  "rt": "Miswak in onze shop"
 },
 "ru": {
  "t": "Зубная щётка, которая растёт на дереве",
  "lead": "Мисвак это веточка дерева арак, Salvadora persica. Его так и называют: дерево зубных щёток.",
  "st": "Его история",
  "s": [
   [
    "Тысячи лет назад",
    "В Вавилоне жуют кончик веточки, пока он не превратится в маленькую щётку. Жевательными палочками пользуются и греки, и римляне, и египтяне."
   ],
   [
    "Около 1400 лет назад",
    "Мисвак становится частью повседневной жизни в исламе. Привычка расходится по арабскому миру и жива до сих пор."
   ],
   [
    "1986",
    "Всемирная организация здравоохранения рекомендует мисвак для чистки зубов, прежде всего там, где трудно достать щётку."
   ],
   [
    "Сегодня, к югу от Марса-Алама",
    "Арак до сих пор растёт в дикой природе в национальном парке Вади-эль-Гемаль, примерно в 50 км от города. Бедуины срезают там молодые ветки для чистки зубов."
   ]
  ],
  "bt": "Что он даёт вашим зубам",
  "b": [
   [
    "Меньше налёта",
    "В коротких клинических исследованиях веточка чистила примерно так же, как зубная щётка."
   ],
   [
    "Вместе ещё лучше",
    "Мисвак вместе со щёткой справлялся с налётом и помогал дёснам лучше, чем одна щётка."
   ],
   [
    "Мягкий травяной вкус",
    "Для тех, кому мятная паста кажется слишком резкой."
   ]
  ],
  "src": "В исследованиях проверяли веточку, они длились один-два месяца. Наши пасты содержат её экстракт. Если дёсны болят или кровоточат, обратитесь к стоматологу. Источник: Journal of Ethnopharmacology, 2022, обзор девяти исследований.",
  "rt": "Мисвак в нашем магазине"
 },
 "uk": {
  "t": "Зубна щітка, що росте на дереві",
  "lead": "Місвак це гілочка дерева арак, Salvadora persica. Його так і називають: дерево зубних щіток.",
  "st": "Його історія",
  "s": [
   [
    "Тисячі років тому",
    "У Вавилоні жують кінчик гілочки, доки він не стане маленькою щіткою. Жувальними паличками користуються і греки, і римляни, і єгиптяни."
   ],
   [
    "Близько 1400 років тому",
    "Місвак стає частиною щоденного життя в ісламі. Звичка поширюється арабським світом і живе досі."
   ],
   [
    "1986",
    "Всесвітня організація охорони здоров’я рекомендує місвак для чищення зубів, передусім там, де важко дістати щітку."
   ],
   [
    "Сьогодні, на південь від Марса-Алама",
    "Арак досі росте в дикій природі в національному парку Ваді-ель-Гемаль, приблизно за 50 км від міста. Бедуїни зрізають там молоді гілки, щоб чистити зуби."
   ]
  ],
  "bt": "Що він дає вашим зубам",
  "b": [
   [
    "Менше нальоту",
    "У коротких клінічних дослідженнях гілочка чистила приблизно так само, як зубна щітка."
   ],
   [
    "Разом ще краще",
    "Місвак разом зі щіткою краще впорався з нальотом і допоміг яснам, ніж сама щітка."
   ],
   [
    "М’який трав’яний смак",
    "Для тих, кому м’ятна паста здається надто різкою."
   ]
  ],
  "src": "У дослідженнях перевіряли гілочку, вони тривали один-два місяці. Наші пасти містять її екстракт. Якщо ясна болять або кровоточать, зверніться до стоматолога. Джерело: Journal of Ethnopharmacology, 2022, огляд дев’яти досліджень.",
  "rt": "Місвак у нашому магазині"
 }
};
const VT = {"title": ["Watch a review", "Testvideo ansehen", "Guarda una recensione", "Zobacz recenzję", "Podívejte se na recenzi", "Bekijk een review", "Посмотрите отзыв", "Перегляньте відгук"], "about": ["Watch: what is miswak?", "Video: Was ist Miswak?", "Video: cos’è il miswak?", "Film: co to jest miswak?", "Video: co je miswak?", "Video: wat is miswak?", "Видео: что такое мисвак?", "Відео: що таке місвак?"], "en": ["Video in English", "Video auf Englisch", "Video in inglese", "Film po angielsku", "Video v angličtině", "Video in het Engels", "Видео на английском", "Відео англійською"], "note": ["Independent video on YouTube. We did not pay for it.", "Unabhängiges Video auf YouTube, nicht von uns bezahlt.", "Video indipendente su YouTube, non pagato da noi.", "Niezależny film na YouTube. Nie płaciliśmy za niego.", "Nezávislé video na YouTube. Neplatili jsme za něj.", "Onafhankelijke video op YouTube, niet door ons betaald.", "Независимое видео на YouTube. Мы за него не платили.", "Незалежне відео на YouTube. Ми за нього не платили."], "ar": ["Video in Arabic", "Video auf Arabisch", "Video in arabo", "Film po arabsku", "Video v arabštině", "Video in het Arabisch", "Видео на арабском", "Відео арабською"], "ru": ["Video in Russian", "Video auf Russisch", "Video in russo", "Film po rosyjsku", "Video v ruštině", "Video in het Russisch", "Видео на русском", "Відео російською"], "film": ["Watch the video", "Video ansehen", "Guarda il video", "Obejrzyj film", "Podívejte se na video", "Bekijk de video", "Смотрите видео", "Дивіться відео"], "brand": ["Official video from the brand. It may show other products from the same range.", "Offizielles Video der Marke. Es kann auch andere Produkte der Serie zeigen.", "Video ufficiale del marchio. Può mostrare altri prodotti della stessa linea.", "Oficjalny film marki. Może pokazywać też inne produkty z tej serii.", "Oficiální video značky. Může ukazovat i další produkty z řady.", "Officiële video van het merk. Er kunnen ook andere producten uit de lijn in voorkomen.", "Официальное видео марки. В нём могут быть и другие продукты серии.", "Офіційне відео бренду. У ньому можуть бути й інші продукти серії."]};
