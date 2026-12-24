// Süper Lig, kült oyuncular: puan yeteneği değil, hafızalardaki yerini gösterir
const KULT={K:`Alloum Boukar|Boukar;Çad;GK;Samsunspor;1998-2006;88;c
Žydrūnas Karčemarskas|Karcemarskas;Litvanya;GK;Gaziantepspor,Osmanlıspor;2010-2018;88;c
Dimitar Ivankov;Bulgaristan;GK;Kayserispor,Bursaspor;2005-2011;90;a
Loris Karius;Almanya;GK;Beşiktaş;2018-2020;86;a
Michael Petkovic|M. Petkovic;Avustralya;GK;Trabzonspor,Sivasspor;2002-2010;86;c
Souleymanou Hamidou|Souleymanou;Kamerun;GK;Rizespor,Denizlispor,Kayserispor;2003-2013;87;c
Andreas Isaksson;İsveç;GK;Kasımpaşa;2012-2016;85;c
Ruud Boffin;Belçika;GK;Eskişehirspor,Antalyaspor;2012-2023;86;c
Vedran Runje;Hırvatistan;GK;Beşiktaş;2006-2007;83;c
Carlos Kameni;Kamerun;GK;Fenerbahçe;2017-2019;84;c
Tony Sylva;Senegal;GK;Trabzonspor;2008-2010;85;c
Bogdan Stelea;Romanya;GK;Samsunspor;1995-1996;81;c
Serdar Kulbilge|S. Kulbilge;Türkiye;GK;Bursaspor,Fenerbahçe,Kocaelispor,Gençlerbirliği;1999-2014;87;c
Hakan Arıkan|H. Arıkan;Türkiye;GK;Ankaraspor,Beşiktaş,Mersin İdman Yurdu,Kayserispor;2003-2018;86;c
Orkun Uşak;Türkiye;GK;Galatasaray,Konyaspor;2003-2014;82;c
Aykut Erçetin;Türkiye;GK;Galatasaray;2003-2012;85;c
Ufuk Ceylan;Türkiye;GK;Manisaspor,Galatasaray;2006-2016;84;c
Murat Şahin|Mu. Şahin;Türkiye;GK;Gaziantepspor,Beşiktaş;1997-2010;82;c
Özden Öngün;Türkiye;GK;Gençlerbirliği;2000-2015;81;c
Fatih Öztürk|F. Öztürk;Türkiye;GK;Akhisarspor,Kasımpaşa,Galatasaray;2012-2023;83;c
Oğuz Dağlaroğlu;Türkiye;GK;Fenerbahçe,Başakşehir,Akhisarspor;2000-2015;81;c
Korcan Çelikay;Türkiye;GK;Beşiktaş,Sivasspor;2007-2020;81;c
Cenk Gönen;Türkiye;GK;Denizlispor,Beşiktaş,Galatasaray;2008-2021;84;c
Mahmut Bezgin;Türkiye;GK;Gaziantepspor;2005-2015;81;c
Ali Şaşal Vural|Ali Şaşal;Türkiye;GK;Eskişehirspor,Antalyaspor,Sivasspor;2012-2025;84;c
Harun Tekin;Türkiye;GK;Bursaspor,Fenerbahçe;2010-2022;84;c
Silviu Lung;Romanya;GK;Kayserispor;2017-2022;83;c
Serkan Kırıntılı|S. Kırıntılı;Türkiye;GK;Ankaragücü,Fenerbahçe,Rizespor,Konyaspor;2005-2021;84;c
Sinan Bolat|S. Bolat;Türkiye;GK;Galatasaray,Gaziantep FK;2009-2023;82;c
Recep Biler;Türkiye;GK;Fenerbahçe;1999-2007;80;c`,
D:`Roman Kratochvíl|Kratochvil;Slovakya;CB;Denizlispor,Konyaspor;2002-2011;91;p
Salih Dursun;Türkiye;RB/LB;Sakaryaspor,Kayserispor,Galatasaray,Trabzonspor,Antalyaspor;2010-2020;91;d
Fábio Bilica|Bilica;Brezilya;CB;Sivasspor,Fenerbahçe,Elazığspor;2008-2014;91;s
Abdel-Zaher El-Saqqa|El Saka;Mısır;CB;Denizlispor,Gençlerbirliği,Konyaspor,Eskişehirspor;1999-2010;89;s
Tomáš Zápotočný|Zapotocny;Çekya;CB/RB;Beşiktaş,Bursaspor;2008-2012;87;s
Dany Nounkeu;Kamerun;CB;Gaziantepspor,Galatasaray,Bursaspor,Akhisarspor;2010-2019;88;h
Matteo Ferrari;İtalya;CB;Beşiktaş;2009-2011;85;s
Lucas Neill;Avustralya;CB/RB;Galatasaray;2010-2011;86;s
Sergio Almaguer|Almaguer;Meksika;CB;Galatasaray;2002-2003;84;s
Stjepan Tomas;Hırvatistan;CB;Fenerbahçe,Galatasaray;2003-2007;84;s
Milan Stepanov;Sırbistan;CB;Trabzonspor,Bursaspor;2006-2012;83;s
Renato Civelli;Arjantin;CB;Bursaspor;2013-2016;86;s
Taye Taiwo;Nijerya;LB;Bursaspor;2013-2015;85;b
Lamine Diatta;Senegal;CB;Beşiktaş;2007-2008;82;h
Ronaldo Guiaro|Guiaro;Brezilya;CB;Beşiktaş;2001-2005;85;s
Julien Escudé;Fransa;CB;Beşiktaş;2012-2014;81;p
Pedro Franco;Kolombiya;CB;Beşiktaş,Başakşehir;2013-2017;82;h
Ramon Motta|Motta;Brezilya;LB;Beşiktaş,Antalyaspor;2013-2017;84;b
Dede;Brezilya;LB;Eskişehirspor;2011-2014;87;b
Diego Ângelo|Diego Angelo;Brezilya;CB;Eskişehirspor;2010-2017;84;s
Cicinho;Brezilya;RB;Sivasspor;2013-2016;87;b
Manuel da Costa;Fas;CB;Sivasspor,Başakşehir;2013-2020;83;s
Kamil Zayatte;Gine;CB;Konyaspor,Başakşehir,Sivasspor;2010-2014;83;h
Alexander Amisulashvili|Amisulashvili;Gürcistan;CB;Kayserispor;2010-2012;85;s
Zurab Khizanishvili|Khizanishvili;Gürcistan;CB/RB;Kayserispor;2011-2014;83;d
Larrys Mabiala;Kongo DC;CB;Karabükspor,Kayserispor;2012-2017;82;h
Jimmy Dixon;Liberya;CB;Manisaspor;2010-2013;84;h
Titi;Brezilya;CB;Bursaspor,Kasımpaşa;2016-2021;83;s
Strahil Popov|S. Popov;Bulgaristan;RB;Kasımpaşa,Hatayspor;2016-2022;82;d
Nejc Skubic;Slovenya;RB;Konyaspor;2015-2022;87;b
Barry Douglas;İskoçya;LB;Konyaspor;2016-2017;82;b
Olivier Veigneau;Fransa;LB;Kasımpaşa;2015-2021;82;d
Luis Cavanda;Belçika;RB;Trabzonspor,Galatasaray;2015-2018;84;b
Carl Medjani|Medjani;Cezayir;CB/DM;Trabzonspor;2014-2016;82;s
Marek Čech;Slovakya;LB;Trabzonspor;2011-2013;82;d
Hrvoje Čale;Hırvatistan;LB;Trabzonspor;2008-2011;83;d
Karel D'Haene;Belçika;CB;Trabzonspor;2003-2005;80;s
Lionel Carole;Fransa;LB;Galatasaray;2015-2019;83;b
Iasmin Latovlevici;Romanya;LB;Gençlerbirliği,Karabükspor,Galatasaray;2014-2019;83;b
Martin Linnes;Norveç;RB/LB;Galatasaray;2016-2021;84;d
Gregory van der Wiel|Van der Wiel;Hollanda;RB;Fenerbahçe;2016-2017;83;b
Michal Kadlec;Çekya;LB/CB;Fenerbahçe;2013-2016;82;d
Duško Tošić;Sırbistan;CB/LB;Gençlerbirliği,Beşiktaş,Kasımpaşa;2011-2022;84;s
Ante Kulušić;Hırvatistan;CB;Gençlerbirliği,Ankaragücü;2012-2021;81;s
Debatik Curri;Kosova;CB;Gençlerbirliği;2010-2013;81;s
Tarık Çamdal;Türkiye;RB/LB;Eskişehirspor,Galatasaray;2011-2018;86;b
Volkan Yaman;Türkiye;LB;Antalyaspor,Galatasaray,Eskişehirspor;2005-2014;84;b
Can Arat;Türkiye;CB;Fenerbahçe,Sivasspor,Başakşehir;2004-2015;84;s
Önder Turacı;Türkiye;RB/CB;Fenerbahçe,Kayserispor;2004-2013;85;d
Yasin Çakmak;Türkiye;CB;Rizespor,Fenerbahçe;2004-2014;81;s
Bekir İrtegün;Türkiye;CB;Gaziantepspor,Fenerbahçe,Başakşehir;2005-2019;87;s
Orhan Şam;Türkiye;RB;Gençlerbirliği,Fenerbahçe,Kasımpaşa;2007-2017;83;d
Hasan Ali Kaldırım|Hasan Ali;Türkiye;LB;Kayserispor,Fenerbahçe,Başakşehir;2009-2024;86;b
Serdar Kurtuluş|S. Kurtuluş;Türkiye;RB;Bursaspor,Beşiktaş,Gaziantepspor;2005-2019;84;b
Ekrem Dağ;Avusturya;RB/RM;Gaziantepspor,Beşiktaş;2005-2012;84;d
Erhan Güven;Türkiye;RB;Beşiktaş,Manisaspor;2008-2015;81;d
Baki Mercimek;Türkiye;CB;Beşiktaş,Gençlerbirliği;2005-2015;82;s
Emre Güngör;Türkiye;CB;Ankaragücü,Galatasaray,Gaziantepspor;2005-2017;83;s
Orhan Ak;Türkiye;LB/CB;Galatasaray,Ankaraspor;1998-2012;82;d
Uğur Uçar;Türkiye;RB;Galatasaray,Ankaraspor,Karabükspor;2005-2017;83;d
Ferhat Öztorun;Türkiye;LB;Galatasaray,Manisaspor,Trabzonspor,Başakşehir;2006-2018;82;d
Veysel Sarı;Türkiye;CB/RB;Eskişehirspor,Galatasaray,Kasımpaşa,Antalyaspor;2010-2026;84;s
Mustafa Yumlu;Türkiye;CB;Trabzonspor,Akhisarspor;2009-2022;85;s
Remzi Giray Kaçar|Giray Kaçar;Türkiye;CB;Trabzonspor;2008-2017;83;s
Tayfun Cora;Türkiye;RB;Trabzonspor;2005-2014;83;d
Hayrettin Yerlikaya;Türkiye;CB;Sivasspor;2004-2015;84;s
Ziya Erdal;Türkiye;LB;Sivasspor;2008-2024;88;d
Ali Turan;Türkiye;CB;Kayserispor,Antalyaspor,Konyaspor;2004-2020;86;s
İbrahim Öztürk|İbr. Öztürk;Türkiye;CB;Bursaspor;2008-2014;82;s
Serdar Kesimal;Türkiye;CB;Kayserispor,Fenerbahçe,Akhisarspor,Antalyaspor;2009-2022;82;s
Orhan Ovacıklı;Türkiye;RB;Rizespor;2012-2021;83;b
Mehmet Yozgatlı;Türkiye;LB/LM;Fenerbahçe,Beşiktaş;1997-2010;83;b
Caner Osmanpaşa;Türkiye;CB;Akhisarspor;2013-2021;81;s
Uğur Çiftçi;Türkiye;LB;Gençlerbirliği,Sivasspor;2011-2026;83;b
Sezgin Coşkun;Türkiye;RB;Eskişehirspor;2005-2015;83;d
Uğur Demirok;Türkiye;CB;Akhisarspor,Trabzonspor,Konyaspor;2012-2021;82;s`,
O:`Hurşut Meriç;Türkiye;LM/LW;Gençlerbirliği,Rizespor,Adana Demirspor;2009-2018;94;k
Tayfur Bingöl;Türkiye;RM/RB;Alanyaspor,Beşiktaş,Kocaelispor;2016-2026;92;b
Franco Cángele|Cangele;Arjantin;AM/LM;Kayserispor;2007-2013;91;y
Mirosław Szymkowiak|Szymkowiak;Polonya;CM/AM;Trabzonspor;2005-2006;89;p
Maksim Romaşenko|Romaşenko;Belarus;AM/CM;Gaziantepspor,Trabzonspor,Bursaspor,Antalyaspor;2003-2010;89;y
Rodrigo Tabata|Tabata;Brezilya;AM;Gaziantepspor,Beşiktaş;2008-2011;89;y
Tita;Brezilya;AM;Ankaraspor,Antalyaspor;2006-2014;88;y
Yusuf Şimşek;Türkiye;AM/LM;Denizlispor,Fenerbahçe,Bursaspor,Beşiktaş;1996-2012;89;y
Ricardinho;Brezilya;AM/CM;Beşiktaş;2006-2008;86;y
Rodrigo Tello;Şili;LM/LB;Beşiktaş,Eskişehirspor;2007-2013;88;k
Ahmed Hassan;Mısır;RM/AM;Kocaelispor,Denizlispor,Gençlerbirliği,Beşiktaş;1998-2006;91;b
Edouard Cissé;Fransa;DM/CM;Beşiktaş;2007-2009;84;d
Michael Fink;Almanya;DM/CM;Beşiktaş;2009-2012;84;d
Uğur İnceman;Türkiye;CM/DM;Manisaspor,Beşiktaş,Antalyaspor;2005-2016;84;b
Serdar Özkan;Türkiye;RM/LM;Beşiktaş,Samsunspor,Galatasaray;2004-2016;84;k
Koray Avcı;Türkiye;DM;Rizespor,Beşiktaş;2001-2010;82;d
Aydın Yılmaz|A. Yılmaz;Türkiye;RM/LM;Galatasaray,Kasımpaşa;2006-2020;87;k
Barış Özbek;Türkiye;CM/RM;Galatasaray,Trabzonspor,Kayserispor;2007-2015;86;b
Mustafa Sarp;Türkiye;DM/CM;Bursaspor,Galatasaray,Samsunspor;2004-2015;84;d
Mehmet Güven;Türkiye;DM/CM;Galatasaray,Manisaspor;2006-2018;82;d
Ceyhun Eriş;Türkiye;AM/CM;Fenerbahçe,Trabzonspor,Konyaspor,Ankaragücü;1998-2012;86;y
Engin Baytar;Türkiye;RM/CM;Gençlerbirliği,Trabzonspor,Galatasaray;2005-2014;89;b
Juan Pablo Pino|Pino;Kolombiya;RM/LM;Galatasaray,Mersin İdman Yurdu;2010-2013;87;k
Yekta Kurtuluş|Yekta;Türkiye;CM;Kasımpaşa,Galatasaray,Sivasspor;2007-2018;84;p
Emre Çolak;Türkiye;AM/LM;Galatasaray;2009-2016;86;y
Nordin Amrabat;Fas;RM/LM;Kayserispor,Galatasaray;2011-2014;87;k
Olcan Adın;Türkiye;LM/RM;Gaziantepspor,Trabzonspor,Galatasaray;2004-2019;87;k
Alper Potuk;Türkiye;CM/LM;Eskişehirspor,Fenerbahçe,Ankaragücü;2009-2022;86;b
Özer Hurmacı;Türkiye;AM/LM;Ankaraspor,Fenerbahçe,Kasımpaşa,Trabzonspor;2006-2018;88;y
Uğur Boral;Türkiye;LM/LB;Gençlerbirliği,Fenerbahçe,Samsunspor,Beşiktaş;2003-2014;90;k
Ali Bilgin;Türkiye;AM/LM;Antalyaspor,Fenerbahçe,Kayserispor;2006-2014;83;y
Mehmet Topuz;Türkiye;RM/CM;Kayserispor,Fenerbahçe;2001-2016;88;b
Miroslav Stoch;Slovakya;LM/LW;Fenerbahçe,Bursaspor;2010-2018;90;k
Tonia Tisdell;Liberya;RM/LM;Ankaraspor,Mersin İdman Yurdu,Karabükspor,Osmanlıspor;2010-2020;89;k
Theo Weeks;Liberya;CM/DM;Ankaragücü;2006-2015;84;b
Marek Sapara;Slovakya;AM/CM;Ankaragücü,Trabzonspor,Gaziantepspor;2010-2014;85;p
Drago Gabrić;Hırvatistan;LM/RM;Trabzonspor;2009-2011;82;k
Ceyhun Gülselam;Türkiye;DM/CB;Trabzonspor,Galatasaray,Kayserispor;2008-2020;84;d
Alanzinho;Brezilya;AM/LM;Trabzonspor,Gaziantepspor;2009-2015;89;y
Adrian Mierzejewski;Polonya;AM/LM;Trabzonspor;2011-2014;87;y
Volkan Şen;Türkiye;RM/LM;Bursaspor,Trabzonspor,Fenerbahçe;2007-2020;90;k
Ozan İpek;Türkiye;LM;Bursaspor;2009-2018;86;k
Ivan Ergić;Sırbistan;CM/DM;Bursaspor;2009-2011;86;b
Federico Insúa;Arjantin;AM;Bursaspor;2010-2011;82;y
Ivelin Popov|I. Popov;Bulgaristan;AM/LM;Gaziantepspor;2010-2012;87;y
Júlio César de Souza|Julio Cesar;Brezilya;AM;Gaziantepspor;2007-2011;86;y
Tariq El Taib|El Taib;Libya;AM/LM;Gaziantepspor,Gençlerbirliği;2004-2007;88;y
Randall Azofeifa;Kosta Rika;CM/DM;Gençlerbirliği,Kayserispor;2011-2015;84;p
Mile Jedinak;Avustralya;DM/CM;Gençlerbirliği,Antalyaspor;2009-2011;84;d
James Troisi;Avustralya;AM/LM;Gençlerbirliği,Kayserispor;2008-2012;83;y
Labinot Harbuzi;İsveç;AM;Gençlerbirliği,Manisaspor;2009-2013;84;y
Badou Ndiaye;Senegal;CM;Osmanlıspor,Galatasaray,Trabzonspor,Adana Demirspor;2015-2024;87;b
Musa Çağıran;Türkiye;CM/AM;Galatasaray,Osmanlıspor,Bursaspor,Alanyaspor;2010-2022;83;b
Veli Kavlak;Avusturya;DM/CM;Beşiktaş;2011-2017;88;d
Bilal Kısa;Türkiye;CM/AM;Karabükspor,Akhisarspor,Galatasaray,Bursaspor;2003-2019;88;p
Kamil Grosicki;Polonya;RM/LM;Sivasspor;2011-2014;87;k
Aatif Chahechouhe|Aatif;Fas;AM/RM;Sivasspor,Fenerbahçe,Antalyaspor,Rizespor;2012-2021;89;y
Mehdi Taouil;Fas;AM;Sivasspor;2013-2016;81;y
Burhan Eşer;Türkiye;RM;Gençlerbirliği,Eskişehirspor,Sivasspor;2006-2017;84;k
Jonathan Santana|J. Santana;Paraguay;CM;Kayserispor;2010-2012;83;b
André Moritz|Moritz;Brezilya;AM;Kasımpaşa,Kayserispor,Mersin İdman Yurdu;2007-2013;85;y
Florin Cernat;Romanya;AM;Karabükspor;2010-2013;88;y
Emmanuel Culio|Culio;Arjantin;LM/CM;Galatasaray,Orduspor,Mersin İdman Yurdu;2011-2014;87;b
Sezer Öztürk;Türkiye;AM/LM;Manisaspor,Eskişehirspor,Fenerbahçe;2007-2016;88;y
Erkan Zengin;İsveç;LM/RM;Beşiktaş,Eskişehirspor,Trabzonspor,Karagümrük;2009-2022;88;k
Geremi Njitap|Geremi;Kamerun;DM/RB;Ankaragücü;2010-2010;86;d
Jérôme Rothen;Fransa;LM;Ankaragücü;2009-2010;82;k
Lorik Cana;Arnavutluk;DM/CB;Galatasaray;2010-2011;87;d
Jermaine Jones;ABD;DM/CM;Beşiktaş;2014-2014;84;d
Adem Ljajić;Sırbistan;AM/LM;Beşiktaş,Karagümrük;2018-2023;85;y
Shinji Kagawa;Japonya;AM;Beşiktaş;2019-2019;87;y
Marko Marin;Almanya;LM/AM;Trabzonspor;2016-2016;83;y
Ezequiel Scarione|Scarione;Arjantin;AM/CM;Kasımpaşa;2013-2016;84;y
Tabaré Viudez|Viudez;Uruguay;AM/LM;Kasımpaşa;2013-2015;84;y
Ryan Donk;Hollanda;DM/CB;Kasımpaşa,Galatasaray;2013-2022;89;d
Doka Madureira|Doka;Brezilya;RM/RW;Başakşehir;2011-2016;86;k
Eren Albayrak;Türkiye;LM/LB;Rizespor,Konyaspor,Antalyaspor;2009-2022;84;k
Ludovic Sylvestre|Sylvestre;Fransa;CM;Rizespor;2012-2016;82;p
Djalma Campos|Djalma;Angola;LM/RM;Kasımpaşa,Konyaspor,Gençlerbirliği,Alanyaspor;2012-2020;83;k
Ólafur Skúlason;İzlanda;DM;Gençlerbirliği,Karabükspor;2015-2018;81;d
Serhiy Rybalka;Ukrayna;DM;Sivasspor;2017-2020;80;d`,
F:`Aminu Umar;Nijerya;RW/LW;Samsunspor,Osmanlıspor,Rizespor;2013-2023;93;h
Theofanis Gekas;Yunanistan;ST;Samsunspor,Akhisarspor,Konyaspor,Eskişehirspor,Sivasspor;2012-2017;93;g
Pini Balili;İsrail;ST;İstanbulspor,Kayserispor,Sivasspor,Antalyaspor;2003-2011;91;g
Hervé Tum;Kamerun;ST;Sivasspor,Bursaspor,Başakşehir,Gençlerbirliği,Elazığspor;2004-2015;91;p
Yannick Kamanan|Kamanan;Fransa;ST;Sivasspor;2008-2012;89;h
Michael Eneramo;Nijerya;ST;Sivasspor,Beşiktaş,Karabükspor,Başakşehir;2011-2015;91;p
Souleymane Youla|Youla;Gine;ST;Gençlerbirliği,Beşiktaş,Eskişehirspor;2003-2012;92;h
Isaac Promise;Nijerya;ST;Gençlerbirliği,Trabzonspor,Manisaspor,Antalyaspor;2005-2014;88;h
Julius Aghahowa;Nijerya;ST;Kayserispor;2008-2009;89;h
Ariza Makukula;Portekiz;ST;Kayserispor,Manisaspor;2009-2012;92;p
Marcelo Zalayeta;Uruguay;ST;Kayserispor;2010-2011;87;p
Augustine Ahinful|Ahinful;Gana;ST;Ankaragücü,Trabzonspor,Ankaraspor;2001-2007;89;g
Jaba;Brezilya;ST;Ankaraspor,Antalyaspor;2003-2012;91;h
Darius Vassell;İngiltere;ST;Ankaragücü;2009-2010;91;h
Róbert Vittek;Slovakya;ST;Ankaragücü,Trabzonspor;2010-2013;88;g
Zdravko Lazarov;Bulgaristan;ST;Gaziantepspor,Kayseri Erciyesspor;2003-2007;87;g
Tomáš Jun;Çekya;ST;Trabzonspor,Beşiktaş;2005-2006;84;g
John Carew;Norveç;ST;Beşiktaş;2004-2005;88;p
Aílton;Brezilya;ST;Beşiktaş;2005-2006;89;g
Federico Higuaín|F. Higuain;Arjantin;ST;Beşiktaş;2007-2008;84;t
Filip Hološko;Slovakya;ST/RW;Manisaspor,Beşiktaş,Başakşehir,Rizespor;2006-2016;91;h
Mustafa Pektemek;Türkiye;ST;Gençlerbirliği,Beşiktaş,Başakşehir;2008-2022;90;g
Batuhan Karadeniz;Türkiye;ST;Beşiktaş,Eskişehirspor,Trabzonspor,Elazığspor;2007-2024;92;p
Dentinho;Brezilya;RW/ST;Beşiktaş;2013-2013;82;k
Tyler Boyd;ABD;LW/RW;Ankaragücü,Beşiktaş,Sivasspor;2019-2022;85;k
Jeremain Lens;Hollanda;RW/LW;Fenerbahçe,Beşiktaş,Karagümrük;2016-2022;88;k
Henri Bienvenu;Kamerun;ST;Fenerbahçe,Eskişehirspor;2011-2015;89;h
Mbwana Samatta;Tanzanya;ST;Fenerbahçe;2020-2021;87;g
Fernandão;Brezilya;ST;Bursaspor,Fenerbahçe,Alanyaspor;2014-2020;90;p
Colin Kazım-Richards|Kazım;Türkiye;RW/ST;Fenerbahçe,Galatasaray,Bursaspor;2007-2015;91;k
Jô;Brezilya;ST;Galatasaray;2010-2010;83;p
Bogdan Stancu;Romanya;ST;Galatasaray,Orduspor,Gençlerbirliği,Bursaspor;2011-2021;88;g
Sercan Yıldırım;Türkiye;ST/LW;Bursaspor,Galatasaray,Sivasspor;2008-2020;87;h
Hasan Kabze;Türkiye;ST;Galatasaray,Konyaspor,Orduspor;2004-2015;88;h
İbrahim Akın|İ. Akın;Türkiye;LW/ST;Beşiktaş,Başakşehir;2003-2016;88;k
Bruma;Portekiz;LW/RW;Galatasaray,Gaziantepspor,Fenerbahçe;2013-2023;85;k
Bruno Mezenga;Brezilya;ST;Orduspor,Akhisarspor,Eskişehirspor;2011-2017;85;p
Paulo Henrique;Brezilya;ST;Trabzonspor;2011-2015;84;g
Marc Janko;Avusturya;ST;Trabzonspor;2012-2014;85;p
Halil Altıntop;Türkiye;ST;Trabzonspor;2011-2013;86;g
Muhammet Demir;Türkiye;ST;Gaziantepspor,Trabzonspor,Gaziantep FK;2011-2023;84;g
Bruce Djite;Avustralya;ST;Gençlerbirliği;2008-2011;83;p
Ermin Zec;Bosna-Hersek;ST/RW;Gençlerbirliği,Karabükspor;2010-2017;87;h
Björn Vleminckx;Belçika;ST;Gençlerbirliği,Kayseri Erciyesspor;2012-2015;90;p
Moestafa El Kabir;Fas;LW/ST;Gençlerbirliği,Antalyaspor;2014-2020;84;h
Leonard Kweuke;Kamerun;ST;Rizespor;2013-2018;90;p
Deniz Kadah;Türkiye;ST;Rizespor,Antalyaspor;2013-2019;83;g
Patryk Tuszyński;Polonya;ST;Rizespor;2015-2018;81;p
Luton Shelton;Jamaika;ST;Karabükspor;2011-2013;86;h
İlhan Parlak;Türkiye;ST;Kayserispor,Fenerbahçe,Karabükspor;2005-2020;85;g
Lomana LuaLua;Kongo DC;ST/RW;Karabükspor,Rizespor;2011-2014;91;k
Mustapha Yatabaré;Mali;ST;Trabzonspor,Karabükspor,Konyaspor,Sivasspor;2014-2022;86;p
Yevhen Seleznyov|Seleznyov;Ukrayna;ST;Karabükspor,Akhisarspor;2017-2019;84;p
Hugo Rodallega;Kolombiya;ST;Akhisarspor,Trabzonspor,Denizlispor;2015-2021;90;g
David Barral;İspanya;ST;Orduspor;2012-2013;83;g
Nduka Ozokwo;Nijerya;ST;Kayserispor,Mersin İdman Yurdu;2010-2014;83;h
Márkó Futács;Macaristan;ST;Mersin İdman Yurdu;2014-2016;83;p
Welliton;Brezilya;ST;Mersin İdman Yurdu,Kayserispor;2014-2018;86;g
Diomansy Kamara;Senegal;ST/LW;Eskişehirspor;2011-2015;86;h
Metin Akan;Türkiye;ST;Ankaragücü;2009-2017;83;h
Mehmet Çakır;Türkiye;ST;Gençlerbirliği,Ankaragücü;2003-2015;85;g
Josh Simpson;Kanada;LW/ST;Manisaspor;2009-2012;88;h
Carlos Kahê|Kahe;Brezilya;ST;Gençlerbirliği,Manisaspor;2008-2012;85;p
Ergin Keleş;Türkiye;ST;Trabzonspor,Kasımpaşa,Karabükspor,Gaziantepspor;2005-2020;84;g
Dorge Kouemaha|Kouemaha;Kamerun;ST;Gaziantepspor,Eskişehirspor,Denizlispor;2012-2017;84;p
Taner Gülleri;Türkiye;ST;Kocaelispor,Rizespor;1998-2013;89;p
Veysel Cihan;Türkiye;ST;Konyaspor,Denizlispor;1997-2012;85;g
Dimitar Rangelov;Bulgaristan;ST;Konyaspor;2014-2017;83;t
Ciprian Marica;Romanya;ST;Konyaspor;2014-2015;82;p
Sanharib Malki;Suriye;ST;Kasımpaşa;2013-2016;84;p
Adem Büyük;Türkiye;ST;Kasımpaşa,Galatasaray,Yeni Malatyaspor;2005-2023;89;g
Samuel Eduok;Nijerya;ST/RW;Kasımpaşa,Erzurumspor;2015-2021;83;h
Raul Rusescu;Romanya;ST;Osmanlıspor;2015-2018;82;g
Okan Yılmaz|O. Yılmaz;Türkiye;ST;Bursaspor,Konyaspor;1996-2010;91;g
Sinan Kaloğlu;Türkiye;ST;Altay,Bursaspor,Vestel Manisaspor;2001-2014;88;h
Sebastián Pinto|S. Pinto;Şili;ST;Bursaspor;2011-2015;87;g
Kenny Miller;İskoçya;ST;Bursaspor;2011-2011;85;h
Turgay Bahadır;Avusturya;ST;Kayserispor,Bursaspor;2006-2014;85;t
John Utaka;Nijerya;ST/RW;Sivasspor;2013-2015;85;h
Ricardo Pedriel;Bolivya;ST;Sivasspor,Mersin İdman Yurdu;2010-2015;83;h
Mehmet Yıldız;Türkiye;ST;Sivasspor,Eskişehirspor;2003-2015;91;p
Murat Hacıoğlu;Türkiye;ST;Diyarbakırspor,Konyaspor,Kayserispor;1998-2013;83;g
Ömer Şişmanoğlu;Türkiye;ST;Kayserispor,Antalyaspor,Beşiktaş,Konyaspor;2008-2021;85;g`};
Object.assign(FLAG,{'Çad':'V#002664,#fecb00,#c60c30','Litvanya':'H#fdb913,#006a44,#c1272d','Liberya':'H#bf0a30,#fff,#bf0a30,#fff,#bf0a30,#fff,#bf0a30','Libya':'H#e70013,#111,#239e46','Belarus':'H#ce1720,#ce1720,#007c30','Meksika':'V#006847,#fff,#ce1126','İzlanda':'V#02529c,#dc1e35,#02529c,#02529c','Tanzanya':'H#1eb53a,#fcd116,#111,#00a3dd','Suriye':'H#ce1126,#fff,#111','Bolivya':'H#d52b1e,#f9e300,#007934','Tunus':'H#e70013,#fff,#e70013'});
{ // Kült listesi ile tüm zamanlar havuzundaki unutulmazları birleştir
const old={'Ömer Çatkıç':86,'Fevzi Tuncay':84,'Gökçek Vederson':87,'Ali Tandoğan':84,'Rigobert Song':86,'Emmanuel Eboué':90,'Sabri Sarıoğlu':94,'Serkan Balcı':85,'Capone':89,'Aurélien Chedjou':84,'Milan Rapaić':88,'Hasan Şaş':91,'Lincoln':87,'Elano':86,'Stephen Appiah':88,'Didier Zokora':90,'Pablo Batalla':92,'Pascal Nouma':95,'Ibrahim Yattara':94,'Deivid de Souza':90,'Emmanuel Emenike':93,'Mateja Kežman':85,'Daniel Güiza':91,'Bobô':91,'Pierre Webó':90,'Moussa Sow':89,'Umut Bulut':91,'Ümit Karan':89,'Márcio Nobre':89,'Johan Elmander':86,'Mathieu Valbuena':84};
const n0=mk(KULT,0),nn=new Set(n0.map(p=>p.n)),ex=CATS.t.P.filter(p=>old[p.n]&&!nn.has(p.n)).map(p=>{const d=old[p.n]-p.o;return{...p,o:old[p.n],at:p.at.map(x=>Math.max(22,Math.min(98,x+d)))}});
const all=[...n0,...ex],need={K:30,D:75,O:75,F:75},r=[];for(const g of 'KDOF')r.push(...all.filter(p=>p.g===g).sort((a,b)=>b.o-a.o).slice(0,need[g]));
CATS.kult={n:'Süper Lig, kült oyuncular',d:'Hurşut, Aminu Umar, Yattara... Puan efsaneliğe göre, 20 hoca',P:r.map((p,id)=>({...p,id})),C:CATS.t.C};
}
