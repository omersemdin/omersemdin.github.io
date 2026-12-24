// Genişletilmiş havuzlar: 8 kategori, her birinde 30 kaleci, 75 defans, 75 orta saha, 75 forvet
const YW={K:`Gilmar;Brezilya;GK;Corinthians,Santos;1951-1969;89;c
Rüştü Reçber|Rüştü;Türkiye;GK;Antalyaspor,Fenerbahçe,Barcelona,Beşiktaş;1991-2012;87;c
Dida;Brezilya;GK;Cruzeiro,Corinthians,Milan;1992-2015;88;c
Hans van Breukelen|Van Breukelen;Hollanda;GK;Utrecht,Nottingham Forest,PSV;1976-1994;87;c
Michel Preud'homme;Belçika;GK;Standard Liege,Mechelen,Benfica;1977-1999;89;c
Jan Oblak;Slovenya;GK;Benfica,Atletico Madrid;2010-2026;89;c
Gianluigi Donnarumma;İtalya;GK;Milan,PSG,Man City;2015-2026;89;c
Keylor Navas|K. Navas;Kosta Rika;GK;Levante,Real Madrid,PSG;2005-2026;88;c
Jens Lehmann;Almanya;GK;Schalke,Milan,Dortmund,Arsenal;1987-2011;87;a
Harald Schumacher;Almanya;GK;Köln,Schalke,Fenerbahçe;1972-1996;89;c`,
D:`Diego Godín;Uruguay;CB;Villarreal,Atletico Madrid,Inter;2003-2023;88;s
Vincent Kompany;Belçika;CB;Anderlecht,Hamburg,Man City;2003-2020;89;s
Raphaël Varane|Varane;Fransa;CB;Lens,Real Madrid,Man United;2010-2024;89;h
Marquinhos;Brezilya;CB;Corinthians,Roma,PSG;2012-2026;88;p
Leonardo Bonucci;İtalya;CB;Juventus,Milan,Inter;2005-2024;88;p
Walter Samuel;Arjantin;CB;Boca Juniors,Roma,Real Madrid,Inter;1996-2016;89;s
Roberto Ayala;Arjantin;CB;River Plate,Napoli,Milan,Valencia;1991-2010;89;s
Ricardo Carvalho;Portekiz;CB;Porto,Chelsea,Real Madrid,Monaco;1997-2017;88;p
Tony Adams|T. Adams;İngiltere;CB;Arsenal;1983-2002;89;s
Pepe;Portekiz;CB;Porto,Real Madrid,Beşiktaş;2001-2024;88;h
Manfred Kaltz;Almanya;RB;Hamburg,Bordeaux;1971-1991;88;b
Gary Neville|G. Neville;İngiltere;RB;Man United;1992-2011;87;d
Denis Irwin;İrlanda;LB/RB;Leeds,Man United;1983-2004;86;b
Patrice Evra;Fransa;LB;Monaco,Man United,Juventus;1998-2018;88;b
Jordi Alba|J. Alba;İspanya;LB;Valencia,Barcelona,Inter Miami;2007-2025;88;b
Dani Carvajal;İspanya;RB;Leverkusen,Real Madrid;2010-2026;88;d
Achraf Hakimi|Hakimi;Fas;RB;Real Madrid,Dortmund,Inter,PSG;2017-2026;89;b
Éric Abidal|Abidal;Fransa;LB/CB;Monaco,Lyon,Barcelona;2000-2014;87;d
Leandro;Brezilya;RB;Flamengo;1978-1990;88;b
Wim Suurbier;Hollanda;RB;Ajax,Schalke;1964-1982;87;b
Mats Hummels;Almanya;CB;Bayern Münih,Dortmund,Roma;2006-2025;88;p
Maxime Bossis;Fransa;LB/CB;Nantes;1973-1991;87;d
Manuel Amoros;Fransa;RB/LB;Monaco,Marsilya,Lyon;1980-1996;88;b
Jérôme Boateng;Almanya;CB/RB;Hamburg,Man City,Bayern Münih,Lyon;2007-2024;88;h
Rúben Dias|R. Dias;Portekiz;CB;Benfica,Man City;2017-2026;88;s`,
O:`Dejan Savićević;Karadağ;AM/LM;Kızılyıldız,Milan;1983-2001;89;y
Zvonimir Boban;Hırvatistan;AM/CM;Dinamo Zagreb,Milan;1985-2001;88;p
Robert Prosinečki;Hırvatistan;CM/AM;Kızılyıldız,Real Madrid,Barcelona,Sevilla;1986-2004;88;p
Carlos Valderrama;Kolombiya;AM/CM;Montpellier,Valladolid;1981-2004;88;y
Didier Deschamps;Fransa;DM/CM;Nantes,Marsilya,Juventus,Chelsea,Valencia;1985-2001;88;d
Stefan Effenberg;Almanya;CM;Mönchengladbach,Bayern Münih,Fiorentina;1987-2004;88;b
Juan Sebastián Verón|Verón;Arjantin;CM/AM;Sampdoria,Parma,Lazio,Man United,Chelsea,Inter;1993-2017;88;p
Deco;Portekiz;AM/CM;Porto,Barcelona,Chelsea;1997-2013;89;y
Cesc Fàbregas|Fàbregas;İspanya;CM/AM;Arsenal,Barcelona,Chelsea,Monaco;2003-2023;89;p
David Silva|D. Silva;İspanya;LM/AM;Valencia,Man City,Real Sociedad;2003-2023;90;y
Mesut Özil;Almanya;AM/RM;Schalke,Werder Bremen,Real Madrid,Arsenal,Fenerbahçe;2005-2023;89;y
Wesley Sneijder;Hollanda;AM/CM;Ajax,Real Madrid,Inter,Galatasaray;2002-2019;89;y
Yaya Touré|Y. Touré;Fildişi Sahili;CM/DM;Olympiakos,Monaco,Barcelona,Man City;2001-2019;90;b
Arturo Vidal;Şili;CM/DM;Leverkusen,Juventus,Bayern Münih,Barcelona,Inter;2005-2025;88;b
Ivan Rakitić;Hırvatistan;CM/AM;Schalke,Sevilla,Barcelona;2005-2025;87;p
Günter Netzer;Almanya;CM/AM;Mönchengladbach,Real Madrid;1963-1977;91;p
Bernd Schuster;Almanya;CM/AM;Köln,Barcelona,Real Madrid,Atletico Madrid,Leverkusen;1978-1997;90;p
Jean Tigana;Fransa;CM/DM;Lyon,Bordeaux,Marsilya;1975-1991;90;b
Alain Giresse;Fransa;CM/AM;Bordeaux,Marsilya;1970-1988;89;p
Marco Tardelli;İtalya;CM/DM;Juventus,Inter;1972-1988;90;b
Gérson;Brezilya;CM;Flamengo,Botafogo,Sao Paulo;1959-1974;91;p
Marc Overmars;Hollanda;LM/LW;Ajax,Arsenal,Barcelona;1990-2009;88;k
Jari Litmanen;Finlandiya;AM/ST;Ajax,Barcelona,Liverpool;1987-2011;89;y
Gaizka Mendieta;İspanya;RM/CM;Valencia,Lazio,Barcelona,Middlesbrough;1992-2008;88;b
Paul Gascoigne;İngiltere;AM/CM;Newcastle,Tottenham,Lazio,Rangers,Middlesbrough,Everton;1985-2004;88;y`,
F:`Erling Haaland;Norveç;ST;Dortmund,Man City;2016-2026;91;g
Vinícius Júnior|Vini Jr.;Brezilya;LW;Flamengo,Real Madrid;2017-2026;90;k
Jürgen Klinsmann;Almanya;ST;Stuttgart,Inter,Monaco,Tottenham,Bayern Münih;1981-1999;90;g
Jean-Pierre Papin;Fransa;ST;Marsilya,Milan,Bayern Münih,Bordeaux;1984-1998;90;g
Ian Rush|I. Rush;Galler;ST;Liverpool,Juventus,Leeds,Newcastle;1978-2000;90;g
Denis Law;İskoçya;ST;Man City,Torino,Man United;1956-1974;92;g
Jimmy Greaves;İngiltere;ST;Chelsea,Milan,Tottenham,West Ham;1957-1971;91;g
Luigi Riva;İtalya;ST/LW;Cagliari;1962-1976;91;g
Giuseppe Meazza;İtalya;ST/AM;Inter,Milan,Juventus;1927-1947;93;t
Paolo Rossi|P. Rossi;İtalya;ST;Vicenza,Juventus,Milan;1973-1987;90;g
Zbigniew Boniek;Polonya;ST/LW;Widzew Lodz,Juventus,Roma;1975-1988;90;h
Sándor Kocsis|Kocsis;Macaristan;ST;Honved,Barcelona;1945-1966;91;p
Christian Vieri;İtalya;ST;Juventus,Atletico Madrid,Lazio,Inter,Milan;1991-2009;89;p
Filippo Inzaghi;İtalya;ST;Atalanta,Juventus,Milan;1991-2012;88;g
Hernán Crespo|Crespo;Arjantin;ST;River Plate,Parma,Lazio,Inter,Chelsea,Milan;1993-2012;89;g
David Villa|D. Villa;İspanya;ST/LW;Zaragoza,Valencia,Barcelona,Atletico Madrid;2000-2020;89;g
Fernando Torres|F. Torres;İspanya;ST;Atletico Madrid,Liverpool,Chelsea,Milan;2001-2019;89;h
Wayne Rooney;İngiltere;ST/AM;Everton,Man United;2002-2021;90;t
Eden Hazard|E. Hazard;Belçika;LW/AM;Lille,Chelsea,Real Madrid;2007-2023;90;k
Sadio Mané|S. Mané;Senegal;LW/RW;Southampton,Liverpool,Bayern Münih,Al-Nassr;2011-2026;89;h
Bebeto;Brezilya;ST;Flamengo,Vasco,Deportivo;1983-2002;88;t
Careca;Brezilya;ST;Sao Paulo,Napoli;1978-1999;90;g
Carlos Tevez|C. Tevez;Arjantin;ST;Boca Juniors,Corinthians,West Ham,Man United,Man City,Juventus;2001-2021;88;t
Stanley Matthews|S. Matthews;İngiltere;RW/RM;Stoke,Blackpool;1932-1965;93;k
Raymond Kopa;Fransa;RW/AM;Reims,Real Madrid;1949-1967;92;t`};
const YWC={K:`Senne Lammens;Belçika;GK;Club Brugge,Antwerp,Man United;2021-2026;83;c
Robin Roefs;Hollanda;GK;NEC,Sunderland;2022-2026;82;c
Bart Verbruggen;Hollanda;GK;Anderlecht,Brighton;2020-2026;82;a
Álex Remiro|Remiro;İspanya;GK;Real Sociedad;2015-2026;84;a
Jonas Urbig;Almanya;GK;Köln,Bayern Münih;2021-2026;81;a
Lucas Chevalier|L. Chevalier;Fransa;GK;Lille,PSG;2020-2026;83;a
Marc-André ter Stegen|Ter Stegen;Almanya;GK;Mönchengladbach,Barcelona,Ajax;2010-2026;82;a
James Trafford;İngiltere;GK;Burnley,Man City,Leeds;2020-2026;80;a
Alexander Nübel;Almanya;GK;Schalke,Stuttgart,Beşiktaş;2015-2026;80;a
Yassine Bounou|Bounou;Fas;GK;Girona,Sevilla,Al-Hilal;2011-2026;84;c`,
D:`Nico O'Reilly;İngiltere;LB/CM;Man City;2023-2026;84;b
Matheus Nunes|M. Nunes;Portekiz;RB/CM;Sporting,Wolves,Man City;2018-2026;84;b
Daniel Muñoz|Da. Muñoz;Kolombiya;RB;Genk,Crystal Palace,Nottingham Forest;2017-2026;83;b
Murillo;Brezilya;CB;Corinthians,Nottingham Forest;2022-2026;82;h
Lisandro Martínez|Li. Martínez;Arjantin;CB;Ajax,Man United;2017-2026;83;p
Abdukodir Khusanov;Özbekistan;CB;Lens,Man City;2022-2026;83;h
Marcos Senesi;Arjantin;CB;Feyenoord,Bournemouth,Tottenham;2016-2026;82;p
Harry Maguire;İngiltere;CB;Hull,Leicester,Man United;2011-2026;81;s
Theo Hernández|T. Hernández;Fransa;LB;Real Madrid,Milan,Al-Hilal;2015-2026;84;b
David Raum;Almanya;LB;Hoffenheim,RB Leipzig;2016-2026;83;b
Castello Lukeba;Fransa;CB;Lyon,RB Leipzig;2021-2026;82;h
Giorgio Scalvini;İtalya;CB;Atalanta;2021-2026;81;p
Pierre Kalulu;Fransa;RB/CB;Milan,Juventus;2020-2026;82;d
Andrea Cambiaso;İtalya;LB/RB;Genoa,Juventus;2018-2026;82;b
Álvaro Carreras;İspanya;LB;Benfica,Real Madrid;2022-2026;83;b
Gonçalo Inácio|G. Inácio;Portekiz;CB;Sporting;2020-2026;83;p
Dávid Hancko;Slovakya;CB/LB;Sparta Prag,Feyenoord,Atletico Madrid;2015-2026;83;d
Robin Le Normand;İspanya;CB;Real Sociedad,Atletico Madrid;2016-2026;82;s
Rayan Aït-Nouri;Cezayir;LB;Wolves,Man City;2018-2026;82;b
Luka Vušković;Hırvatistan;CB;Hajduk Split,Hamburg,Tottenham,Brighton;2023-2026;82;s
Nikola Milenković;Sırbistan;CB;Fiorentina,Nottingham Forest;2015-2026;81;s
Edmond Tapsoba;Burkina Faso;CB;Leverkusen;2018-2026;83;h
Aymeric Laporte;İspanya;CB;Athletic Bilbao,Man City,Al-Nassr;2012-2026;82;p
Milan Škriniar;Slovakya;CB;Inter,PSG,Fenerbahçe;2012-2026;83;s
Davinson Sánchez|D. Sánchez;Kolombiya;CB;Ajax,Tottenham,Galatasaray;2013-2026;82;h`,
O:`Warren Zaïre-Emery;Fransa;CM/RB;PSG;2022-2026;85;b
John McGinn;İskoçya;CM/RM;Hibernian,Aston Villa;2012-2026;84;b
Morgan Gibbs-White|Gibbs-White;İngiltere;AM;Wolves,Nottingham Forest;2017-2026;84;y
Mikel Merino|M. Merino;İspanya;CM;Real Sociedad,Arsenal;2014-2026;84;b
James Maddison;İngiltere;AM/CM;Norwich,Leicester,Tottenham;2014-2026;83;y
Jack Grealish;İngiltere;LM/LW;Aston Villa,Man City,Everton;2013-2026;83;k
Cody Gakpo;Hollanda;LM/LW;PSV,Liverpool;2018-2026;83;k
Adam Wharton;İngiltere;CM/DM;Blackburn,Crystal Palace;2022-2026;83;p
Boubacar Kamara;Fransa;DM/CB;Marsilya,Aston Villa;2016-2026;84;d
Gavi;İspanya;CM/LM;Barcelona;2021-2026;83;b
Kobbie Mainoo;İngiltere;CM/DM;Man United;2022-2026;82;p
Mohammed Kudus;Gana;RM/RW;Ajax,West Ham,Tottenham;2018-2026;82;k
Xavi Simons|X. Simons;Hollanda;AM/LM;PSV,RB Leipzig,Tottenham;2021-2026;82;y
Manuel Locatelli;İtalya;DM/CM;Milan,Sassuolo,Juventus;2016-2026;83;d
Álex Baena|Baena;İspanya;LM/AM;Villarreal,Atletico Madrid;2020-2026;83;y
Isco;İspanya;AM;Malaga,Real Madrid,Sevilla,Betis;2010-2026;84;y
Morten Hjulmand;Danimarka;DM/CM;Lecce,Sporting,Atletico Madrid;2018-2026;84;d
Leon Goretzka;Almanya;CM;Schalke,Bayern Münih,Aston Villa;2012-2026;83;b
Aleksandar Pavlović|A. Pavlović;Almanya;DM/CM;Bayern Münih;2023-2026;84;p
Kang-in Lee|Kang-in;G. Kore;AM/RM;Mallorca,PSG,Atletico Madrid;2018-2026;82;y
Stanislav Lobotka;Slovakya;DM/CM;Celta Vigo,Napoli;2013-2026;84;p
Khéphren Thuram|K. Thuram;Fransa;CM;Nice,Juventus;2018-2026;82;b
Orkun Kökçü;Türkiye;CM/AM;Feyenoord,Benfica,Beşiktaş;2018-2026;83;p
Marco Asensio|Asensio;İspanya;AM/RM;Real Madrid,PSG,Aston Villa,Fenerbahçe;2013-2026;83;y
Angelo Stiller;Almanya;CM/DM;Bayern Münih,Hoffenheim,Stuttgart;2020-2026;83;p`,
F:`Ollie Watkins;İngiltere;ST;Brentford,Aston Villa,Al-Hilal;2014-2026;83;h
Marcus Rashford;İngiltere;LW/ST;Man United,Aston Villa,Barcelona;2015-2026;83;h
Christos Tzolis;Yunanistan;LW;PAOK,Club Brugge,Arsenal;2019-2026;82;k
Igor Thiago;Brezilya;ST;Club Brugge,Brentford;2019-2026;83;p
Kai Havertz;Almanya;ST/AM;Leverkusen,Chelsea,Arsenal;2016-2026;82;t
Jean-Philippe Mateta;Fransa;ST;Mainz,Crystal Palace;2015-2026;82;p
Pedro Neto|P. Neto;Portekiz;RW/LW;Lazio,Wolves,Chelsea;2017-2026;82;k
Serge Gnabry;Almanya;RW/AM;Arsenal,Werder Bremen,Bayern Münih;2012-2026;83;k
Karim Adeyemi;Almanya;RW/LW;Salzburg,Dortmund,Barcelona;2018-2026;82;h
Mateo Retegui;İtalya;ST;Genoa,Atalanta,Al-Qadsiah;2018-2026;82;g
Francisco Conceição|F. Conceição;Portekiz;RW;Porto,Juventus;2021-2026;82;k
Matías Soulé|Soulé;Arjantin;RW/AM;Juventus,Roma;2021-2026;82;k
Alexander Sørloth;Norveç;ST;Trabzonspor,Villarreal,Atletico Madrid;2013-2026;82;p
Alberto Moleiro;İspanya;LW/AM;Las Palmas,Villarreal;2021-2026;82;t
Abde Ezzalzouli|Abde;Fas;LW;Barcelona,Betis;2021-2026;82;k
Antony;Brezilya;RW;Ajax,Man United,Betis;2018-2026;82;k
Takefusa Kubo;Japonya;RW;Real Madrid,Mallorca,Real Sociedad;2017-2026;82;k
Iñaki Williams|I. Williams;Gana;RW/ST;Athletic Bilbao;2014-2026;82;h
Leandro Trossard;Belçika;LW/AM;Genk,Brighton,Arsenal,Beşiktaş;2012-2026;83;t
Romelu Lukaku;Belçika;ST;Chelsea,Everton,Man United,Inter,Roma,Napoli,Fenerbahçe;2009-2026;82;p
Leroy Sané;Almanya;RW/LW;Schalke,Man City,Bayern Münih,Galatasaray;2014-2026;82;k
Luis Javier Suárez|L. J. Suárez;Kolombiya;ST;Marsilya,Almeria,Sporting;2016-2026;83;g
Vangelis Pavlidis;Yunanistan;ST;AZ Alkmaar,Benfica;2015-2026;82;g
Samu Aghehowa|Samu;İspanya;ST;Atletico Madrid,Porto;2022-2026;81;p
Estêvão;Brezilya;RW/RM;Palmeiras,Chelsea;2023-2026;82;k`};
const YT={K:`Dominik Livaković;Hırvatistan;GK;Fenerbahçe;2023-2025;86;c
Mert Günok|M. Günok;Türkiye;GK;Fenerbahçe,Bursaspor,Başakşehir,Beşiktaş;2009-2026;84;c
Altay Bayındır|Altay;Türkiye;GK;Ankaragücü,Fenerbahçe;2018-2023;84;c
Ederson;Brezilya;GK;Fenerbahçe;2025-2026;88;a
Şükrü Ersoy|Ş. Ersoy;Türkiye;GK;Fenerbahçe;1950-1962;85;c
Fevzi Tuncay|Fevzi;Türkiye;GK;Beşiktaş;1997-2008;81;c
Volkan Babacan|Babacan;Türkiye;GK;Fenerbahçe,Manisaspor,Başakşehir;2007-2026;82;c
Ömer Çatkıç|Ö. Çatkıç;Türkiye;GK;Gaziantepspor,Bursaspor,Antalyaspor;1994-2014;82;c
Ersin Destanoğlu|Ersin;Türkiye;GK;Beşiktaş;2018-2026;81;c
Eser Özaltındere|Eser;Türkiye;GK;Galatasaray;1977-1984;81;c`,
D:`Martin Škrtel;Slovakya;CB;Fenerbahçe,Başakşehir;2016-2021;86;s
Tomáš Sivok;Çekya;CB/DM;Beşiktaş,Bursaspor;2008-2017;85;s
Arkadiusz Głowacki;Polonya;CB;Trabzonspor;2010-2012;83;s
Aurélien Chedjou;Kamerun;CB;Galatasaray,Başakşehir;2013-2019;85;h
Jason Denayer;Belçika;CB/RB;Galatasaray;2015-2018;84;h
Maicon Roque|Maicon R.;Brezilya;CB;Galatasaray;2017-2019;83;s
Christian Luyindama;Kongo DC;CB;Galatasaray;2019-2022;83;h
Serdar Aziz|S. Aziz;Türkiye;CB;Bursaspor,Galatasaray,Fenerbahçe;2008-2024;83;s
Ersan Gülüm|Ersan;Türkiye;CB;Adanaspor,Beşiktaş;2006-2020;82;s
Ömer Erdoğan|Ö. Erdoğan;Türkiye;CB;Galatasaray,Bursaspor;1998-2012;82;s
İbrahim Toraman|Toraman;Türkiye;CB/RB;Gaziantepspor,Beşiktaş,Sivasspor;2000-2016;84;s
Edu Dracena;Brezilya;CB;Fenerbahçe;2006-2009;85;s
Semih Kaya|S. Kaya;Türkiye;CB;Galatasaray;2008-2021;83;h
İbrahim Üzülmez|Üzülmez;Türkiye;LB;Gaziantepspor,Beşiktaş;1997-2011;84;d
Gökçek Vederson|Vederson;Türkiye;LB/LM;Ankaragücü,Fenerbahçe,Bursaspor,Antalyaspor;2005-2014;83;b
Reto Ziegler;İsviçre;LB;Fenerbahçe;2011-2013;82;d
Alex Telles;Brezilya;LB;Galatasaray;2014-2016;87;b
Yuto Nagatomo;Japonya;LB;Galatasaray;2018-2020;84;d
Serkan Balcı|S. Balcı;Türkiye;RB/RM;Fenerbahçe,Trabzonspor,Antalyaspor;2004-2018;82;d
Şener Özbayraklı|Şener;Türkiye;RB;Bursaspor,Fenerbahçe,Galatasaray;2011-2024;82;b
Bright Osayi-Samuel|Osayi;Nijerya;RB/RM;Fenerbahçe;2021-2025;85;b
Sacha Boey;Fransa;RB;Galatasaray;2021-2026;87;d
Valentin Rosier;Fransa;RB;Beşiktaş;2020-2024;83;b
Ali Tandoğan|A. Tandoğan;Türkiye;RB/RM;Denizlispor,Gençlerbirliği,Beşiktaş,Bursaspor;1998-2013;81;b
Nélson Semedo;Portekiz;RB;Fenerbahçe;2025-2026;84;b`,
O:`Josef de Souza|J. Souza;Brezilya;DM/CM;Fenerbahçe,Beşiktaş;2015-2023;87;d
Gary Medel;Şili;DM/CB;Beşiktaş;2017-2020;87;d
Nuri Şahin|N. Şahin;Türkiye;CM/DM;Antalyaspor;2020-2021;83;p
Didier Zokora;Fildişi Sahili;DM/CB;Trabzonspor;2011-2014;84;d
Cristian Baroni|Cristian;Brezilya;CM/DM;Fenerbahçe;2009-2014;85;b
Raul Meireles;Portekiz;CM;Fenerbahçe;2012-2016;86;b
Diego Ribas|Diego;Brezilya;AM;Fenerbahçe;2014-2016;87;y
Lincoln;Brezilya;AM/CM;Galatasaray;2007-2009;88;y
Elano;Brezilya;CM/AM;Galatasaray;2009-2010;86;p
Ayhan Akman|Ayhan;Türkiye;CM;Gaziantepspor,Beşiktaş,Galatasaray;1995-2012;84;b
Kléberson;Brezilya;CM/DM;Beşiktaş;2005-2007;84;b
Hüseyin Çimşir|H. Çimşir;Türkiye;DM/CM;Trabzonspor,Bursaspor;1996-2012;83;d
Selçuk Şahin|Sel. Şahin;Türkiye;DM/CM;İstanbulspor,Fenerbahçe,Göztepe;2000-2018;82;d
Mehmet Ekici|M. Ekici;Türkiye;AM/CM;Trabzonspor,Fenerbahçe;2014-2019;84;y
Mathieu Valbuena;Fransa;LM/AM;Fenerbahçe;2017-2019;87;k
José Sosa|J. Sosa;Arjantin;CM/AM;Beşiktaş,Trabzonspor,Fenerbahçe;2014-2022;88;p
Abdülkadir Ömür|A. Ömür;Türkiye;AM/RM;Trabzonspor;2016-2024;84;y
Yusuf Yazıcı|Y. Yazıcı;Türkiye;AM/RM;Trabzonspor;2015-2024;85;y
İrfan Can Kahveci|İrfan Can;Türkiye;RM/AM;Gençlerbirliği,Başakşehir,Fenerbahçe;2012-2026;85;y
Sérgio Oliveira|S. Oliveira;Portekiz;CM;Galatasaray;2022-2024;85;p
Steven Nzonzi;Fransa;DM;Galatasaray;2019-2020;84;d
Jean Michaël Seri|Seri;Fildişi Sahili;CM;Galatasaray,Hatayspor;2019-2024;84;p
Fernando Reges|Fernando;Brezilya;DM;Galatasaray;2017-2019;88;d
Gedson Fernandes|Gedson;Portekiz;CM/RM;Galatasaray,Beşiktaş;2021-2025;86;b
Rafa Silva|Rafa;Portekiz;AM/LM;Beşiktaş;2024-2026;88;y`,
F:`Deivid de Souza|Deivid;Brezilya;ST/AM;Fenerbahçe;2006-2010;86;t
Umut Bulut|U. Bulut;Türkiye;ST;Ankaragücü,Trabzonspor,Galatasaray,Kayserispor;2001-2020;86;g
Johan Elmander;İsveç;ST/AM;Galatasaray;2011-2013;86;t
Emmanuel Emenike;Nijerya;ST;Karabükspor,Fenerbahçe;2009-2020;87;h
Pierre Webó|Webó;Kamerun;ST;Başakşehir,Fenerbahçe;2011-2017;86;p
Gökhan Ünal|G. Ünal;Türkiye;ST;Kayserispor,Trabzonspor,Fenerbahçe;2003-2014;84;g
Necati Ateş|Necati A.;Türkiye;ST;Adanaspor,Galatasaray,Antalyaspor,Eskişehirspor;1998-2015;86;g
Ümit Karan|Ü. Karan;Türkiye;ST;Gençlerbirliği,Galatasaray,Eskişehirspor;1996-2011;87;g
Arif Erdem|Arif;Türkiye;ST/RW;Galatasaray,Başakşehir;1991-2005;89;h
Serhat Akın|Serhat;Türkiye;ST;Fenerbahçe;2000-2011;83;h
Mateja Kežman;Sırbistan;ST;Fenerbahçe;2006-2008;86;g
Daniel Güiza;İspanya;ST;Fenerbahçe;2008-2011;85;g
Bobô;Brezilya;ST;Beşiktaş,Kayserispor;2006-2015;87;g
Hugo Almeida|H. Almeida;Portekiz;ST;Beşiktaş;2011-2014;86;p
Cyle Larin;Kanada;ST;Beşiktaş;2018-2022;85;g
Michy Batshuayi;Belçika;ST;Beşiktaş,Fenerbahçe,Galatasaray;2021-2025;88;g
Vágner Love|V. Love;Brezilya;ST;Alanyaspor,Beşiktaş;2016-2019;88;t
Álvaro Negredo;İspanya;ST;Beşiktaş;2017-2018;84;g
Sofiane Feghouli;Cezayir;RW/RM;Galatasaray,Karagümrük;2017-2024;87;k
Henry Onyekuru;Nijerya;LW;Galatasaray,Adana Demirspor;2018-2023;86;h
Garry Rodrigues;Yeşil Burun Adaları;LW/RW;Galatasaray,Fenerbahçe,Ankaragücü;2017-2024;86;k
Saffet Sancaklı|Saffet;Türkiye;ST;Kocaelispor,Galatasaray,Fenerbahçe;1987-1999;87;g
Ertuğrul Sağlam|E. Sağlam;Türkiye;ST;Samsunspor,Beşiktaş;1988-2003;86;g
Daniel Amokachi;Nijerya;ST;Beşiktaş;1996-1999;87;h
Leroy Sané;Almanya;RW/LW;Galatasaray;2025-2026;89;k`};
const YTC={K:`Gökhan Akkan|G. Akkan;Türkiye;GK;Rizespor,Gençlerbirliği;2014-2026;69;c
Doğan Alemdar|D. Alemdar;Türkiye;GK;Kayserispor,Rennes,Başakşehir,Beşiktaş;2019-2026;71;c
Bilal Bayazıt|B. Bayazıt;Türkiye;GK;Kayserispor,Samsunspor;2018-2026;70;c
Tarık Çetin|T. Çetin;Türkiye;GK;Rizespor;2015-2026;70;c
Ertuğrul Taşkıran|Taşkıran;Türkiye;GK;Fenerbahçe,Samsunspor,Alanyaspor,Erzurumspor;2008-2026;68;c
Volkan Babacan|Babacan;Türkiye;GK;Fenerbahçe,Manisaspor,Başakşehir;2007-2026;67;c
Burak Bozan|B. Bozan;Türkiye;GK;Gaziantep FK,Amedspor;2018-2026;68;c
Kacper Tobiasz;Polonya;GK;Legia Varşova,Gaziantep FK;2020-2026;70;c
Erhan Erentürk|E. Erentürk;Türkiye;GK;Gençlerbirliği,Çorum FK;2014-2026;67;c
Rajmund Tóth|R. Tóth;Macaristan;GK;Györ,Konyaspor;2022-2026;68;c`,
D:`Florent Hadergjonaj;Kosova;RB/RM;Huddersfield,Kasımpaşa,Alanyaspor;2013-2026;73;b
Yasin Özcan|Y. Özcan;Türkiye;CB/LB;Kasımpaşa,Aston Villa,Beşiktaş;2022-2026;73;h
Ümit Akdağ|Ü. Akdağ;Türkiye;CB;Alanyaspor,Beşiktaş;2021-2026;72;s
Serdar Saatçı|S. Saatçı;Türkiye;CB;Beşiktaş,Trabzonspor,Çorum FK;2020-2026;71;s
Festy Ebosele;İrlanda;RB/RM;Derby,Udinese,Başakşehir,Erzurumspor;2020-2026;71;b
Ömer Ali Şahiner|Ö. Ali;Türkiye;RB/LB;Konyaspor,Başakşehir;2012-2026;71;d
Fidan Aliti;Kosova;CB;Zürih,Alanyaspor;2012-2026;71;d
Myenty Abena;Surinam;CB;Ferencvaros,Gaziantep FK;2017-2026;71;h
Arda Kızıldağ|A. Kızıldağ;Türkiye;CB;Gaziantep FK;2018-2026;71;s
Gabriele Guarino;İtalya;CB;Empoli,Samsunspor;2023-2026;71;s
Igor Drapiński;Polonya;CB/LB;Piast Gliwice,Samsunspor;2022-2026;71;d
Strahinja Eraković;Sırbistan;CB;Kızılyıldız,Zenit,Samsunspor;2019-2026;73;s
Modibo Sagnan;Gine-Bissau;CB;Real Sociedad,Montpellier,Rizespor;2018-2026;73;h
Matej Maglica;Hırvatistan;CB;Darmstadt,Kocaelispor;2019-2026;73;s
Toni Borevković;Hırvatistan;CB;Rio Ave,Vitoria Guimaraes,Samsunspor;2018-2026;72;s
Matei Ilie;Romanya;CB;CFR Cluj,Kasımpaşa;2021-2026;72;s
Lumbardh Dellova;Kosova;CB;CSKA Sofya,Amedspor;2021-2026;71;p
David Bates;İskoçya;CB;Hamburg,Standard Liege,Amedspor;2014-2026;69;s
Zakaria Ariss;Fransa;LB;Bastia,Rizespor;2022-2026;71;b
Simone Giordano;İtalya;LB;Sampdoria,Eyüpspor;2020-2026;71;b
Taha Şahin|Taha;Türkiye;RB;Rizespor;2019-2026;71;b
Joe Mendes|J. Mendes;İsveç;RB;Braga,Samsunspor;2021-2026;72;b
Florin Ștefan|F. Ștefan;Romanya;LB;Sepsi,Rapid Bükreş,Gaziantep FK;2015-2026;69;d
Umut Meraş|U. Meraş;Türkiye;LB;Bursaspor,Le Havre,Beşiktaş,Eyüpspor,Amedspor;2015-2026;71;b
Taylan Bulut|T. Bulut;Türkiye;RB;Schalke,Beşiktaş;2023-2026;71;b`,
O:`Deniz Türüç|D. Türüç;Türkiye;RM/LM;Kayserispor,Fenerbahçe,Başakşehir;2013-2026;73;k
Afonso Sousa|A. Sousa;Portekiz;AM/CM;Lech Poznan,Samsunspor;2019-2026;74;y
Berkan Kutlu|B. Kutlu;Türkiye;DM/CM;Alanyaspor,Galatasaray,Konyaspor,Kocaelispor;2017-2026;72;d
Emre Kılınç|E. Kılınç;Türkiye;LM/RM;Sivasspor,Galatasaray,Samsunspor;2015-2026;72;k
Rhaldney;Brezilya;DM/CM;Nautico,Göztepe;2020-2026;73;d
Cheikh Niasse;Senegal;DM/CM;Lille,Young Boys,Verona,Gençlerbirliği;2019-2026;72;d
Juninho Bacuna;Curaçao;CM/AM;Rangers,Birmingham,Gaziantep FK;2014-2026;72;b
Deian Sorescu;Romanya;RM/RB;Dinamo Bükreş,Gaziantep FK;2016-2026;72;k
Arda Okan Kurtulan|A. Okan;Türkiye;RM/RB;Fenerbahçe,Göztepe;2020-2026;73;k
Berat Özdemir|Berat;Türkiye;DM/CM;Trabzonspor,Başakşehir,Çorum FK;2018-2026;71;d
Habib Keïta;Mali;CM;Lyon,Clermont,Kocaelispor;2020-2026;72;b
Show;Angola;DM;Boavista,Maccabi Haifa,Kocaelispor;2018-2026;70;d
Tanguy Coulibaly;Fransa;RM/RW;Stuttgart,Montpellier,Samsunspor;2019-2026;72;k
Gökdeniz Bayrakdar|G. Bayrakdar;Türkiye;RM/ST;Bodrum FK,Göztepe;2020-2026;71;k
Sontje Hansen;Hollanda;LM/ST;Ajax,NEC,Middlesbrough,Gaziantep FK;2020-2026;72;k
Yalçın Kayan|Y. Kayan;Türkiye;CM/AM;Göztepe,Eyüpspor;2018-2026;71;p
Antoine Sekongo;Fransa;CM;Dunkerque,Samsunspor;2023-2026;71;b
Melih Kabasakal|M. Kabasakal;Türkiye;DM/CM;Gaziantep FK,Trabzonspor;2019-2026;70;d
Moussa Diakité|Mo. Diakité;Mali;DM;Cadiz,Rizespor;2022-2026;71;d
Maestro;Angola;DM/CM;Benfica,Alanyaspor;2022-2026;71;d
Can Bozdoğan|C. Bozdoğan;Türkiye;CM;Schalke,Beşiktaş,Utrecht,Rizespor;2020-2026;72;p
Ermal Krasniqi;Kosova;LM/RM;CFR Cluj,Sparta Prag,Amedspor;2017-2026;71;k
Metehan Mimaroğlu|M. Mimaroğlu;Türkiye;LM/RM;Gençlerbirliği,Trabzonspor;2016-2026;70;k
Ermin Mahmić;Bosna-Hersek;AM/CM;Slovan Liberec,Çorum FK;2023-2026;73;y
Tobias Gulliksen;Norveç;AM/LM;Djurgarden,Rapid Wien,Kocaelispor;2022-2026;73;y`,
F:`Bertuğ Yıldırım|Bertuğ;Türkiye;ST;Hatayspor,Rennes,Getafe,Başakşehir;2021-2026;74;p
Mame Thiam;Senegal;ST;Kasımpaşa,Fenerbahçe,Kayserispor,Eyüpspor;2011-2026;72;p
André Henrique|A. Henrique;Brezilya;ST;Gremio,Göztepe;2022-2026;72;g
Trivante Stewart;Jamaika;ST;Radnicki,Maccabi Haifa,Gaziantep FK;2020-2026;72;h
Mustafa Hekimoğlu|M. Hekimoğlu;Türkiye;ST;Beşiktaş;2023-2026;71;p
Serdar Dursun|S. Dursun;Türkiye;ST;Darmstadt,Fenerbahçe,Kocaelispor,Gaziantep FK;2010-2026;69;p
Güven Yalçın|G. Yalçın;Türkiye;ST;Beşiktaş,Genoa,Alanyaspor,Kasımpaşa;2018-2026;71;g
Janderson;Brezilya;ST;Göztepe;2020-2026;72;h
Fatih Kaya|F. Kaya;Türkiye;ST;Ingolstadt,Wehen Wiesbaden,Samsunspor;2018-2026;71;g
Ahmed Abdullahi;Nijerya;ST;Gent,Sunderland,Eyüpspor;2022-2026;71;h
Gennaro Borrelli;İtalya;ST;Brescia,Cagliari,Rizespor;2019-2026;73;p
Konrad Michalak;Polonya;RW/LW;Legia Varşova,Konyaspor,Panetolikos,Eyüpspor;2016-2026;70;k
Nariman Akhundzade;Azerbaycan;RW/ST;Karabağ,Columbus Crew,Erzurumspor;2022-2026;71;h
Victor Orakpo;Nijerya;LW/RW;Nice,Gençlerbirliği;2023-2026;70;k
Samuel Ballet;İsviçre;LW;Winterthur,Antalyaspor,Amedspor;2020-2026;71;k
Ebrima Colley;Gambiya;LW/RW;Atalanta,Young Boys,Konyaspor;2019-2026;72;k
Ibrahim Diabate|I. Diabate;Fildişi Sahili;ST;GAIS,Erzurumspor;2019-2026;71;h
Yusuf Barası|Y. Barası;Türkiye;ST;AZ Alkmaar,Kasımpaşa,Eyüpspor;2021-2026;69;g
Metehan Altunbaş|M. Altunbaş;Türkiye;LW/ST;Eyüpspor,Kocaelispor;2021-2026;71;h
Makana Baku;Almanya;RW;Göztepe,Atromitos,Kocaelispor;2017-2026;70;k
Florian Ayé;Fransa;ST;Brescia,Servette,Kocaelispor;2015-2026;71;g
Oskar Øhlenschlæger;Danimarka;LW;Fredrikstad,Samsunspor;2021-2026;71;k
Thiemoko Diarra;Mali;LW/RW;Reims,Kasımpaşa;2022-2026;71;k
Paolo Fernandes|P. Fernandes;İspanya;RW/LW;Volos,AEK,Alanyaspor;2018-2026;71;k
Jesurun Rak-Sakyi;İngiltere;RW;Crystal Palace,Kasımpaşa;2021-2026;71;k`};
// Premier Lig tarihi için ekler
const YPL={K:`David Seaman;İngiltere;GK;QPR,Arsenal,Man City;1982-2004;90;c
David James|D. James;İngiltere;GK;Liverpool,Aston Villa,West Ham,Man City,Portsmouth;1988-2014;85;c
Shay Given;İrlanda;GK;Blackburn,Newcastle,Man City,Aston Villa;1994-2017;87;c
Brad Friedel;ABD;GK;Galatasaray,Liverpool,Blackburn,Aston Villa,Tottenham;1994-2015;87;c
Mark Schwarzer;Avustralya;GK;Middlesbrough,Fulham,Chelsea,Leicester;1990-2016;86;c
Joe Hart;İngiltere;GK;Man City,Torino,West Ham,Burnley,Tottenham,Celtic;2003-2024;87;c
David de Gea|De Gea;İspanya;GK;Atletico Madrid,Man United,Fiorentina;2009-2026;90;c
Hugo Lloris;Fransa;GK;Nice,Lyon,Tottenham;2005-2026;88;c
Pepe Reina;İspanya;GK;Barcelona,Villarreal,Liverpool,Napoli;2000-2025;88;a
Neville Southall;Galler;GK;Everton;1980-2002;89;c
Tim Flowers;İngiltere;GK;Southampton,Blackburn,Leicester;1984-2003;85;c
Nigel Martyn;İngiltere;GK;Crystal Palace,Leeds,Everton;1987-2006;86;c
Jussi Jääskeläinen;Finlandiya;GK;Bolton,West Ham;1992-2018;85;c
Ederson;Brezilya;GK;Benfica,Man City,Fenerbahçe;2011-2026;90;a
Tim Howard;ABD;GK;Man United,Everton;1998-2020;86;c
Asmir Begović;Bosna-Hersek;GK;Portsmouth,Stoke,Chelsea,Bournemouth;2005-2026;84;c
Łukasz Fabiański|Fabiański;Polonya;GK;Arsenal,Swansea,West Ham;2005-2026;84;c
Bernd Leno|Leno;Almanya;GK;Leverkusen,Arsenal,Fulham;2009-2026;84;c
Mark Bosnich;Avustralya;GK;Man United,Aston Villa,Chelsea;1989-2009;85;c
Thomas Sørensen;Danimarka;GK;Sunderland,Aston Villa,Stoke;1998-2017;84;c
Jerzy Dudek;Polonya;GK;Feyenoord,Liverpool,Real Madrid;1995-2011;85;c`,
D:`Rio Ferdinand;İngiltere;CB;West Ham,Leeds,Man United,QPR;1995-2015;91;p
Gary Pallister;İngiltere;CB;Middlesbrough,Man United;1984-2001;87;s
Steve Bruce;İngiltere;CB;Norwich,Man United;1979-1999;87;s
Martin Keown;İngiltere;CB;Arsenal,Aston Villa,Everton;1984-2005;86;s
Jamie Carragher;İngiltere;CB/RB;Liverpool;1996-2013;88;d
Sami Hyypiä;Finlandiya;CB;Liverpool,Leverkusen;1992-2011;88;s
Daniel Agger;Danimarka;CB;Bröndby,Liverpool;2004-2016;85;p
Martin Škrtel;Slovakya;CB;Zenit,Liverpool,Fenerbahçe;2001-2022;85;s
William Gallas;Fransa;CB/RB;Marsilya,Chelsea,Arsenal,Tottenham;1995-2014;88;h
Ledley King;İngiltere;CB;Tottenham;1999-2012;87;h
Jonathan Woodgate;İngiltere;CB;Leeds,Newcastle,Real Madrid,Middlesbrough,Tottenham;1998-2016;84;s
Gareth Southgate;İngiltere;CB;Crystal Palace,Aston Villa,Middlesbrough;1988-2006;85;p
Paul McGrath|P. McGrath;İrlanda;CB;Man United,Aston Villa,Derby;1982-1998;88;s
Joleon Lescott;İngiltere;CB;Everton,Man City,Aston Villa;2000-2017;84;s
Gary Cahill;İngiltere;CB;Aston Villa,Bolton,Chelsea,Crystal Palace;2004-2021;85;s
Branislav Ivanović;Sırbistan;RB/CB;Lokomotiv Moskova,Chelsea,Zenit;2002-2021;88;d
César Azpilicueta|Azpilicueta;İspanya;RB/LB/CB;Marsilya,Chelsea,Atletico Madrid;2007-2026;88;d
Toby Alderweireld;Belçika;CB;Ajax,Atletico Madrid,Southampton,Tottenham;2009-2025;87;p
Jan Vertonghen;Belçika;CB/LB;Ajax,Tottenham,Benfica;2006-2025;87;p
Laurent Koscielny;Fransa;CB;Lorient,Arsenal,Bordeaux;2004-2022;86;h
Per Mertesacker;Almanya;CB;Werder Bremen,Arsenal;2003-2018;85;s
Thomas Vermaelen;Belçika;CB/LB;Ajax,Arsenal,Barcelona;2004-2022;84;p
Kolo Touré|K. Touré;Fildişi Sahili;CB/RB;Arsenal,Man City,Liverpool,Celtic;2002-2017;87;h
Pablo Zabaleta;Arjantin;RB;Espanyol,Man City,West Ham;2002-2020;87;d
Kyle Walker|K. Walker;İngiltere;RB;Tottenham,Man City,Milan,Burnley;2008-2026;88;d
Kieran Trippier;İngiltere;RB;Burnley,Tottenham,Atletico Madrid,Newcastle,Wolves;2009-2026;86;b
Trent Alexander-Arnold|Trent;İngiltere;RB;Liverpool,Real Madrid;2016-2026;89;b
Andrew Robertson|Robertson;İskoçya;LB;Hull,Liverpool,Tottenham;2012-2026;89;b
Gaël Clichy|Clichy;Fransa;LB;Arsenal,Man City,Başakşehir;2003-2022;85;d
Leighton Baines;İngiltere;LB;Wigan,Everton;2002-2020;86;b
Nigel Winterburn;İngiltere;LB;Arsenal,West Ham;1983-2003;85;d
Lee Dixon;İngiltere;RB;Stoke,Arsenal;1982-2002;86;d
Steve Finnan;İrlanda;RB;Fulham,Liverpool;1995-2010;84;d
Glen Johnson|G. Johnson;İngiltere;RB;West Ham,Chelsea,Portsmouth,Liverpool,Stoke;2002-2018;84;b
Lauren;Kamerun;RB;Mallorca,Arsenal,Portsmouth;1995-2010;85;d
Bacary Sagna;Fransa;RB;Auxerre,Arsenal,Man City;2004-2019;86;d
John Arne Riise|J. A. Riise;Norveç;LB/LM;Monaco,Liverpool,Roma,Fulham;1997-2017;85;b
Marcos Alonso|M. Alonso;İspanya;LB/LM;Fiorentina,Chelsea,Barcelona;2009-2026;84;b
Danny Rose;İngiltere;LB;Tottenham;2006-2022;84;b
Luke Shaw;İngiltere;LB;Southampton,Man United;2011-2026;84;b
Sylvain Distin;Fransa;CB;Newcastle,Man City,Portsmouth,Everton;1998-2016;84;h
Phil Jagielka;İngiltere;CB;Sheffield United,Everton;2000-2023;84;s
Christopher Samba|C. Samba;Kongo;CB;Blackburn,QPR;2004-2018;83;s
Brede Hangeland;Norveç;CB;Fulham,Crystal Palace;2001-2016;84;s
Joël Matip|Matip;Kamerun;CB;Schalke,Liverpool;2009-2024;86;p
John Stones;İngiltere;CB/DM;Everton,Man City,Inter;2011-2026;87;p
Aymeric Laporte;İspanya;CB;Athletic Bilbao,Man City,Al-Nassr;2012-2026;87;p
Albert Ferrer;İspanya;RB;Barcelona,Chelsea;1990-2003;85;d
Graeme Le Saux;İngiltere;LB;Chelsea,Blackburn,Southampton;1989-2005;86;b
Gabriel Heinze;Arjantin;LB/CB;PSG,Man United,Real Madrid,Marsilya,Roma;1997-2014;85;d
Mikaël Silvestre;Fransa;LB/CB;Inter,Man United,Arsenal;1995-2014;84;d
Richard Dunne;İrlanda;CB;Everton,Man City,Aston Villa,QPR;1996-2015;83;s`,
O:`Gilberto Silva|G. Silva;Brezilya;DM;Atletico Mineiro,Arsenal,Panathinaikos;1997-2013;88;d
Emmanuel Petit;Fransa;DM/CM/LB;Monaco,Arsenal,Barcelona,Chelsea;1988-2004;88;d
Ray Parlour;İngiltere;CM/RM;Arsenal,Middlesbrough;1992-2007;84;b
Freddie Ljungberg;İsveç;RM/LM;Arsenal,West Ham,Celtic;1994-2014;87;k
Aaron Ramsey|A. Ramsey;Galler;CM/AM;Arsenal,Juventus;2007-2026;85;b
Santi Cazorla;İspanya;AM/CM/LM;Villarreal,Malaga,Arsenal;2003-2026;88;p
Michael Essien;Gana;CM/DM;Lyon,Chelsea,Real Madrid,Milan;2000-2020;88;b
John Obi Mikel|Mikel;Nijerya;DM/CM;Chelsea,Middlesbrough,Trabzonspor,Stoke;2004-2021;84;d
Joe Cole|J. Cole;İngiltere;LM/AM;West Ham,Chelsea,Liverpool;1998-2018;86;y
Nemanja Matić;Sırbistan;DM/CM;Benfica,Chelsea,Man United,Roma,Lyon;2005-2026;87;d
Jorginho;İtalya;DM/CM;Napoli,Chelsea,Arsenal;2010-2026;86;p
Michael Carrick;İngiltere;DM/CM;West Ham,Tottenham,Man United;1999-2018;87;p
Darren Fletcher;İskoçya;CM/DM;Man United,West Brom,Stoke;2002-2019;84;b
Nicky Butt;İngiltere;CM/DM;Man United,Newcastle;1992-2011;84;d
Antonio Valencia|A. Valencia;Ekvador;RM/RB;Wigan,Man United;2003-2021;86;k
Paul Ince;İngiltere;CM/DM;West Ham,Man United,Inter,Liverpool,Middlesbrough,Wolves;1986-2007;87;b
Fernandinho;Brezilya;DM/CB;Şahtar Donetsk,Man City;2002-2024;89;d
İlkay Gündoğan;Almanya;CM/AM;Dortmund,Man City,Barcelona,Galatasaray;2008-2026;88;p
James Milner;İngiltere;CM/RM/LB;Leeds,Newcastle,Aston Villa,Man City,Liverpool,Brighton;2002-2026;85;b
Gareth Barry;İngiltere;DM/CM;Aston Villa,Man City,Everton,West Brom;1998-2020;85;d
Samir Nasri;Fransa;AM/LM;Marsilya,Arsenal,Man City,Antalyaspor;2004-2020;86;y
Jordan Henderson;İngiltere;CM/DM;Sunderland,Liverpool,Ajax,Brentford,Chelsea;2008-2026;86;b
Georginio Wijnaldum;Hollanda;CM;Feyenoord,PSV,Newcastle,Liverpool,PSG,Roma;2007-2026;86;b
Fabinho;Brezilya;DM;Monaco,Liverpool,Trabzonspor;2012-2026;88;d
Javier Mascherano;Arjantin;DM/CB;West Ham,Liverpool,Barcelona;2003-2020;89;d
Dietmar Hamann;Almanya;DM/CM;Bayern Münih,Newcastle,Liverpool,Man City;1993-2011;86;d
Steve McManaman;İngiltere;RM/LM;Liverpool,Real Madrid,Man City;1990-2005;87;k
Christian Eriksen;Danimarka;AM/CM;Ajax,Tottenham,Inter,Brentford,Man United;2009-2026;88;y
Mousa Dembélé|M. Dembélé;Belçika;CM;AZ Alkmaar,Fulham,Tottenham;2003-2022;87;b
Mikel Arteta;İspanya;CM;Rangers,Everton,Arsenal;1999-2016;86;p
Tim Cahill;Avustralya;AM/ST;Everton;1997-2019;85;b
Marouane Fellaini;Belçika;CM/AM;Standard Liege,Everton,Man United;2006-2024;84;b
Gary Speed;Galler;CM/LM;Leeds,Everton,Newcastle,Bolton;1988-2010;86;b
Nolberto Solano;Peru;RM;Boca Juniors,Newcastle,Aston Villa,West Ham;1993-2012;84;k
Matt Le Tissier|Le Tissier;İngiltere;AM/ST;Southampton;1986-2002;89;y
David Ginola;Fransa;LM/LW;PSG,Newcastle,Tottenham,Aston Villa,Everton;1985-2002;88;k
Darren Anderton;İngiltere;RM/CM;Portsmouth,Tottenham;1990-2008;84;k
Gus Poyet;Uruguay;CM/AM;Zaragoza,Chelsea,Tottenham;1988-2004;85;b
Roberto Di Matteo|Di Matteo;İtalya;CM;Lazio,Chelsea;1988-2002;85;b
Jay-Jay Okocha|Okocha;Nijerya;AM/CM;Fenerbahçe,PSG,Bolton,Hull;1992-2008;88;y
Youri Djorkaeff;Fransa;AM/ST;Monaco,PSG,Inter,Bolton;1984-2006;87;y
Ashley Young;İngiltere;LM/LB/RB;Watford,Aston Villa,Man United,Inter,Everton;2003-2026;84;k
Patrik Berger;Çekya;LM/AM;Dortmund,Liverpool,Portsmouth,Aston Villa;1991-2010;84;y
Andrei Kançelskis;Rusya;RM/RW;Man United,Everton,Fiorentina,Rangers;1988-2006;87;k
Aaron Lennon;İngiltere;RM;Leeds,Tottenham,Everton,Burnley;2003-2022;83;k
Paul Merson;İngiltere;AM/ST;Arsenal,Middlesbrough,Aston Villa,Portsmouth;1985-2006;85;y
Damien Duff;İrlanda;LM/RM;Blackburn,Chelsea,Newcastle,Fulham;1996-2015;86;k
Dimitri Payet;Fransa;LM/AM;Lille,Marsilya,West Ham;2005-2025;86;y
Juan Mata|J. Mata;İspanya;AM/RM;Valencia,Chelsea,Man United,Galatasaray;2006-2026;87;y`,
F:`Andy Cole;İngiltere;ST;Newcastle,Man United,Blackburn,Fulham,Man City;1989-2008;89;g
Ian Wright|I. Wright;İngiltere;ST;Crystal Palace,Arsenal,West Ham,Celtic;1985-2000;90;g
Robbie Fowler;İngiltere;ST;Liverpool,Leeds,Man City;1993-2012;89;g
Michael Owen;İngiltere;ST;Liverpool,Real Madrid,Newcastle,Man United;1996-2013;90;h
Les Ferdinand|L. Ferdinand;İngiltere;ST;QPR,Beşiktaş,Newcastle,Tottenham;1987-2006;87;p
Teddy Sheringham;İngiltere;ST/AM;Nottingham Forest,Tottenham,Man United,West Ham;1982-2008;88;t
Dwight Yorke;Trinidad ve Tobago;ST;Aston Villa,Man United,Blackburn;1988-2009;88;g
Ole Gunnar Solskjær|Solskjær;Norveç;ST;Molde,Man United;1994-2007;87;g
Robbie Keane|R. Keane;İrlanda;ST/AM;Leeds,Inter,Tottenham,Liverpool,LA Galaxy;1997-2018;87;t
Dimitar Berbatov;Bulgaristan;ST;Leverkusen,Tottenham,Man United,Fulham,Monaco;1998-2018;88;t
Robin van Persie|Van Persie;Hollanda;ST;Feyenoord,Arsenal,Man United,Fenerbahçe;2001-2019;91;g
Emmanuel Adebayor;Togo;ST;Monaco,Arsenal,Man City,Real Madrid,Tottenham,Başakşehir;2001-2020;86;p
Jermain Defoe;İngiltere;ST;West Ham,Tottenham,Portsmouth,Sunderland;1999-2022;86;g
Nicolas Anelka;Fransa;ST;PSG,Arsenal,Real Madrid,Man City,Fenerbahçe,Bolton,Chelsea;1996-2015;88;h
Jimmy Floyd Hasselbaink|Hasselbaink;Hollanda;ST;Leeds,Atletico Madrid,Chelsea,Middlesbrough;1990-2008;88;g
Gianfranco Zola;İtalya;ST/AM;Napoli,Parma,Chelsea,Cagliari;1984-2005;91;t
Paolo Di Canio|Di Canio;İtalya;ST/AM;Juventus,Napoli,Milan,Celtic,West Ham;1985-2008;87;t
Chris Sutton;İngiltere;ST;Norwich,Blackburn,Chelsea,Celtic;1991-2007;85;p
Mark Viduka;Avustralya;ST;Celtic,Leeds,Middlesbrough,Newcastle;1992-2009;86;p
Harry Kewell;Avustralya;LW/AM;Leeds,Liverpool,Galatasaray;1995-2014;86;k
Emile Heskey;İngiltere;ST;Leicester,Liverpool,Wigan,Aston Villa;1995-2016;83;p
Peter Crouch;İngiltere;ST;Southampton,Liverpool,Portsmouth,Tottenham,Stoke;1998-2019;84;p
Louis Saha;Fransa;ST;Metz,Fulham,Man United,Everton;1997-2013;85;h
Jamie Vardy;İngiltere;ST;Leicester,Cremonese;2007-2026;89;h
Riyad Mahrez;Cezayir;RW;Le Havre,Leicester,Man City;2009-2026;89;k
Raheem Sterling;İngiltere;LW/RW;Liverpool,Man City,Chelsea,Arsenal;2012-2026;88;h
Leroy Sané;Almanya;LW/RW;Schalke,Man City,Bayern Münih,Galatasaray;2014-2026;86;k
Gabriel Jesus|G. Jesus;Brezilya;ST/LW;Palmeiras,Man City,Arsenal,Barcelona;2015-2026;84;t
Roberto Firmino;Brezilya;ST/AM;Hoffenheim,Liverpool;2009-2026;88;t
Diogo Jota|D. Jota;Portekiz;LW/ST;Porto,Wolves,Liverpool;2014-2025;86;h
Daniel Sturridge;İngiltere;ST;Man City,Chelsea,Liverpool,Trabzonspor;2006-2022;85;h
Heung-min Son|Son;G. Kore;LW/ST;Hamburg,Leverkusen,Tottenham;2010-2026;90;h
Romelu Lukaku;Belçika;ST;Chelsea,Everton,Man United,Inter,Roma,Napoli,Fenerbahçe;2009-2026;87;p
Pierre-Emerick Aubameyang|Aubameyang;Gabon;ST/LW;Dortmund,Arsenal,Barcelona,Chelsea,Marsilya;2008-2026;88;h
Alexis Sánchez|A. Sánchez;Şili;LW/ST;Udinese,Barcelona,Arsenal,Man United,Inter;2005-2026;89;k
Olivier Giroud;Fransa;ST;Montpellier,Arsenal,Chelsea,Milan,Lille;2005-2026;86;p
Theo Walcott;İngiltere;RW/ST;Southampton,Arsenal,Everton;2005-2023;84;h
Diego Costa;İspanya;ST;Atletico Madrid,Chelsea,Wolves;2006-2024;88;p
Willian;Brezilya;RW/LW;Şahtar Donetsk,Chelsea,Arsenal,Fulham;2006-2026;86;k
Pedro Rodríguez|Pedro;İspanya;RW/LW;Barcelona,Chelsea,Roma,Lazio;2007-2026;86;k
Christian Benteke;Belçika;ST;Genk,Aston Villa,Liverpool,Crystal Palace;2007-2026;83;p
Faustino Asprilla|Asprilla;Kolombiya;ST/LW;Parma,Newcastle;1988-2004;87;h
Nwankwo Kanu|Kanu;Nijerya;ST/AM;Ajax,Inter,Arsenal,West Brom,Portsmouth;1992-2012;87;t
Yakubu;Nijerya;ST;Maccabi Haifa,Portsmouth,Middlesbrough,Everton,Blackburn;1998-2017;84;g
Marko Arnautović;Avusturya;ST/LW;Werder Bremen,Stoke,West Ham,Bologna,Inter;2006-2026;84;t
Wilfried Zaha;Fildişi Sahili;LW/RW;Crystal Palace,Man United,Galatasaray;2010-2026;86;k
Nani;Portekiz;RW/LW;Sporting,Man United,Fenerbahçe,Valencia;2005-2024;87;k
Dirk Kuyt;Hollanda;RW/ST;Utrecht,Feyenoord,Liverpool,Fenerbahçe;1998-2017;86;t
Park Ji-sung;G. Kore;RW/LW;PSV,Man United,QPR;2000-2014;85;h
Mido;Mısır;ST;Ajax,Marsilya,Roma,Tottenham,Middlesbrough;1999-2013;82;p`};
// Premier Lig, bu sezon
const YPLC={K:`Matz Sels;Belçika;GK;Gent,Strasbourg,Nottingham Forest;2010-2026;82;c
Caoimhín Kelleher;İrlanda;GK;Liverpool,Brentford;2018-2026;81;a
Gerónimo Rulli|Rulli;Arjantin;GK;Real Sociedad,Villarreal,Ajax,Marsilya,Man City;2013-2026;81;c
Đorđe Petrović|Đ. Petrović;Sırbistan;GK;Chelsea,Strasbourg,Bournemouth;2019-2026;80;c
Bernd Leno;Almanya;GK;Leverkusen,Arsenal,Fulham;2009-2026;80;c
Konstantinos Tzolakis;Yunanistan;GK;Olympiakos,Hull;2019-2026;80;c
Mike Penders;Belçika;GK;Genk,Strasbourg,Chelsea;2023-2026;78;c
Lukáš Horníček|Horníček;Çekya;GK;Braga,Newcastle;2021-2026;78;c
Nick Pope;İngiltere;GK;Burnley,Newcastle;2011-2026;79;c
Antonín Kinský;Çekya;GK;Slavia Prag,Tottenham;2021-2026;77;a
Marco Bizot;Hollanda;GK;AZ Alkmaar,Brest,Aston Villa;2010-2026;77;c
Walter Benítez|W. Benítez;Arjantin;GK;Nice,PSV,Crystal Palace;2013-2026;78;c
Martin Dúbravka;Slovakya;GK;Newcastle,Burnley,Tottenham;2008-2026;77;c
Kepa Arrizabalaga|Kepa;İspanya;GK;Athletic Bilbao,Chelsea,Bournemouth,Arsenal;2015-2026;78;a
Michele Di Gregorio|Di Gregorio;İtalya;GK;Monza,Juventus,Bournemouth;2016-2026;81;c
Michael Zetterer;Almanya;GK;Werder Bremen,Frankfurt,Leeds;2014-2026;76;a
Jack Butland;İngiltere;GK;Stoke,Crystal Palace,Rangers,Hull;2011-2026;76;c
Carl Rushworth;İngiltere;GK;Brighton,Swansea,Coventry;2021-2026;76;c
Ewen Jaouen;Fransa;GK;Reims,Newcastle;2023-2026;75;c`,
D:`Matty Cash;Polonya;RB;Nottingham Forest,Aston Villa;2016-2026;82;b
Michael Kayode;İtalya;RB;Fiorentina,Brentford;2023-2026;82;b
Nordi Mukiele;Fransa;RB/CB;RB Leipzig,PSG,Leverkusen,Sunderland;2014-2026;82;d
Fabian Schär;İsviçre;CB;Basel,Hoffenheim,Deportivo,Newcastle;2009-2026;81;p
Benjamin White|B. White;İngiltere;RB/CB;Brighton,Arsenal;2018-2026;82;d
Malick Thiaw;Almanya;CB;Schalke,Milan,Newcastle;2019-2026;82;h
Omar Alderete;Paraguay;CB;Hertha Berlin,Getafe,Sunderland;2016-2026;81;s
Pau Torres|P. Torres;İspanya;CB;Villarreal,Aston Villa;2016-2026;82;p
Ousmane Diomande|O. Diomande;Fildişi Sahili;CB;Midtjylland,Sporting,Nottingham Forest;2020-2026;82;h
Sven Botman;Hollanda;CB;Lille,Newcastle;2019-2026;81;s
Óscar Mingueza|Mingueza;İspanya;RB/LB;Barcelona,Celta Vigo,Crystal Palace;2019-2026;81;p
Antonee Robinson|A. Robinson;ABD;LB;Wigan,Fulham;2017-2026;81;b
Ferdi Kadıoğlu|Ferdi;Türkiye;LB/RB;NEC,Fenerbahçe,Brighton;2016-2026;82;b
Noussair Mazraoui;Fas;RB/LB;Ajax,Bayern Münih,Man United;2016-2026;80;d
Andrew Robertson|Robertson;İskoçya;LB;Hull,Liverpool,Tottenham;2012-2026;80;b
Adrien Truffert;Fransa;LB;Rennes,Bournemouth;2020-2026;81;b
Reinildo Mandava|Reinildo;Mozambik;LB;Lille,Atletico Madrid,Sunderland;2015-2026;80;d
Neco Williams|Ne. Williams;Galler;LB/RB;Liverpool,Nottingham Forest;2019-2026;81;b
Levi Colwill;İngiltere;CB;Brighton,Chelsea;2021-2026;81;p
Chris Richards;ABD;CB;Bayern Münih,Hoffenheim,Crystal Palace;2019-2026;81;s
James Tarkowski;İngiltere;CB;Burnley,Everton;2010-2026;81;s
Pep Chavarría;İspanya;LB;Zaragoza,Rayo Vallecano,Chelsea;2017-2026;79;b
Destiny Udogie;İtalya;LB;Udinese,Tottenham;2020-2026;80;b
Ola Aina;Nijerya;RB/LB;Chelsea,Torino,Nottingham Forest;2016-2026;80;d
Ian Maatsen;Hollanda;LB;Chelsea,Dortmund,Aston Villa;2019-2026;80;b
Mats Wieffer;Hollanda;RB/DM;Feyenoord,Brighton;2018-2026;80;d
Malo Gusto;Fransa;RB;Lyon,Chelsea;2020-2026;80;b
Luke Shaw;İngiltere;LB/CB;Southampton,Man United;2011-2026;80;d
Conor Bradley;K. İrlanda;RB;Liverpool;2021-2026;80;b
Tyrick Mitchell;İngiltere;LB;Crystal Palace;2020-2026;80;d
Wesley Fofana|We. Fofana;Fransa;CB;Saint-Etienne,Leicester,Chelsea;2018-2026;80;h
Joachim Andersen;Danimarka;CB;Sampdoria,Lyon,Crystal Palace,Fulham;2014-2026;80;p
Joe Gomez;İngiltere;CB/RB;Liverpool;2014-2026;79;d
Jarrad Branthwaite;İngiltere;CB;Everton,PSV;2019-2026;81;h
Kevin Danso;Avusturya;CB;Lens,Tottenham,Sunderland;2016-2026;80;s
Dan Burn;İngiltere;CB/LB;Brighton,Newcastle;2010-2026;80;s
Nathan Collins;İrlanda;CB;Burnley,Wolves,Brentford;2018-2026;80;s
Maxim De Cuyper|De Cuyper;Belçika;LB;Club Brugge,Brighton;2020-2026;79;b
Gabriel Gudmundsson;İsveç;LB;Lille,Leeds;2016-2026;79;b
Diogo Dalot;Portekiz;RB/LB;Porto,Milan,Man United;2016-2026;79;b
Myles Lewis-Skelly|Lewis-Skelly;İngiltere;LB/CM;Arsenal;2024-2026;79;p
Matteo Ruggeri;İtalya;LB;Atalanta,Atletico Madrid,Aston Villa;2020-2026;79;b
Jorrel Hato;Hollanda;LB/CB;Ajax,Chelsea;2022-2026;80;p
Calvin Bassey;Nijerya;CB/LB;Rangers,Ajax,Fulham;2019-2026;79;h
Cristhian Mosquera|Mosquera;İspanya;CB/RB;Valencia,Arsenal;2021-2026;80;h
Leny Yoro;Fransa;CB;Lille,Man United;2021-2026;80;h
Nico Elvedi;İsviçre;CB;Mönchengladbach,Leeds;2014-2026;78;s
António Silva|A. Silva;Portekiz;CB;Benfica,Bournemouth;2022-2026;79;p
Marco Palestra;İtalya;RB;Atalanta,Cagliari,Chelsea;2023-2026;80;b`,
O:`James Garner;İngiltere;CM/DM;Man United,Everton;2018-2026;82;b
Alex Scott|A. Scott;İngiltere;CM;Bristol City,Bournemouth;2021-2026;82;b
Kiernan Dewsbury-Hall|Dewsbury-Hall;İngiltere;AM/CM;Leicester,Chelsea,Everton;2019-2026;81;b
Dejan Kulusevski;İsveç;AM/RM;Parma,Juventus,Tottenham;2018-2026;82;k
Nico González|N. González;İspanya;DM/CM;Barcelona,Porto,Man City,Newcastle;2021-2026;81;d
Kaoru Mitoma;Japonya;LM/LW;Brighton;2020-2026;82;k
Mateo Kovačić;Hırvatistan;CM/DM;Inter,Real Madrid,Chelsea,Man City;2010-2026;81;p
Mamadou Sangaré|M. Sangaré;Mali;CM/DM;Rapid Wien,Lens,Brentford;2020-2026;82;b
Amadou Onana|A. Onana;Belçika;DM/CM;Lille,Everton,Aston Villa;2020-2026;82;d
Joelinton;Brezilya;CM/LM;Hoffenheim,Newcastle;2014-2026;81;b
Carlos Baleba;Kamerun;DM/CM;Lille,Brighton,Man United;2022-2026;81;d
Anton Stach;Almanya;CM/DM;Mainz,Hoffenheim,Leeds;2018-2026;81;b
Andrey Santos;Brezilya;CM/DM;Vasco,Strasbourg,Chelsea,Man United;2021-2026;81;b
Noah Sadiki;Kongo DC;DM/CM;Anderlecht,Union SG,Sunderland;2022-2026;81;d
Mateus Fernandes|M. Fernandes;Portekiz;CM;Sporting,Southampton,West Ham,Tottenham;2023-2026;81;b
Johan Manzambi;İsviçre;CM/RM;Freiburg,Aston Villa;2024-2026;81;b
Alex Iwobi;Nijerya;LM/AM;Arsenal,Everton,Fulham;2015-2026;81;k
Mathias Jensen;Danimarka;CM;Celta Vigo,Brentford;2015-2026;80;p
Federico Chiesa;İtalya;RM/LW;Fiorentina,Juventus,Liverpool;2016-2026;80;k
Yankuba Minteh;Gambiya;RM/RW;Feyenoord,Brighton;2022-2026;81;k
Emiliano Buendía|Buendía;Arjantin;LM/AM;Norwich,Aston Villa;2014-2026;80;y
Mikkel Damsgaard;Danimarka;AM/LM;Nordsjaelland,Sampdoria,Brentford;2017-2026;81;y
Enzo Le Fée|Le Fée;Fransa;AM/CM;Lorient,Rennes,Roma,Sunderland;2018-2026;81;p
Ethan Ampadu;Galler;DM/CB;Chelsea,Leeds;2017-2026;80;d
Marcus Tavernier;İngiltere;LM/RM;Middlesbrough,Bournemouth;2017-2026;80;k
Tyler Adams;ABD;DM;RB Leipzig,Leeds,Bournemouth;2016-2026;80;d
Yasin Ayari;İsveç;CM/DM;AIK,Brighton;2020-2026;80;b
Daichi Kamada;Japonya;CM/AM;Frankfurt,Lazio,Crystal Palace;2015-2026;80;p
Víctor Muñoz|V. Muñoz;İspanya;LM/LW;Real Madrid,Osasuna,Liverpool;2024-2026;81;k
Dango Ouattara;Burkina Faso;RM/RW;Lorient,Bournemouth,Brentford;2020-2026;80;k
Rodrigo Bentancur;Uruguay;CM/DM;Boca Juniors,Juventus,Tottenham;2015-2026;80;b
Rayan;Brezilya;RM/ST;Vasco,Bournemouth;2023-2026;81;k
Valentín Barco|V. Barco;Arjantin;CM/LB;Boca Juniors,Brighton,Strasbourg,Chelsea;2021-2026;80;p
Justin Kluivert|J. Kluivert;Hollanda;AM/LM;Ajax,Roma,Bournemouth;2016-2026;80;k
Sander Berge;Norveç;DM/CM;Genk,Burnley,Fulham;2014-2026;80;d
Amad Diallo|Amad;Fildişi Sahili;RM/RW;Atalanta,Sunderland,Man United;2019-2026;81;k
Kevin Schade;Almanya;LM/LW;Freiburg,Brentford;2020-2026;80;k
Pascal Groß;Almanya;CM/DM;Ingolstadt,Brighton,Dortmund;2008-2026;80;p
Christian Nørgaard;Danimarka;DM;Brentford,Arsenal,Everton;2012-2026;79;d
Patrick Dorgu;Danimarka;LM/LB;Lecce,Man United;2023-2026;79;k
Conor Gallagher;İngiltere;CM;Chelsea,Atletico Madrid,Tottenham;2019-2026;79;b
Jacob Ramsey;İngiltere;CM/LM;Aston Villa,Newcastle;2019-2026;79;b
Lucas Bergvall;İsveç;CM;Djurgarden,Tottenham;2022-2026;80;b
Mason Mount;İngiltere;AM/CM;Chelsea,Man United;2017-2026;79;b
Roméo Lavia;Belçika;DM/CM;Southampton,Chelsea;2020-2026;79;d
Wataru Endo;Japonya;DM;Stuttgart,Liverpool;2010-2026;78;d
Habib Diarra|H. Diarra;Senegal;CM;Strasbourg,Sunderland;2021-2026;79;b
Lewis Miley;İngiltere;CM;Newcastle;2023-2026;79;p
Hayden Hackney;İngiltere;CM;Middlesbrough,Everton;2021-2026;78;p`,
F:`Ismaïla Sarr;Senegal;RW/ST;Rennes,Marsilya,Crystal Palace;2016-2026;82;h
Harry Wilson;Galler;RW/AM;Liverpool,Fulham,Leeds;2015-2026;82;t
Chris Wood;Yeni Zelanda;ST;Burnley,Newcastle,Nottingham Forest;2008-2026;80;p
Noni Madueke;İngiltere;RW;PSV,Chelsea,Arsenal;2018-2026;81;k
Eli Junior Kroupi;Fransa;ST/AM;Lorient,Bournemouth;2023-2026;82;t
Harvey Barnes;İngiltere;LW;Leicester,Newcastle;2016-2026;81;h
Yoane Wissa;Kongo DC;ST;Lorient,Brentford,Newcastle;2015-2026;81;h
Danny Welbeck;İngiltere;ST;Man United,Arsenal,Brighton,Chelsea;2008-2026;80;g
Jacob Murphy;İngiltere;RW;Norwich,Newcastle;2013-2026;80;k
Anthony Elanga;İsveç;RW/LW;Man United,Nottingham Forest,Newcastle;2021-2026;80;h
Nicolas Jackson|N. Jackson;Senegal;ST;Villarreal,Chelsea,Bayern Münih,Aston Villa;2021-2026;80;h
Evanilson;Brezilya;ST;Porto,Bournemouth;2018-2026;81;t
Dominic Calvert-Lewin|Calvert-Lewin;İngiltere;ST;Everton,Leeds;2014-2026;80;p
Dominic Solanke;İngiltere;ST;Chelsea,Liverpool,Bournemouth,Tottenham;2014-2026;80;p
Yeremy Pino|Y. Pino;İspanya;LW/RW;Villarreal,Crystal Palace;2020-2026;80;k
Jamie Gittens;İngiltere;LW;Dortmund,Chelsea;2022-2026;79;k
Alejandro Garnacho;Arjantin;LW;Man United,Chelsea,Aston Villa;2021-2026;79;k
Liam Delap;İngiltere;ST;Man City,Ipswich,Chelsea,Nottingham Forest;2020-2026;78;p
Jørgen Strand Larsen;Norveç;ST;Celta Vigo,Wolves,Crystal Palace;2017-2026;79;p
Igor Jesus|I. Jesus;Brezilya;ST;Botafogo,Nottingham Forest;2019-2026;79;p
Tammy Abraham;İngiltere;ST;Chelsea,Roma,Milan,Beşiktaş,Aston Villa;2016-2026;79;p
Evann Guessand;Fildişi Sahili;RW/ST;Nice,Aston Villa,Crystal Palace;2019-2026;78;h
Brennan Johnson;Galler;RW/ST;Nottingham Forest,Tottenham,Crystal Palace,Everton;2019-2026;79;h
Arnaud Kalimuendo;Fransa;ST;Rennes,Nottingham Forest;2020-2026;78;g
Mathys Tel;Fransa;LW/ST;Rennes,Bayern Münih,Tottenham;2021-2026;79;k
Brian Brobbey;Hollanda;ST;Ajax,Sunderland;2020-2026;79;p
Emanuel Emegha;Hollanda;ST;Strasbourg,Chelsea;2020-2026;79;h
Bazoumana Touré;Fildişi Sahili;LW;Hammarby,Hoffenheim,Newcastle;2024-2026;80;k
Wilson Odobert;Fransa;LW;Burnley,Tottenham;2022-2026;78;k
Georginio Rutter;Fransa;ST/AM;Hoffenheim,Leeds,Brighton;2020-2026;79;t
Dan Ndoye;İsviçre;LW/RW;Basel,Bologna,Nottingham Forest;2017-2026;79;k
Callum Hudson-Odoi|Hudson-Odoi;İngiltere;LW;Chelsea,Nottingham Forest;2017-2026;79;k
Joshua Zirkzee;Hollanda;ST/AM;Bologna,Man United;2019-2026;78;t
Noah Okafor;İsviçre;LW/ST;Salzburg,Milan,Leeds;2018-2026;79;h
Amine Adli;Fas;LW/RW;Toulouse,Leverkusen,Bournemouth;2018-2026;78;k
Chemsdine Talbi;Fas;RW/LW;Club Brugge,Sunderland;2023-2026;79;k
Leon Bailey;Jamaika;RW;Genk,Leverkusen,Roma,Aston Villa;2015-2026;78;k
Daizen Maeda;Japonya;LW/ST;Yokohama,Celtic,Ipswich;2016-2026;79;h
Richarlison;Brezilya;ST/LW;Watford,Everton,Tottenham;2015-2026;79;g
Anan Khalaili;İsrail;RW/RM;Maccabi Haifa,Union SG,Crystal Palace;2023-2026;79;k
Julio Enciso|J. Enciso;Paraguay;ST/AM;Brighton,Strasbourg,Ipswich;2019-2026;79;t
Gonzalo García|Gonzalo;İspanya;ST;Real Madrid,Fulham;2023-2026;79;g
Matías Fernández-Pardo|Fernández-Pardo;Belçika;LW/ST;Gent,Lille,Newcastle;2023-2026;80;h
Malick Fofana;Belçika;LW;Gent,Lyon,Sunderland;2022-2026;80;k
Mykhailo Mudrık|Mudrık;Ukrayna;LW;Şahtar Donetsk,Chelsea,Tottenham;2018-2026;76;h
Geovany Quenda;Portekiz;RW;Sporting,Chelsea;2024-2026;80;k
Ibrahim Mbaye;Senegal;RW/LW;PSG,Aston Villa;2024-2026;77;k
Eddie Nketiah;İngiltere;ST;Arsenal,Crystal Palace;2017-2026;77;g
Jean-Mattéo Bahoya|Bahoya;Fransa;LW;Angers,Frankfurt,Leeds;2022-2026;78;k
Taiwo Awoniyi;Nijerya;ST;Union Berlin,Nottingham Forest,Coventry;2015-2026;76;p
Haji Wright;ABD;ST/LW;Antalyaspor,Coventry;2015-2026;76;h
Mohamed-Ali Cho|M. Cho;Fransa;RW/ST;Real Sociedad,Nice,Hull;2020-2026;76;h
Dwight McNeil;İngiltere;LW;Burnley,Everton,Crystal Palace;2018-2026;77;k
Thierno Barry|Th. Barry;Fransa;ST;Basel,Villarreal,Everton;2022-2026;78;p
Abdul Fatawu|Fatawu;Gana;RW;Sporting,Leicester,Ipswich;2022-2026;77;k
Zian Flemming;Hollanda;ST/AM;Millwall,Burnley,Ipswich;2019-2026;76;g`};
// Şampiyonlar Ligi, bu sezon (yalnızca başka havuzlarda olmayanlar)
const YCLC={K:`Andriy Lunin;Ukrayna;GK;Zorya,Real Madrid;2016-2026;82;c
Péter Gulácsi|Gulácsi;Macaristan;GK;Salzburg,RB Leipzig,Villarreal;2007-2026;82;c
Vanja Milinković-Savić|V. Milinković;Sırbistan;GK;Torino,Napoli;2015-2026;82;c
Alex Meret;İtalya;GK;Udinese,Napoli;2015-2026;81;c
Maarten Vandevoordt;Belçika;GK;Genk,RB Leipzig;2019-2026;80;a
Rui Silva;Portekiz;GK;Granada,Betis,Sporting;2012-2026;82;c
Jean Butez;Fransa;GK;Antwerp,Como;2014-2026;80;a
Matěj Kovář|M. Kovář;Çekya;GK;Leverkusen,PSV;2020-2026;78;c
Nikita Haikin;Rusya;GK;Bodö/Glimt;2017-2026;78;a
Diego Conde;İspanya;GK;Leganes,Villarreal,Betis;2018-2026;79;c`,D:`Djed Spence;İngiltere;LB/RB;Tottenham,Inter;2018-2026;80;b
Nahuel Molina;Arjantin;RB;Udinese,Atletico Madrid,Roma;2016-2026;80;b
Lucas Digne;Fransa;LB;Lille,Barcelona,Everton,Aston Villa,PSG;2011-2026;80;b
Trevoh Chalobah;İngiltere;CB;Chelsea,Como;2018-2026;82;d
Jakub Kiwior;Polonya;CB/LB;Spezia,Arsenal,Porto;2019-2026;81;p`,O:`Curtis Jones;İngiltere;CM;Liverpool,Inter;2018-2026;82;b
Dani Ceballos;İspanya;CM;Betis,Real Madrid;2014-2026;81;p
Giovani Lo Celso|Lo Celso;Arjantin;CM/AM;PSG,Tottenham,Villarreal,Betis;2015-2026;81;p
Pape Gueye;Senegal;CM/DM;Marsilya,Sevilla,Villarreal;2017-2026;83;b
Joey Veerman;Hollanda;CM;Heerenveen,PSV;2016-2026;82;p`,
F:`Endrick;Brezilya;ST;Palmeiras,Lyon,Real Madrid;2022-2026;81;h
Gabriel Jesus|G. Jesus;Brezilya;ST;Man City,Arsenal,Barcelona;2015-2026;79;t
Nicolas Pépé|Pépé;Fildişi Sahili;RW;Lille,Arsenal,Trabzonspor,Villarreal;2013-2026;82;k
Georges Mikautadze;Gürcistan;ST;Metz,Lyon,Villarreal;2019-2026;82;t
Gerard Moreno|G. Moreno;İspanya;ST;Espanyol,Villarreal;2012-2026;81;t
Antonio Nusa;Norveç;LW;Club Brugge,RB Leipzig;2021-2026;81;k
Rômulo Cardoso|Rômulo;Brezilya;ST;Göztepe,RB Leipzig;2020-2026;80;p
Chris Führich;Almanya;LW;Paderborn,Stuttgart;2018-2026;80;k
Ermedin Demirović;Bosna-Hersek;ST;Freiburg,Augsburg,Stuttgart;2017-2026;80;g
David Neres;Brezilya;RW/LW;Ajax,Benfica,Napoli;2017-2026;82;k
Matteo Politano;İtalya;RW/RM;Inter,Napoli;2012-2026;82;k
Francesco Pio Esposito|Pio Esposito;İtalya;ST;Spezia,Inter;2023-2026;81;p
Ange-Yoan Bonny|Bonny;Fransa;ST;Parma,Inter;2021-2026;79;t
Artem Dovbyk;Ukrayna;ST;Dnipro,Girona,Roma;2014-2026;80;p
Francisco Trincão|Trincão;Portekiz;RW/AM;Braga,Barcelona,Sporting;2018-2026;84;t
Pepê;Brezilya;RW/LW;Gremio,Porto;2017-2026;80;k
William Gomes|W. Gomes;Brezilya;RW/LW;Sao Paulo,Porto;2023-2026;79;k
Ivan Perišić;Hırvatistan;LW/LM;Wolfsburg,Inter,Bayern Münih,Tottenham,PSV;2006-2026;81;k
Ayase Ueda|A. Ueda;Japonya;ST;Cercle Brugge,Feyenoord;2019-2026;80;g
Jens Petter Hauge|J. P. Hauge;Norveç;LW;Milan,Frankfurt,Bodö/Glimt;2016-2026;80;k
Kasper Høgh|K. Høgh;Danimarka;ST;Stabaek,Bodö/Glimt;2020-2026;79;g
Maximilian Beier;Almanya;ST;Hoffenheim,Dortmund;2020-2026;81;h
Wesley Saïd;Madagaskar;RW/ST;Rennes,Lens;2014-2026;78;k`};
Object.assign(FLAG,{'Kosta Rika':'H#002b7f,#fff,#ce1126,#fff,#002b7f','Finlandiya':'V#fff,#003580,#fff','Cezayir':'V#063,#fff','Burkina Faso':'H#ef2b2d,#009e49','Surinam':'H#377e3f,#fff,#b40a2d,#fff,#377e3f','Angola':'H#ce1126,#111','Curaçao':'H#002b7f,#002b7f,#f9e814,#002b7f','Azerbaycan':'H#0092bc,#e4002b,#00af66','Peru':'V#d91023,#fff,#d91023','Trinidad ve Tobago':'V#ce1126,#111,#ce1126','Togo':'H#006a4e,#ffce00,#006a4e','Paraguay':'H#d52b1e,#fff,#0038a8','Mozambik':'H#009639,#111,#ffd100','Yeni Zelanda':'V#00247d,#00247d,#cc142b','İsrail':'H#fff,#0038b8,#fff,#0038b8,#fff'});
{ // Kategorileri birleştir
const add=(c,X)=>{const a=CATS[c].P;a.push(...mk(X,a.length))};
add('w',YW);add('wc',YWC);add('t',YT);add('tc',YTC);
const PLX=new Set(['Arsenal','Aston Villa','Bournemouth','Brentford','Brighton','Chelsea','Coventry','Crystal Palace','Everton','Fulham','Hull','Ipswich','Leeds','Liverpool','Man City','Man United','Newcastle','Nottingham Forest','Sunderland','Tottenham']);
const ENG=new Set([...PLX,'West Ham','Blackburn','Bolton','Leicester','Middlesbrough','Southampton','Portsmouth','Derby','QPR','Wigan','Wolves','Stoke','Sheffield United','Swansea','Norwich','Burnley','West Brom','Watford']);
const UCL=new Set(['Arsenal','Man City','Man United','Aston Villa','Liverpool','Barcelona','Real Madrid','Atletico Madrid','Villarreal','Betis','Inter','Napoli','Roma','Como','Bayern Münih','Dortmund','RB Leipzig','Stuttgart','PSG','Lens','Lille','Porto','Sporting','PSV','Feyenoord','Club Brugge','Fenerbahçe','Galatasaray','Slavia Prag','Şahtar Donetsk','Bodö/Glimt']);
const last=p=>p.cl[p.cl.length-1],NEED={K:30,D:75,O:75,F:75};
// Listeleri sırayla birleştirir, aynı adı bir kez alır, her hatta en yüksek puanlıları bırakır
const mix=(...ls)=>{const seen=new Set(),o=[];for(const l of ls)for(const p of l){if(seen.has(p.n))continue;seen.add(p.n);o.push(p)}
  const r=[];for(const g of 'KDOF'){const a=o.filter(p=>p.g===g).sort((x,y)=>y.o-x.o);r.push(...a.slice(0,NEED[g]))}return r.map((p,id)=>({...p,id}))};
const nx=(X)=>mk(X,0),w=CATS.w.P,wc=CATS.wc.P,tc=CATS.tc.P,plx=nx(YPLC),plh=nx(YPL);
const notPL=new Set(['Peter Shilton','Graeme Souness','Kenny Dalglish','Pat Jennings','Deco Souza']);
const noCL=new Set(['Lev Yaşin','Ricardo Zamora','Gilmar','Nilton Santos','Djalma Santos','Carlos Alberto','Elías Figueroa','Leandro','Garrincha','Jairzinho','Pelé','Giuseppe Meazza','Rivelino','Gérson','Sócrates','Zico','Paulo Roberto Falcão','Stanley Matthews','Gordon Banks','Bobby Moore','Luigi Riva','Matt Le Tissier','Carlos Valderrama']);
const plNow=[...wc.filter(p=>PLX.has(last(p))),...plx];
const pl=mix(w.filter(p=>p.yr[1]>=1993&&p.cl.some(c=>ENG.has(c))&&!notPL.has(p.n)),plh,plNow.filter(p=>p.o>=85));
CATS.pl={n:'Premier Lig, tüm zamanlar',d:"1992'den bugüne en iyiler, 40 hoca",P:pl,C:CATS.w.C};
CATS.plc={n:'Premier Lig, güncel',d:'2026-27 kadroları, 40 hoca',P:mix(plNow),C:CATS.w.C};
CATS.cl={n:'Şampiyonlar Ligi, tüm zamanlar',d:'Kupa 1 tarihinin en iyileri, 40 hoca',P:mix(w.filter(p=>p.yr[1]>=1957&&!noCL.has(p.n)),plh.filter(p=>p.cl.some(c=>UCL.has(c)||c==='Chelsea')&&!noCL.has(p.n))),C:CATS.w.C};
const tr=tc.filter(p=>['Galatasaray','Fenerbahçe'].includes(last(p))).map(p=>({...p,o:p.o-2,at:p.at.map(x=>x-2)}));
CATS.clc={n:'Şampiyonlar Ligi, güncel',d:'2026-27 lig aşamasındaki takımlar, 40 hoca',P:mix(wc.filter(p=>UCL.has(last(p))),plx.filter(p=>UCL.has(last(p))),nx(YCLC),tr),C:CATS.w.C};
const D={w:'Gelmiş geçmiş en iyiler, 40 hoca'};for(const k in D)CATS[k].d=D[k];
}
