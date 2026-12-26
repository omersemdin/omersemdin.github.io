// Ek oyuncu havuzları. Satır: Ad|Kısa ad;Ülke;Mevkiler;Kulüpler;Kariyer;Genel;Tip
// Tip, 6 özelliğin genelden farkını belirler (bkz. TYPE)
const TYPE={
K:{c:[2,0,-3,-12,0,0],a:[1,-1,0,2,0,-1]},
D:{s:[-14,-35,-16,-20,2,2],h:[-3,-38,-16,-15,1,-1],p:[-14,-28,-3,-10,1,-4],b:[3,-18,-3,-1,-9,-9],d:[-3,-30,-9,-9,1,-4]},
O:{d:[-10,-20,-7,-9,0,1],b:[-4,-8,-4,-5,-7,0],p:[-14,-9,3,-2,-16,-14],y:[-8,-4,2,2,-38,-18],k:[2,-6,-2,1,-32,-14]},
F:{h:[3,0,-14,-2,-48,-10],g:[-8,3,-16,-7,-46,-5],p:[-14,1,-17,-12,-42,4],t:[-6,0,-2,2,-45,-16],k:[4,-4,-6,2,-44,-18]}};
const XW={K:`Sepp Maier;Almanya;GK;Bayern Münih;1965-1979;91;c
Ricardo Zamora;İspanya;GK;Espanyol,Barcelona,Real Madrid;1916-1938;90;c
Claudio Taffarel;Brezilya;GK;Internacional,Parma,Atletico Mineiro,Galatasaray;1985-2003;89;c
Peter Shilton;İngiltere;GK;Leicester,Stoke,Nottingham Forest,Southampton,Derby;1966-1997;90;c
Pat Jennings;K. İrlanda;GK;Tottenham,Arsenal;1963-1986;89;c
Rinat Dasayev;SSCB;GK;Spartak Moskova,Sevilla;1976-1991;89;c
Jean-Marie Pfaff;Belçika;GK;Beveren,Bayern Münih,Trabzonspor;1972-1990;88;c
Walter Zenga;İtalya;GK;Inter,Sampdoria;1978-1999;88;c
Thibaut Courtois;Belçika;GK;Genk,Chelsea,Atletico Madrid,Real Madrid;2009-2026;91;a
Alisson Becker|Alisson;Brezilya;GK;Internacional,Roma,Liverpool;2013-2026;90;a`,
D:`John Terry;İngiltere;CB;Chelsea,Aston Villa;1998-2018;90;s
Ashley Cole|A. Cole;İngiltere;LB;Arsenal,Chelsea,Roma,LA Galaxy;1999-2019;90;d
Gerard Piqué;İspanya;CB;Man United,Barcelona;2004-2022;89;p
Nemanja Vidić;Sırbistan;CB;Kızılyıldız,Man United,Inter;2000-2016;90;s
Lúcio;Brezilya;CB;Internacional,Leverkusen,Bayern Münih,Inter,Juventus;1997-2020;89;h
Jaap Stam;Hollanda;CB;PSV,Man United,Lazio,Milan,Ajax;1992-2007;90;s
Laurent Blanc;Fransa;CB;Montpellier,Napoli,Barcelona,Marsilya,Inter,Man United;1983-2003;90;p
Giuseppe Bergomi;İtalya;RB/CB;Inter;1979-1999;90;d
Claudio Gentile;İtalya;RB/CB;Juventus,Fiorentina;1971-1988;90;d
Alessandro Costacurta;İtalya;CB;Milan;1986-2007;88;p
Jürgen Kohler;Almanya;CB;Köln,Bayern Münih,Juventus,Dortmund;1983-2002;89;s
Andreas Brehme;Almanya;LB/RB;Kaiserslautern,Bayern Münih,Inter,Zaragoza;1978-1998;90;b
Giorgio Chiellini;İtalya;CB/LB;Fiorentina,Juventus;2000-2023;90;s
Gianluca Zambrotta;İtalya;RB/LB;Bari,Juventus,Barcelona,Milan;1994-2014;89;b
José Santamaría;Uruguay;CB;Nacional,Real Madrid;1948-1966;89;s
Berti Vogts;Almanya;RB;Mönchengladbach;1965-1979;89;d
Sol Campbell;İngiltere;CB;Tottenham,Arsenal,Portsmouth;1992-2011;88;s
Bixente Lizarazu;Fransa;LB;Bordeaux,Athletic Bilbao,Bayern Münih,Marsilya;1988-2006;88;b
Júnior;Brezilya;LB/CM;Flamengo,Torino,Pescara;1974-1993;89;b
Maicon;Brezilya;RB;Cruzeiro,Monaco,Inter,Man City,Roma;2001-2021;88;b`,
O:`Roy Keane;İrlanda;CM/DM;Nottingham Forest,Man United,Celtic;1989-2006;91;b
Paul Scholes;İngiltere;CM/AM;Man United;1993-2013;91;p
Clarence Seedorf;Hollanda;CM/AM;Ajax,Sampdoria,Real Madrid,Inter,Milan;1992-2014;90;b
Edgar Davids;Hollanda;CM/DM/LM;Ajax,Milan,Juventus,Barcelona,Inter,Tottenham;1991-2013;89;b
Bastian Schweinsteiger;Almanya;CM/DM/LM;Bayern Münih,Man United;2002-2019;90;b
Michael Ballack;Almanya;CM/AM;Kaiserslautern,Leverkusen,Bayern Münih,Chelsea;1995-2012;90;b
Fernando Redondo;Arjantin;DM;Tenerife,Real Madrid,Milan;1985-2004;90;d
Juan Román Riquelme|Riquelme;Arjantin;AM;Boca Juniors,Barcelona,Villarreal;1996-2015;90;y
Rui Costa|Rui Costa;Portekiz;AM/CM;Benfica,Fiorentina,Milan;1990-2008;90;y
Xabi Alonso|X. Alonso;İspanya;DM/CM;Real Sociedad,Liverpool,Real Madrid,Bayern Münih;1999-2017;90;p
N'Golo Kanté|Kanté;Fransa;DM/CM;Caen,Leicester,Chelsea,Fenerbahçe;2011-2026;90;d
Rodri;İspanya;DM/CM;Villarreal,Atletico Madrid,Man City,Barcelona;2015-2026;92;d
Rivelino;Brezilya;LM/AM;Corinthians,Fluminense;1965-1981;92;y
Graeme Souness;İskoçya;CM/DM;Middlesbrough,Liverpool,Sampdoria,Rangers;1970-1991;90;b
Bryan Robson|B. Robson;İngiltere;CM/DM;West Brom,Man United,Middlesbrough;1974-1997;90;b
Josef Masopust;Çekya;CM/LM;Dukla Prag;1950-1970;90;p
Robert Pirès|Pirès;Fransa;LM/AM;Metz,Marsilya,Arsenal,Villarreal;1992-2015;89;k
Bruno Conti|B. Conti;İtalya;RM/RW;Roma,Genoa;1973-1991;89;k
József Bozsik|Bozsik;Macaristan;CM/DM;Honved;1943-1962;91;p
Wolfgang Overath;Almanya;CM/AM/LM;Köln;1963-1977;91;p`,
F:`Raúl González|Raúl;İspanya;ST/AM;Real Madrid,Schalke;1994-2015;92;t
Didier Drogba;Fildişi Sahili;ST;Marsilya,Chelsea,Galatasaray;1998-2018;91;p
Karim Benzema;Fransa;ST;Lyon,Real Madrid;2004-2026;93;t
Mohamed Salah;Mısır;RW;Basel,Chelsea,Fiorentina,Roma,Liverpool,Trabzonspor;2010-2026;92;h
Mario Kempes;Arjantin;ST/LW;Rosario Central,Valencia,River Plate;1970-1996;91;g
Kenny Dalglish;İskoçya;ST/AM;Celtic,Liverpool;1969-1990;92;t
Alan Shearer;İngiltere;ST;Southampton,Blackburn,Newcastle;1988-2006;91;g
Éric Cantona|Cantona;Fransa;ST/AM;Marsilya,Montpellier,Leeds,Man United;1983-1997;91;t
Karl-Heinz Rummenigge;Almanya;ST/RW;Bayern Münih,Inter;1974-1989;93;h
Ruud van Nistelrooy|Van Nistelrooy;Hollanda;ST;PSV,Man United,Real Madrid,Hamburg;1993-2012;91;g
Alessandro Del Piero|Del Piero;İtalya;ST/LW/AM;Juventus;1991-2014;92;t
Francesco Totti;İtalya;ST/AM;Roma;1993-2017;92;t
Hugo Sánchez|H. Sánchez;Meksika;ST;Atletico Madrid,Real Madrid;1976-1997;91;g
Just Fontaine;Fransa;ST;Nice,Reims;1950-1962;90;g
Paco Gento|Gento;İspanya;LW;Real Madrid;1952-1971;92;k
Oleh Blohin;SSCB;LW/ST;Dinamo Kiev;1969-1990;91;h
Franck Ribéry;Fransa;LW/LM;Galatasaray,Marsilya,Bayern Münih,Fiorentina;2001-2022;91;k
Gareth Bale;Galler;RW/LW;Southampton,Tottenham,Real Madrid;2006-2023;90;h
Sergio Agüero;Arjantin;ST;Atletico Madrid,Man City,Barcelona;2003-2021;91;h
Harry Kane;İngiltere;ST;Tottenham,Bayern Münih;2011-2026;92;g`};
const XWC={K:`Thibaut Courtois;Belçika;GK;Genk,Chelsea,Atletico Madrid,Real Madrid;2009-2026;91;a
Gianluigi Donnarumma;İtalya;GK;Milan,PSG,Man City;2015-2026;90;c
David Raya;İspanya;GK;Brentford,Arsenal;2013-2026;89;a
Jan Oblak;Slovenya;GK;Benfica,Atletico Madrid;2010-2026;89;c
Mike Maignan;Fransa;GK;PSG,Lille,Milan;2013-2026;88;a
Alisson Becker|Alisson;Brezilya;GK;Internacional,Roma,Liverpool;2013-2026;88;a
Gregor Kobel;İsviçre;GK;Stuttgart,Dortmund;2016-2026;88;c
Joan García|J. García;İspanya;GK;Espanyol,Barcelona;2021-2026;88;a
Diogo Costa|D. Costa;Portekiz;GK;Porto;2017-2026;87;a
Marco Carnesecchi;İtalya;GK;Atalanta,Cremonese;2019-2026;87;c
Emiliano Martínez|E. Martínez;Arjantin;GK;Arsenal,Aston Villa,Chelsea;2011-2026;86;c
Jordan Pickford;İngiltere;GK;Sunderland,Everton;2011-2026;86;a
Mile Svilar;Belçika;GK;Benfica,Roma;2017-2026;87;c
Unai Simón|U. Simón;İspanya;GK;Athletic Bilbao;2016-2026;86;a
Guglielmo Vicario;İtalya;GK;Empoli,Tottenham,Juventus;2014-2026;84;c
Zion Suzuki;Japonya;GK;Parma,Aston Villa;2021-2026;84;a
Giorgi Mamardaşvili;Gürcistan;GK;Valencia,Liverpool;2018-2026;85;c
Dean Henderson;İngiltere;GK;Man United,Crystal Palace;2016-2026;84;c
Ederson;Brezilya;GK;Benfica,Man City,Fenerbahçe;2011-2026;85;a
Matvey Safonov;Rusya;GK;Krasnodar,PSG;2017-2026;84;a`,
D:`Gabriel Magalhães|Gabriel;Brezilya;CB;Lille,Arsenal;2016-2026;90;s
Willian Pacho;Ekvador;CB;Frankfurt,PSG;2019-2026;89;h
William Saliba;Fransa;CB;Marsilya,Arsenal;2018-2026;89;h
Virgil van Dijk|Van Dijk;Hollanda;CB;Celtic,Southampton,Liverpool;2011-2026;88;p
Dayot Upamecano;Fransa;CB;RB Leipzig,Bayern Münih;2015-2026;88;h
Marquinhos;Brezilya;CB;Roma,PSG;2012-2026;87;p
Nico Schlotterbeck;Almanya;CB;Freiburg,Dortmund;2018-2026;87;p
Rúben Dias|R. Dias;Portekiz;CB;Benfica,Man City;2017-2026;87;s
Jonathan Tah;Almanya;CB;Leverkusen,Bayern Münih;2013-2026;87;s
Pau Cubarsí|Cubarsí;İspanya;CB;Barcelona;2023-2026;87;p
Gleison Bremer|Bremer;Brezilya;CB;Torino,Juventus;2017-2026;87;h
Alessandro Bastoni;İtalya;CB/LB;Atalanta,Inter;2016-2026;87;p
Marc Guéhi;İngiltere;CB;Crystal Palace,Man City;2019-2026;86;h
Joško Gvardiol|Gvardiol;Hırvatistan;CB/LB;Dinamo Zagreb,RB Leipzig,Man City;2019-2026;86;h
Eric García|E. García;İspanya;CB/RB;Man City,Barcelona,Girona;2018-2026;85;p
Nuno Mendes|N. Mendes;Portekiz;LB;Sporting,PSG;2020-2026;91;b
Achraf Hakimi|Hakimi;Fas;RB;Real Madrid,Dortmund,Inter,PSG;2017-2026;90;b
Marc Cucurella;İspanya;LB;Brighton,Chelsea,Real Madrid;2017-2026;86;d
Federico Dimarco;İtalya;LB/LM;Inter;2016-2026;87;b
Konrad Laimer;Avusturya;RB/CM;RB Leipzig,Bayern Münih;2014-2026;85;d
Marcos Llorente|M. Llorente;İspanya;RB/CM;Real Madrid,Atletico Madrid;2015-2026;85;b
Jules Koundé;Fransa;RB/CB;Sevilla,Barcelona;2018-2026;86;d
Reece James|R. James;İngiltere;RB/DM;Chelsea;2018-2026;86;b
Jurriën Timber|J. Timber;Hollanda;RB/CB;Ajax,Arsenal;2020-2026;86;d
Ibrahima Konaté;Fransa;CB;RB Leipzig,Liverpool,Real Madrid;2017-2026;86;h
Éder Militão|Militão;Brezilya;CB/RB;Porto,Real Madrid;2017-2026;85;h
Antonio Rüdiger;Almanya;CB;Roma,Chelsea,Real Madrid;2011-2026;84;s
Dean Huijsen;İspanya;CB;Juventus,Bournemouth,Real Madrid;2022-2026;84;p
Trent Alexander-Arnold|Trent;İngiltere;RB;Liverpool,Real Madrid;2016-2026;85;b
Denzel Dumfries;Hollanda;RB;PSV,Inter,Real Madrid;2014-2026;84;b
Cristian Romero|C. Romero;Arjantin;CB;Atalanta,Tottenham,Atletico Madrid;2016-2026;86;s
Micky van de Ven|Van de Ven;Hollanda;CB/LB;Wolfsburg,Tottenham;2019-2026;85;h
Jan Paul van Hecke|Van Hecke;Hollanda;CB;Brighton,Tottenham;2019-2026;84;p
Ronald Araújo;Uruguay;CB/RB;Barcelona,Liverpool;2018-2026;84;h
Alejandro Balde;İspanya;LB;Barcelona;2021-2026;84;b
Maxence Lacroix;Fransa;CB;Wolfsburg,Crystal Palace,Chelsea;2018-2026;84;h
Ezri Konsa;İngiltere;CB/RB;Brentford,Aston Villa,Arsenal;2015-2026;84;d
Riccardo Calafiori;İtalya;LB/CB;Roma,Bologna,Arsenal;2020-2026;84;p
Piero Hincapié;Ekvador;CB/LB;Leverkusen,Arsenal;2019-2026;84;d
Tino Livramento;İngiltere;RB/LB;Southampton,Newcastle;2020-2026;84;b
Lewis Hall|L. Hall;İngiltere;LB;Chelsea,Newcastle;2021-2026;84;b
Pedro Porro|Porro;İspanya;RB;Sporting,Tottenham;2018-2026;84;b
Alphonso Davies;Kanada;LB;Bayern Münih;2016-2026;84;b
Kim Min-jae|Min-jae;G. Kore;CB;Fenerbahçe,Napoli,Bayern Münih;2017-2026;84;h
Manuel Akanji;İsviçre;CB/RB;Dortmund,Man City,Inter;2014-2026;85;p
Giovanni Di Lorenzo|Di Lorenzo;İtalya;RB/CB;Empoli,Napoli;2011-2026;83;d
Alessandro Buongiorno;İtalya;CB;Torino,Napoli;2018-2026;84;s
Jeremie Frimpong;Hollanda;RB/RM;Celtic,Leverkusen,Liverpool;2019-2026;83;b
Miloš Kerkez;Macaristan;LB;Bournemouth,Liverpool;2020-2026;82;b
Matthijs de Ligt|De Ligt;Hollanda;CB;Ajax,Juventus,Bayern Münih,Man United;2016-2026;84;s`,
O:`Rodri;İspanya;DM/CM;Villarreal,Atletico Madrid,Man City,Barcelona;2015-2026;90;d
Vitinha;Portekiz;CM/DM;Porto,PSG;2020-2026;91;p
Pedri;İspanya;CM/AM;Las Palmas,Barcelona;2019-2026;91;p
Jude Bellingham|Bellingham;İngiltere;AM/CM;Dortmund,Real Madrid;2019-2026;90;b
Bruno Fernandes|B. Fernandes;Portekiz;AM/CM;Sampdoria,Sporting,Man United;2012-2026;90;y
João Neves|J. Neves;Portekiz;CM/DM;Benfica,PSG;2022-2026;89;b
Joshua Kimmich;Almanya;DM/CM/RB;Bayern Münih;2013-2026;89;p
Declan Rice;İngiltere;DM/CM;West Ham,Arsenal;2017-2026;89;d
Federico Valverde;Uruguay;CM/RM/RB;Real Madrid;2015-2026;88;b
Nicolò Barella|Barella;İtalya;CM;Cagliari,Inter;2015-2026;87;b
Jamal Musiala;Almanya;AM/LM;Bayern Münih;2020-2026;88;y
Fabián Ruiz|Fabián;İspanya;CM;Betis,Napoli,PSG;2014-2026;87;p
Scott McTominay;İskoçya;CM/AM;Man United,Napoli;2017-2026;86;b
Moisés Caicedo|Caicedo;Ekvador;DM/CM;Brighton,Chelsea;2019-2026;88;d
Dominik Szoboszlai;Macaristan;CM/AM/RM;RB Leipzig,Liverpool;2017-2026;87;b
Bruno Guimarães|Guimarães;Brezilya;CM/DM;Lyon,Newcastle,Arsenal;2015-2026;87;b
Enzo Fernández|E. Fernández;Arjantin;CM/DM;Benfica,Chelsea,Man City;2019-2026;87;p
Martin Ødegaard|Ødegaard;Norveç;AM/CM;Real Madrid,Real Sociedad,Arsenal;2014-2026;87;y
Florian Wirtz;Almanya;AM/LM;Leverkusen,Liverpool;2020-2026;87;y
Frenkie de Jong|F. de Jong;Hollanda;CM/DM;Ajax,Barcelona;2015-2026;87;p
Paulo Dybala;Arjantin;AM/ST;Palermo,Juventus,Roma;2011-2026;85;y
Granit Xhaka;İsviçre;DM/CM;Mönchengladbach,Arsenal,Leverkusen,Sunderland;2010-2026;85;p
Youri Tielemans;Belçika;CM;Monaco,Leicester,Aston Villa,Man United;2013-2026;85;p
Sandro Tonali;İtalya;DM/CM;Milan,Newcastle,Tottenham;2017-2026;86;d
Ryan Gravenberch;Hollanda;DM/CM;Ajax,Bayern Münih,Liverpool;2018-2026;86;d
Cole Palmer;İngiltere;AM/RW;Man City,Chelsea;2020-2026;87;y
Felix Nmecha|F. Nmecha;Almanya;CM/DM;Man City,Wolfsburg,Dortmund;2018-2026;84;b
Luka Modrić;Hırvatistan;CM;Dinamo Zagreb,Tottenham,Real Madrid,Milan;2003-2026;85;p
Kevin De Bruyne|De Bruyne;Belçika;AM/CM;Chelsea,Wolfsburg,Man City,Napoli;2008-2026;86;y
Hakan Çalhanoğlu;Türkiye;DM/CM;Hamburg,Leverkusen,Milan,Inter;2011-2026;87;p
Adrien Rabiot;Fransa;CM/LM;PSG,Juventus,Marsilya,Milan;2012-2026;85;b
Alejandro Grimaldo|Grimaldo;İspanya;LM/LB;Benfica,Leverkusen,Atletico Madrid;2012-2026;85;k
Michael Olise;Fransa;RM/RW;Crystal Palace,Bayern Münih;2019-2026;91;k
Luis Díaz|L. Díaz;Kolombiya;LM/LW;Porto,Liverpool,Bayern Münih;2016-2026;88;k
Alexis Mac Allister|Mac Allister;Arjantin;CM;Brighton,Liverpool;2016-2026;86;p
Martín Zubimendi|Zubimendi;İspanya;DM;Real Sociedad,Arsenal;2019-2026;86;d
Tijjani Reijnders;Hollanda;CM/AM;AZ Alkmaar,Milan,Man City,Al-Qadsiah;2017-2026;84;b
Matheus Cunha|M. Cunha;Brezilya;LM/AM/ST;Atletico Madrid,Wolves,Man United;2017-2026;85;k
Bryan Mbeumo;Kamerun;RM/RW;Brentford,Man United;2018-2026;85;k
Arda Güler|A. Güler;Türkiye;AM/RM;Fenerbahçe,Real Madrid;2021-2026;86;y
Aurélien Tchouaméni|Tchouaméni;Fransa;DM/CB;Monaco,Real Madrid;2018-2026;86;d
Eduardo Camavinga;Fransa;CM/DM/LB;Rennes,Real Madrid;2019-2026;84;b
Bernardo Silva|B. Silva;Portekiz;CM/RM;Benfica,Monaco,Man City,Real Madrid;2013-2026;86;p
Fermín López|Fermín;İspanya;AM/CM;Barcelona;2022-2026;85;b
Dani Olmo|Olmo;İspanya;AM;Dinamo Zagreb,RB Leipzig,Barcelona;2014-2026;85;y
Pablo Barrios|Barrios;İspanya;CM;Atletico Madrid;2022-2026;84;b
Phil Foden;İngiltere;AM/RM;Man City;2017-2026;86;y
Eberechi Eze|Eze;İngiltere;AM/LM;Crystal Palace,Arsenal;2016-2026;85;y
Elliot Anderson|E. Anderson;İngiltere;CM/DM;Newcastle,Nottingham Forest,Man City;2020-2026;85;b
Nico Paz|N. Paz;Arjantin;AM;Real Madrid,Como;2022-2026;84;y`,
F:`Kylian Mbappé;Fransa;ST/LW;Monaco,PSG,Real Madrid;2015-2026;92;h
Erling Haaland;Norveç;ST;Dortmund,Man City;2016-2026;92;g
Lamine Yamal|Yamal;İspanya;RW;Barcelona;2023-2026;92;k
Harry Kane;İngiltere;ST;Tottenham,Bayern Münih;2011-2026;91;g
Ousmane Dembélé;Fransa;ST/RW;Dortmund,Barcelona,PSG;2014-2026;91;k
Hviça Kvaratshelya|Kvara;Gürcistan;LW;Napoli,PSG;2017-2026;90;k
Vinícius Júnior|Vini Jr.;Brezilya;LW;Flamengo,Real Madrid;2017-2026;89;k
Lionel Messi;Arjantin;RW/AM/ST;Barcelona,PSG,Inter Miami;2003-2026;88;t
Raphinha;Brezilya;LW/RW;Leeds,Barcelona;2016-2026;89;k
Lautaro Martínez|Lautaro;Arjantin;ST;Inter;2015-2026;88;g
Bukayo Saka;İngiltere;RW;Arsenal;2018-2026;88;k
Désiré Doué|Doué;Fransa;RW/LW/AM;Rennes,PSG;2022-2026;87;k
Julián Alvarez|J. Alvarez;Arjantin;ST;River Plate,Man City,Atletico Madrid;2018-2026;87;h
Alexander Isak;İsveç;ST;Dortmund,Real Sociedad,Newcastle,Liverpool;2016-2026;87;h
Viktor Gyökeres;İsveç;ST;Sporting,Arsenal;2015-2026;86;p
Rayan Cherki;Fransa;RW/AM;Lyon,Man City;2019-2026;86;t
Bradley Barcola;Fransa;LW;Lyon,PSG,Liverpool;2021-2026;85;k
Antoine Semenyo;Gana;RW/LW;Bournemouth,Man City;2018-2026;86;h
Hugo Ekitiké|Ekitiké;Fransa;ST;PSG,Frankfurt,Liverpool;2020-2026;85;h
Serhou Guirassy;Gine;ST;Stuttgart,Dortmund;2015-2026;85;p
Deniz Undav;Almanya;ST;Brighton,Stuttgart;2014-2026;84;g
Marcus Thuram|M. Thuram;Fransa;ST/LW;Mönchengladbach,Inter;2014-2026;85;p
Jérémy Doku|Doku;Belçika;LW;Rennes,Man City;2018-2026;86;k
Victor Osimhen;Nijerya;ST;Lille,Napoli,Galatasaray;2017-2026;87;h
Mohamed Salah;Mısır;RW;Roma,Liverpool,Trabzonspor;2010-2026;86;h
Rafael Leão|Leão;Portekiz;LW;Lille,Milan,Galatasaray;2017-2026;85;k
Cristiano Ronaldo|C. Ronaldo;Portekiz;ST;Sporting,Man United,Real Madrid,Juventus,Al-Nassr;2002-2026;84;g
Robert Lewandowski;Polonya;ST;Dortmund,Bayern Münih,Barcelona,Chicago Fire;2006-2026;84;g
Nico Williams|N. Williams;İspanya;LW;Athletic Bilbao;2020-2026;86;k
Anthony Gordon;İngiltere;LW;Everton,Newcastle,Barcelona;2017-2026;84;k
Rodrygo;Brezilya;RW/LW;Santos,Real Madrid;2017-2026;84;k
Yan Diomande|Y. Diomande;Fildişi Sahili;LW/RW;RB Leipzig,Real Madrid;2024-2026;84;k
Benjamin Šeško|Šeško;Slovenya;ST;RB Leipzig,Man United;2019-2026;84;p
João Pedro|J. Pedro;Brezilya;ST;Brighton,Chelsea;2019-2026;85;t
Morgan Rogers|M. Rogers;İngiltere;LW/AM;Aston Villa,Chelsea;2019-2026;84;t
Christian Pulisic;ABD;RW/LW;Dortmund,Chelsea,Milan;2015-2026;84;k
Gonçalo Ramos|G. Ramos;Portekiz;ST;Benfica,PSG,Milan;2020-2026;83;g
Donyell Malen;Hollanda;ST/RW;PSV,Dortmund,Aston Villa,Roma;2017-2026;83;h
Kenan Yıldız|K. Yıldız;Türkiye;LW/AM;Juventus;2023-2026;86;t
Jonathan David|J. David;Kanada;ST;Lille,Juventus,Atletico Madrid;2018-2026;83;g
Omar Marmoush;Mısır;ST/LW;Wolfsburg,Frankfurt,Man City,Tottenham;2017-2026;83;h
Mikel Oyarzabal;İspanya;ST/RW;Real Sociedad;2015-2026;85;t
Gabriel Martinelli|Martinelli;Brezilya;LW;Arsenal,Al-Hilal;2018-2026;82;k
Mason Greenwood;Jamaika;RW/ST;Man United,Marsilya,Fenerbahçe;2018-2026;84;h
Rasmus Højlund|Højlund;Danimarka;ST;Atalanta,Man United,Napoli;2020-2026;82;p
Dušan Vlahović|Vlahović;Sırbistan;ST;Fiorentina,Juventus,Beşiktaş;2015-2026;83;p
Nick Woltemade;Almanya;ST;Stuttgart,Newcastle,Juventus;2019-2026;82;p
Savinho;Brezilya;RW;Girona,Man City,Tottenham;2020-2026;82;k
Ferran Torres|F. Torres;İspanya;ST/LW;Valencia,Man City,Barcelona,PSG;2017-2026;84;h
Iliman Ndiaye|I. Ndiaye;Senegal;LW/AM;Marsilya,Everton,Man City;2019-2026;83;k`};
const XT={K:`Turgay Şeren|Turgay;Türkiye;GK;Galatasaray;1947-1967;91;c
Cihat Arman|Cihat;Türkiye;GK;Fenerbahçe;1935-1951;90;c
Özcan Arkoç|Özcan;Türkiye;GK;Fenerbahçe,Beşiktaş;1958-1975;88;c
Rüştü Reçber|Rüştü;Türkiye;GK;Antalyaspor,Fenerbahçe,Beşiktaş;1991-2012;92;c
Claudio Taffarel;Brezilya;GK;Galatasaray;1998-2001;93;c
Fernando Muslera;Uruguay;GK;Galatasaray;2011-2025;93;c
Harald Schumacher;Almanya;GK;Fenerbahçe;1988-1991;91;c
Volkan Demirel|Volkan;Türkiye;GK;Fenerbahçe;2002-2019;89;c
Şenol Güneş|Şenol;Türkiye;GK;Trabzonspor;1972-1987;90;c
Zoran Simović;Karadağ;GK;Galatasaray;1984-1990;89;c
Faryd Mondragón;Kolombiya;GK;Galatasaray;2001-2007;89;c
Uğurcan Çakır|Uğurcan;Türkiye;GK;Trabzonspor,Galatasaray;2016-2026;88;c
Sabri Dino|S. Dino;Türkiye;GK;Beşiktaş;1964-1975;87;c
Engin İpekoğlu|Engin;Türkiye;GK;Sakaryaspor,Beşiktaş,Fenerbahçe;1984-2003;86;c
Hayrettin Demirbaş|Hayrettin;Türkiye;GK;Galatasaray;1984-1998;84;c
Yasin Özdenak|Yasin;Türkiye;GK;İstanbulspor,Galatasaray;1966-1977;86;c
Ilie Datcu;Romanya;GK;Fenerbahçe;1969-1975;87;c
Tolga Zengin|Tolga;Türkiye;GK;Trabzonspor,Beşiktaş;2002-2019;83;c
Óscar Córdoba|Córdoba;Kolombiya;GK;Beşiktaş;2002-2006;88;c
Onur Kıvrak|Onur;Türkiye;GK;Trabzonspor;2008-2019;85;c`,
D:`Bülent Korkmaz|Bülent;Türkiye;CB;Galatasaray;1987-2005;92;s
Alpay Özalan|Alpay;Türkiye;CB;Altay,Beşiktaş,Fenerbahçe;1992-2008;89;s
Gheorghe Popescu|Popescu;Romanya;CB/DM;Galatasaray;1997-2001;93;p
Uche Okechukwu|Uche;Nijerya;CB;Fenerbahçe,İstanbulspor;1993-2006;91;s
Jes Høgh|Høgh;Danimarka;CB;Fenerbahçe;1995-1999;90;p
Diego Lugano;Uruguay;CB;Fenerbahçe,Başakşehir;2006-2016;90;s
Fábio Luciano|Luciano;Brezilya;CB;Fenerbahçe;2003-2007;88;p
Servet Çetin|Servet;Türkiye;CB;Göztepe,Denizlispor,Fenerbahçe,Sivasspor,Galatasaray;1999-2015;86;s
Emre Aşık|E. Aşık;Türkiye;CB;Fenerbahçe,İstanbulspor,Galatasaray,Beşiktaş;1993-2010;85;s
Gökhan Zan|G. Zan;Türkiye;CB;Gaziantepspor,Beşiktaş,Galatasaray;2000-2015;84;p
Ogün Temizkanoğlu|Ogün T.;Türkiye;CB/DM;Trabzonspor,Fenerbahçe;1988-2003;89;p
Egemen Korkmaz|Egemen;Türkiye;CB;Bursaspor,Trabzonspor,Beşiktaş,Fenerbahçe;2001-2017;84;s
Marcão;Brezilya;CB;Galatasaray;2019-2022;85;h
Pepe;Portekiz;CB;Beşiktaş;2017-2018;91;s
Simon Kjær;Danimarka;CB;Fenerbahçe;2015-2017;87;p
Kim Min-jae|Min-jae;G. Kore;CB;Fenerbahçe;2021-2022;90;h
Domagoj Vida;Hırvatistan;CB/RB;Beşiktaş;2018-2022;86;s
Davinson Sánchez|D. Sánchez;Kolombiya;CB;Galatasaray;2023-2026;88;h
Abdülkerim Bardakcı|Abdülkerim;Türkiye;CB;Konyaspor,Galatasaray;2014-2026;87;p
Milan Škriniar|Škriniar;Slovakya;CB;Fenerbahçe;2025-2026;89;s
Tomáš Ujfaluši|Ujfaluši;Çekya;CB/RB;Galatasaray;2011-2013;87;s
Rigobert Song|R. Song;Kamerun;CB/RB;Galatasaray,Trabzonspor;2004-2010;86;h
Reinhard Stumpf;Almanya;CB;Galatasaray;1990-1994;87;s
Ulvi Güveneroğlu|Ulvi;Türkiye;CB;Beşiktaş;1980-1994;86;s
Gökhan Keskin|G. Keskin;Türkiye;CB;Beşiktaş;1984-1998;88;p
Necati Özçağlayan|Necati;Türkiye;CB;Trabzonspor;1974-1986;87;s
Cüneyt Tanman|Cüneyt;Türkiye;CB/CM;Galatasaray;1974-1991;88;p
Fatih Terim|F. Terim;Türkiye;CB;Adana Demirspor,Galatasaray;1969-1985;89;p
Antônio Carlos Zago|Zago;Brezilya;CB;Beşiktaş;2002-2004;88;p
Roberto Carlos|R. Carlos;Brezilya;LB;Fenerbahçe;2007-2009;91;b
Hakan Ünsal|H. Ünsal;Türkiye;LB/LM;Karabükspor,Galatasaray;1992-2005;88;b
Abdullah Ercan|Abdullah;Türkiye;LB/LM;Trabzonspor,Fenerbahçe,Galatasaray;1990-2007;87;b
Ergün Penbe|Ergün;Türkiye;LB/LM/CM;Gençlerbirliği,Galatasaray;1990-2008;88;d
Caner Erkin|Caner;Türkiye;LB/LM;Manisaspor,Galatasaray,Fenerbahçe,Beşiktaş;2004-2024;86;b
Hakan Balta|H. Balta;Türkiye;LB/CB;Manisaspor,Galatasaray;2004-2018;86;d
Adriano Correia|Adriano;Brezilya;LB/RB;Beşiktaş;2016-2019;86;b
Ferdi Kadıoğlu|Ferdi;Türkiye;LB/RB;Fenerbahçe;2018-2024;89;b
Basri Dirimlili|Basri;Türkiye;LB;Fenerbahçe;1951-1963;88;d
İsmail Köybaşı|Köybaşı;Türkiye;LB;Gaziantepspor,Beşiktaş,Fenerbahçe,Göztepe;2007-2026;80;b
Kadir Akbulut|Kadir;Türkiye;LB;Beşiktaş;1982-1994;84;d
Gökhan Gönül|G. Gönül;Türkiye;RB;Gençlerbirliği,Fenerbahçe,Beşiktaş,Rizespor;2003-2023;90;b
Ümit Davala|Davala;Türkiye;RB/RM;Galatasaray;1996-2003;88;b
Capone;Brezilya;RB/CB;Galatasaray;1999-2002;87;d
Sabri Sarıoğlu|Sabri;Türkiye;RB/RM;Galatasaray,Göztepe;2002-2018;83;b
Emmanuel Eboué;Fildişi Sahili;RB;Galatasaray;2011-2015;87;b
Recep Çetin|Recep Ç.;Türkiye;RB/CB;Beşiktaş,Trabzonspor;1984-1999;86;d
Fatih Akyel|F. Akyel;Türkiye;RB/CB;Bakırköyspor,Galatasaray,Fenerbahçe;1994-2009;86;d
İsmail Demiriz|İ. Demiriz;Türkiye;RB;Galatasaray;1983-1994;84;d
Turgay Semercioğlu|Turgay S.;Türkiye;RB/CB;Trabzonspor;1973-1987;87;d
José Bosingwa;Portekiz;RB;Trabzonspor;2013-2016;85;b`,
O:`Gheorghe Hagi;Romanya;AM/LM;Galatasaray;1996-2001;97;y
Alex de Souza|Alex;Brezilya;AM;Fenerbahçe;2004-2012;97;y
Sergen Yalçın|Sergen;Türkiye;AM/CM;Beşiktaş,İstanbulspor,Fenerbahçe,Galatasaray,Trabzonspor;1991-2008;92;y
Oğuz Çetin|Oğuz;Türkiye;CM/AM;Sakaryaspor,Fenerbahçe,İstanbulspor;1981-2000;91;p
Tugay Kerimoğlu|Tugay;Türkiye;DM/CM;Galatasaray;1987-2000;91;p
Emre Belözoğlu|Emre;Türkiye;CM/AM;Galatasaray,Fenerbahçe,Başakşehir;1996-2020;91;p
Tümer Metin|Tümer;Türkiye;AM/LM;Samsunspor,Beşiktaş,Fenerbahçe;1994-2012;87;y
Can Bartu;Türkiye;AM/CM;Fenerbahçe;1955-1970;92;y
Rıdvan Dilmen|Rıdvan;Türkiye;RM/AM/RW;Boluspor,Sarıyer,Fenerbahçe;1980-1995;92;k
Okan Buruk|Okan;Türkiye;RM/CM;Galatasaray,Beşiktaş,Başakşehir;1991-2010;88;b
Suat Kaya|Suat;Türkiye;DM/CM;Konyaspor,Galatasaray;1987-2003;87;d
Arda Turan|Arda;Türkiye;LM/AM;Manisaspor,Galatasaray,Başakşehir;2005-2022;92;k
Mehmet Özdilek|Şifo Mehmet;Türkiye;AM/RM;Beşiktaş;1988-2001;91;y
Wesley Sneijder;Hollanda;AM/CM;Galatasaray;2013-2017;93;y
Ricardo Quaresma;Portekiz;RM/RW/LM;Beşiktaş,Kasımpaşa;2010-2020;91;k
Felipe Melo|F. Melo;Brezilya;DM/CM;Galatasaray;2011-2015;90;d
Selçuk İnan|Selçuk;Türkiye;CM/DM;Manisaspor,Trabzonspor,Galatasaray;2003-2020;90;p
Stephen Appiah;Gana;CM/DM;Fenerbahçe;2005-2008;88;b
Mehmet Aurélio|Aurélio;Türkiye;DM/CM;Trabzonspor,Fenerbahçe,Beşiktaş;2001-2013;88;d
Mehmet Topal|M. Topal;Türkiye;DM/CB;Galatasaray,Fenerbahçe,Başakşehir;2006-2022;87;d
Gustavo Colman;Arjantin;CM/AM;Trabzonspor;2007-2015;86;b
Guti;İspanya;CM/AM;Beşiktaş;2010-2011;88;p
Manuel Fernandes|M. Fernandes;Portekiz;CM/AM;Beşiktaş;2011-2014;87;b
Atiba Hutchinson|Atiba;Kanada;DM/CM;Beşiktaş;2013-2023;90;d
Anderson Talisca|Talisca;Brezilya;AM/ST;Beşiktaş,Fenerbahçe;2016-2026;90;y
Oğuzhan Özyakup|Oğuzhan;Türkiye;CM/AM;Beşiktaş;2012-2021;86;p
Jay-Jay Okocha|Okocha;Nijerya;AM/CM;Fenerbahçe;1996-1998;93;y
Hamit Altıntop|Hamit;Türkiye;RM/CM;Galatasaray;2012-2017;85;b
Tayfur Havutçu|Tayfur;Türkiye;DM/CM;Fenerbahçe,Kocaelispor,Beşiktaş;1991-2006;86;d
Ünal Karaman|Ünal;Türkiye;CM/DM;Malatyaspor,Trabzonspor;1984-2002;88;b
Hasan Şaş|H. Şaş;Türkiye;LM/LW;Ankaragücü,Galatasaray;1993-2009;90;k
Lucas Torreira|Torreira;Uruguay;DM/CM;Galatasaray;2022-2026;90;d
Fred;Brezilya;CM/DM;Fenerbahçe;2023-2026;88;b
Marek Hamšík|Hamšík;Slovakya;CM/AM;Trabzonspor;2021-2023;87;p
Anastasios Bakasetas;Yunanistan;AM/CM;Alanyaspor,Trabzonspor;2019-2024;86;y
Edin Višća|Višća;Bosna-Hersek;RM/RW;Başakşehir,Trabzonspor;2011-2026;88;k
Dries Mertens;Belçika;AM/ST;Galatasaray;2022-2025;89;y
Younès Belhanda|Belhanda;Fas;AM/CM;Galatasaray,Adana Demirspor;2017-2024;85;b
Cevad Prekazi|Prekazi;Kosova;CM/AM/LM;Galatasaray,Altay;1985-1993;90;p
Milan Rapaić;Hırvatistan;LM/AM;Fenerbahçe;2000-2002;87;k
Matías Delgado;Arjantin;AM;Beşiktaş;2006-2010;86;y
Mehmet Oğuz|M. Oğuz;Türkiye;AM/CM;Galatasaray,Fenerbahçe;1968-1981;88;y
Ziya Şengül|Ziya;Türkiye;DM/CB;Fenerbahçe;1964-1975;87;d
Ali Kemal Denizci|A. Kemal;Türkiye;RM/RW;Trabzonspor,Fenerbahçe,Beşiktaş;1970-1985;88;k
Pablo Batalla;Arjantin;AM/CM;Bursaspor;2009-2018;86;y
Suat Mamat|S. Mamat;Türkiye;CM/AM;Galatasaray,Beşiktaş;1949-1966;88;b
Dušan Tadić|Tadić;Sırbistan;LM/AM/LW;Fenerbahçe;2023-2025;89;k
Orkun Kökçü|Orkun;Türkiye;CM/AM;Beşiktaş;2025-2026;86;p
Gabriel Sara|Sara;Brezilya;CM;Galatasaray;2024-2026;87;p
Sebastian Szymański|Szymański;Polonya;AM/CM;Fenerbahçe;2023-2026;86;b`,
F:`Metin Oktay|M. Oktay;Türkiye;ST;İzmirspor,Galatasaray;1954-1969;96;g
Hakan Şükür|Hakan;Türkiye;ST;Sakaryaspor,Bursaspor,Galatasaray;1987-2008;95;p
Tanju Çolak|Tanju;Türkiye;ST;Samsunspor,Galatasaray,Fenerbahçe,İstanbulspor;1981-1994;94;g
Zeki Rıza Sporel|Zeki Rıza;Türkiye;ST;Fenerbahçe;1915-1934;92;g
Mário Jardel|Jardel;Brezilya;ST;Galatasaray;2000-2001;93;p
Aykut Kocaman|Aykut;Türkiye;ST;Sakaryaspor,Fenerbahçe,İstanbulspor;1984-2000;92;g
Feyyaz Uçar|Feyyaz;Türkiye;ST;Beşiktaş,Fenerbahçe,Antalyaspor;1981-1997;92;g
Ali Gültiken|A. Gültiken;Türkiye;ST;Beşiktaş,Kayserispor;1984-1997;88;g
Şota Arveladze|Şota;Gürcistan;ST;Trabzonspor;1993-1997;91;t
Hami Mandıralı|Hami;Türkiye;ST/AM;Trabzonspor,Ankaragücü;1984-2003;91;t
Fatih Tekke|F. Tekke;Türkiye;ST;Trabzonspor,Gaziantepspor,Beşiktaş,Ankaragücü;1994-2012;90;g
Burak Yılmaz|Burak;Türkiye;ST;Antalyaspor,Beşiktaş,Manisaspor,Fenerbahçe,Eskişehirspor,Trabzonspor,Galatasaray;2002-2023;91;g
Didier Drogba;Fildişi Sahili;ST;Galatasaray;2013-2014;92;p
Victor Osimhen;Nijerya;ST;Galatasaray;2024-2026;94;h
Mauro Icardi;Arjantin;ST;Galatasaray;2022-2026;93;g
Bafétimbi Gomis|Gomis;Fransa;ST;Galatasaray;2017-2023;90;p
Mario Gómez|M. Gómez;Almanya;ST;Beşiktaş;2015-2016;91;p
Pascal Nouma;Fransa;ST;Beşiktaş;2000-2003;87;p
İlhan Mansız|İlhan;Türkiye;ST;Samsunspor,Beşiktaş;1994-2006;88;h
Pierre van Hooijdonk|Hooijdonk;Hollanda;ST;Fenerbahçe;2003-2005;91;p
Márcio Nobre|Nobre;Türkiye;ST;Fenerbahçe,Beşiktaş,Mersin İY,Kayserispor;2004-2015;86;g
Semih Şentürk|Semih;Türkiye;ST;Fenerbahçe,Antalyaspor;2001-2018;85;g
Nicolas Anelka;Fransa;ST;Fenerbahçe;2005-2006;90;h
Moussa Sow|Sow;Senegal;ST/LW;Fenerbahçe;2012-2018;89;g
Robin van Persie|Van Persie;Hollanda;ST;Fenerbahçe;2015-2018;89;t
Enner Valencia|E. Valencia;Ekvador;ST;Fenerbahçe;2020-2023;89;h
Edin Džeko|Džeko;Bosna-Hersek;ST;Fenerbahçe;2023-2025;89;p
Milan Baroš|Baroš;Çekya;ST;Galatasaray,Antalyaspor;2008-2017;88;g
Alexander Sørloth|Sørloth;Norveç;ST;Trabzonspor;2019-2020;90;p
Vincent Aboubakar;Kamerun;ST;Beşiktaş,Hatayspor;2016-2025;89;p
Demba Ba|D. Ba;Senegal;ST;Beşiktaş,Göztepe,Başakşehir;2014-2021;89;g
Cenk Tosun|Cenk;Türkiye;ST;Gaziantepspor,Beşiktaş,Fenerbahçe,Kasımpaşa;2011-2026;86;g
Cemil Turan|Cemil;Türkiye;ST;İstanbulspor,Fenerbahçe;1968-1980;93;g
Selçuk Yula|S. Yula;Türkiye;ST;Fenerbahçe,Sarıyer,Galatasaray;1979-1993;89;g
Gökmen Özdenak|Gökmen;Türkiye;ST;Galatasaray;1967-1980;88;g
Elvir Bolić|Bolić;Bosna-Hersek;ST;Galatasaray,Gaziantepspor,Fenerbahçe,İstanbulspor;1992-2006;88;h
Hakkı Yeten|Baba Hakkı;Türkiye;ST/AM;Beşiktaş;1931-1948;93;g
Lefter Küçükandonyadis|Lefter;Türkiye;LW/ST/AM;Fenerbahçe;1947-1964;97;t
Metin Tekin|M. Tekin;Türkiye;LW/LM;Kocaelispor,Beşiktaş;1981-1997;90;k
Harry Kewell;Avustralya;LW/AM;Galatasaray;2008-2011;88;k
Anthony Nwakaeme|Nwakaeme;Nijerya;LW/ST;Trabzonspor;2018-2026;88;k
Ryan Babel;Hollanda;LW/ST;Kasımpaşa,Beşiktaş,Galatasaray,Eyüpspor;2015-2023;86;k
Şükrü Gülesin|Şükrü;Türkiye;LW/ST;Beşiktaş,Galatasaray;1940-1954;91;g
Tuncay Şanlı|Tuncay;Türkiye;LW/ST;Sakaryaspor,Fenerbahçe,Bursaspor;2000-2014;90;h
Kerem Aktürkoğlu|Kerem;Türkiye;LW/LM;Galatasaray,Fenerbahçe;2020-2026;88;k
Dirk Kuyt;Hollanda;RW/ST;Fenerbahçe;2012-2015;89;t
Ibrahim Yattara|Yattara;Gine;RW/LW;Trabzonspor;2003-2011;88;k
Ogün Altıparmak|Ogün A.;Türkiye;RW/ST;Karşıyaka,Fenerbahçe;1956-1971;89;h
Barış Alper Yılmaz|Barış Alper;Türkiye;RW/LW/ST;Ankara Keçiörengücü,Galatasaray;2019-2026;87;h
Recep Adanır|Recep A.;Türkiye;ST/RW;Beşiktaş,Galatasaray;1947-1963;89;t`};
const XTC={K:`Uğurcan Çakır|Uğurcan;Türkiye;GK;Trabzonspor,Galatasaray;2016-2026;83;c
Ederson;Brezilya;GK;Man City,Fenerbahçe;2011-2026;84;a
Alexander Nübel;Almanya;GK;Schalke,Stuttgart,Beşiktaş;2015-2026;82;a
André Onana;Kamerun;GK;Ajax,Inter,Man United,Trabzonspor;2016-2026;81;a
Mert Günok|M. Günok;Türkiye;GK;Fenerbahçe,Bursaspor,Başakşehir,Beşiktaş;2009-2026;76;c
Alban Lafont;Fildişi Sahili;GK;Toulouse,Fiorentina,Nantes,Amedspor;2015-2026;76;c
Günay Güvenç|Günay;Türkiye;GK;Beşiktaş,Göztepe,Gaziantep FK,Galatasaray;2011-2026;74;c
Yahia Fofana|Y. Fofana;Fildişi Sahili;GK;Angers,Rizespor;2018-2026;75;c
Muhammed Şengezer|Şengezer;Türkiye;GK;Bursaspor,Başakşehir;2016-2026;75;c
Okan Kocuk|O. Kocuk;Türkiye;GK;Bursaspor,Galatasaray,Samsunspor;2013-2026;75;c
İrfan Can Eğribayat|Eğribayat;Türkiye;GK;Adanaspor,Göztepe,Fenerbahçe,Gençlerbirliği;2016-2026;73;c
Horațiu Moldovan;Romanya;GK;Rapid Bükreş,Atletico Madrid,Eyüpspor;2017-2026;73;c
Andreas Gianniotis;Yunanistan;GK;Olympiakos,Kasımpaşa;2010-2026;73;c
Marcos Felipe|M. Felipe;Brezilya;GK;Fluminense,Bahia,Eyüpspor,Çorum FK;2016-2026;72;a
Paulo Victor|P. Victor;Brezilya;GK;Gremio,Alanyaspor;2010-2026;72;c
Luka Gugeşaşvili;Gürcistan;GK;PAOK,Göztepe;2018-2026;71;c
Matija Orbanić;Slovenya;GK;Erzurumspor;2018-2026;71;c
Bahadır Güngördü|Bahadır;Türkiye;GK;Konyaspor;2015-2026;70;c
Aleksandar Jovanović|Jovanović;Sırbistan;GK;Kızılyıldız,Kocaelispor;2010-2026;70;c
Zafer Görgen|Zafer;Türkiye;GK;Gaziantep FK;2018-2026;70;c`,
D:`Davinson Sánchez|D. Sánchez;Kolombiya;CB;Ajax,Tottenham,Galatasaray;2013-2026;83;h
Abdülkerim Bardakcı|Abdülkerim;Türkiye;CB;Konyaspor,Galatasaray;2014-2026;82;p
Wilfried Singo|Singo;Fildişi Sahili;CB/RB;Torino,Monaco,Galatasaray;2019-2026;81;h
Roland Sallai;Macaristan;RB/RW;Freiburg,Galatasaray;2014-2026;80;b
Ismail Jakobs|Jakobs;Senegal;LB;Köln,Monaco,Galatasaray;2019-2026;77;b
Eren Elmalı|E. Elmalı;Türkiye;LB;Kasımpaşa,Trabzonspor,Galatasaray;2019-2026;78;b
Kaan Ayhan|K. Ayhan;Türkiye;CB/DM;Schalke,Düsseldorf,Sassuolo,Galatasaray;2013-2026;75;p
El Chadaille Bitshiabu|Bitshiabu;Fransa;CB;PSG,RB Leipzig,Galatasaray;2021-2026;75;s
Milan Škriniar|Škriniar;Slovakya;CB;Inter,PSG,Fenerbahçe;2012-2026;84;s
Nathan Aké|Aké;Hollanda;CB/LB;Chelsea,Bournemouth,Man City,Fenerbahçe;2012-2026;82;p
Nélson Semedo|Semedo;Portekiz;RB;Benfica,Barcelona,Wolves,Fenerbahçe;2012-2026;79;b
Jayden Oosterwolde|Oosterwolde;Hollanda;CB/LB;Twente,Parma,Fenerbahçe;2020-2026;79;h
Archie Brown|A. Brown;İngiltere;LB;Lozan,Gent,Fenerbahçe;2020-2026;76;b
Levent Mercan|L. Mercan;Türkiye;LB;Schalke,Karagümrük,Fenerbahçe;2018-2026;74;b
Mert Müldür|M. Müldür;Türkiye;RB;Sassuolo,Fenerbahçe;2017-2026;76;d
Emmanuel Agbadou;Fildişi Sahili;CB;Reims,Wolves,Beşiktaş;2018-2026;79;h
Tiago Djaló|T. Djaló;Portekiz;CB;Lille,Juventus,Beşiktaş;2018-2026;76;h
Emirhan Topçu|E. Topçu;Türkiye;CB;Rizespor,Beşiktaş;2019-2026;76;d
Amir Murillo;Panama;RB;Anderlecht,Marsilya,Beşiktaş;2016-2026;77;b
Rıdvan Yılmaz|R. Yılmaz;Türkiye;LB;Beşiktaş,Rangers;2018-2026;75;b
Kassoum Ouattara;Fransa;LB;Amiens,Monaco,Beşiktaş;2022-2026;75;b
Stefan Savić;Karadağ;CB;Man City,Fiorentina,Atletico Madrid,Trabzonspor;2009-2026;78;s
Arseniy Batahov;Ukrayna;CB;Zorya,Trabzonspor;2020-2026;78;h
Chibuike Nwaiwu;Nijerya;CB;Wolfsberger,Trabzonspor;2022-2026;76;h
Cenk Özkacar|C. Özkacar;Türkiye;CB/LB;Altay,Lyon,Valencia,Trabzonspor;2018-2026;74;d
Wagner Pina|W. Pina;Yeşil Burun Adaları;RB;Estoril,Trabzonspor;2022-2026;76;b
Sidny Lopes Cabral|S. Cabral;Yeşil Burun Adaları;LB/RB;Estrela,Benfica,Trabzonspor;2022-2026;75;b
Mustafa Eskihellaç|Eskihellaç;Türkiye;LB/RB;Gaziantep FK,Trabzonspor;2016-2026;75;b
Samet Akaydin|S. Akaydin;Türkiye;CB;Adana Demirspor,Fenerbahçe,Rizespor,Trabzonspor;2014-2026;74;s
Jerome Opoku|J. Opoku;Gana;CB;Fulham,Arouca,Başakşehir;2018-2026;75;h
Emin Bayram|E. Bayram;Türkiye;CB;Galatasaray,Westerlo,Başakşehir;2019-2026;74;s
Christopher Opéri|Opéri;Fildişi Sahili;LB;Le Havre,Başakşehir;2018-2026;75;b
Michał Karbownik;Polonya;LB/RB;Legia Varşova,Brighton,Hertha Berlin,Başakşehir;2018-2026;72;b
Çağlar Söyüncü|Ç. Söyüncü;Türkiye;CB;Altınordu,Freiburg,Leicester,Atletico Madrid,Fenerbahçe,Çorum FK;2013-2026;76;h
Hrvoje Smolčić;Hırvatistan;CB;Rijeka,Frankfurt,Çorum FK;2018-2026;73;p
Andrei Borza;Romanya;LB;Rapid Bükreş,Çorum FK;2022-2026;72;b
Gökhan Sazdağı|Sazdağı;Türkiye;RB;Fenerbahçe,Kayserispor,Beşiktaş,Çorum FK;2012-2026;71;d
Alexandre Penetra;Portekiz;CB;Famalicao,AZ Alkmaar,Çorum FK;2020-2026;75;p
Arthur Masuaku;Kongo DC;LB;Olympiakos,West Ham,Beşiktaş,Sunderland,Konyaspor;2013-2026;76;b
Chidozie Awaziem;Nijerya;CB/RB;Porto,Rizespor,Alanyaspor,Nantes,Konyaspor;2015-2026;74;s
Adil Demirbağ|A. Demirbağ;Türkiye;CB;Konyaspor;2017-2026;73;s
Kévin Rodrigues;Portekiz;LB;Real Sociedad,Adana Demirspor,Gaziantep FK,Gençlerbirliği;2013-2026;73;b
Dimitrios Goutas;Yunanistan;CB;Olympiakos,Sivasspor,Gençlerbirliği;2012-2026;73;s
Pedro Pereira|P. Pereira;Portekiz;RB;Sampdoria,Monza,Gençlerbirliği;2015-2026;71;b
Massadio Haïdara;Mali;LB;Newcastle,Lens,Kocaelispor;2010-2026;74;d
Luis Pérez|L. Pérez;İspanya;RB;Valladolid,Gaziantep FK;2014-2026;72;b
Cláudio Winck;Brezilya;RB;Internacional,Maritimo,Kasımpaşa;2013-2026;73;b
Malcom Bokélé;Kamerun;CB;Bordeaux,Göztepe;2018-2026;72;h
Logi Tómasson;İzlanda;LB;Samsunspor;2017-2026;73;b
Jawad El Yamiq|El Yamiq;Fas;CB;Genoa,Valladolid,Zaragoza,Eyüpspor;2012-2026;71;s`,
O:`N'Golo Kanté|Kanté;Fransa;DM/CM;Leicester,Chelsea,Fenerbahçe;2011-2026;85;d
Mattéo Guendouzi|Guendouzi;Fransa;CM/DM;Arsenal,Marsilya,Lazio,Fenerbahçe;2016-2026;84;b
Marco Asensio|Asensio;İspanya;AM/RW;Real Madrid,PSG,Aston Villa,Fenerbahçe;2013-2026;85;y
İsmail Yüksek|İ. Yüksek;Türkiye;DM/CM;Adana Demirspor,Fenerbahçe;2018-2026;80;d
İrfan Can Kahveci|İrfan Can;Türkiye;RM/AM;Gençlerbirliği,Başakşehir,Fenerbahçe;2012-2026;78;y
Oğuz Aydın|O. Aydın;Türkiye;LM/RM;Karacabey,Alanyaspor,Fenerbahçe;2019-2026;77;k
Dorgeles Nene|D. Nene;Mali;RM/RW;Salzburg,Fenerbahçe;2021-2026;77;k
Lucas Torreira|Torreira;Uruguay;DM/CM;Sampdoria,Arsenal,Galatasaray;2014-2026;84;d
Gabriel Sara|Sara;Brezilya;CM;Sao Paulo,Norwich,Galatasaray;2017-2026;83;p
Mario Lemina|Lemina;Gabon;DM/CM;Marsilya,Juventus,Southampton,Galatasaray,Wolves;2012-2026;80;d
Yunus Akgün|Y. Akgün;Türkiye;RM/AM/RW;Galatasaray,Adana Demirspor,Leicester;2018-2026;82;k
İlkay Gündoğan|Gündoğan;Almanya;CM/AM;Dortmund,Man City,Barcelona,Galatasaray;2008-2026;81;p
Lesley Ugochukwu|Ugochukwu;Fransa;DM/CM;Rennes,Chelsea,Burnley,Galatasaray;2021-2026;78;d
Aleksey Batrakov;Rusya;AM/CM;Lokomotiv Moskova,Galatasaray;2023-2026;82;y
Orkun Kökçü|Orkun;Türkiye;CM/AM;Feyenoord,Benfica,Beşiktaş;2018-2026;85;p
Wilfred Ndidi|Ndidi;Nijerya;DM;Genk,Leicester,Beşiktaş;2015-2026;78;d
Salih Özcan|S. Özcan;Türkiye;DM/CM;Köln,Dortmund,Wolfsburg,Beşiktaş;2016-2026;76;d
Fabio Miretti|Miretti;İtalya;CM/AM;Juventus,Genoa,Beşiktaş;2021-2026;77;b
Junior Olaitan|Olaitan;Benin;LM/AM;Grenoble,Göztepe,Beşiktaş;2021-2026;76;k
Milot Rashica|Rashica;Kosova;RM/LM;Werder Bremen,Norwich,Galatasaray,Beşiktaş;2013-2026;77;k
Václav Černý|Černý;Çekya;RM/RW;Ajax,Twente,Wolfsburg,Rangers,Beşiktaş;2015-2026;80;k
Fabinho;Brezilya;DM;Monaco,Liverpool,Al-Ittihad,Trabzonspor;2012-2026;83;d
Ruslan Malinovski;Ukrayna;CM/AM;Genk,Atalanta,Marsilya,Genoa,Trabzonspor;2012-2026;78;p
Ozan Tufan|O. Tufan;Türkiye;CM/DM;Bursaspor,Fenerbahçe,Trabzonspor;2012-2026;76;b
Ernest Muçi|Muçi;Arnavutluk;AM/LM;Legia Varşova,Beşiktaş,Trabzonspor;2018-2026;80;y
Batista Mendy|B. Mendy;Fransa;DM/CB;Nantes,Angers,Trabzonspor,Sevilla;2018-2026;77;d
Tim Jabol-Folcarelli|Folcarelli;Fransa;DM/CM;Reims,Trabzonspor;2019-2026;75;b
Okay Yokuşlu|Okay;Türkiye;DM/CM;Altay,Kayserispor,Trabzonspor,Celta Vigo,West Brom;2010-2026;75;d
Edin Višća|Višća;Bosna-Hersek;RM/RW;Başakşehir,Trabzonspor;2009-2026;76;k
Olivier Kemen|Kemen;Kamerun;DM/CM;Lyon,Kayserispor,Başakşehir;2014-2026;74;b
Abbosbek Fayzullayev;Özbekistan;RM/AM;CSKA Moskova,Başakşehir;2020-2026;75;k
Andreas Skov Olsen|Skov Olsen;Danimarka;RM/RW;Bologna,Club Brugge,Wolfsburg,Başakşehir;2017-2026;76;k
Mohamed Diomandé|M. Diomandé;Fildişi Sahili;DM/CM;Nordsjaelland,Rangers,Çorum FK;2020-2026;75;b
Ylber Ramadani|Ramadani;Arnavutluk;DM/CM;Aberdeen,Lecce,Çorum FK;2014-2026;73;d
Alexandros Kyziridis;Yunanistan;LM/LW;Hearts,Çorum FK;2018-2026;77;k
Elisha Owusu|E. Owusu;Gana;DM;Gent,Auxerre,Erzurumspor;2017-2026;74;d
Miguel Cardoso|M. Cardoso;Portekiz;LM/RM;Kayserispor,Erzurumspor;2012-2026;73;k
Alexandru Maxim|A. Maxim;Romanya;AM/CM;Stuttgart,Mainz,Gaziantep FK,Beşiktaş;2009-2026;76;y
Kacper Kozłowski|Kozłowski;Polonya;CM/AM;Brighton,Vitesse,Gaziantep FK;2019-2026;75;b
Haris Hajradinović;Bosna-Hersek;AM/CM;Osijek,Kasımpaşa;2012-2026;75;p
Gaius Makouta;Kongo;CM/DM;Boavista,Alanyaspor;2016-2026;74;b
Ianis Hagi|I. Hagi;Romanya;AM/RM;Genk,Rangers,Alanyaspor;2014-2026;75;y
Ibrahim Olawoyin|Olawoyin;Nijerya;CM/AM;Rizespor;2017-2026;74;b
Qazim Laçi|Laçi;Arnavutluk;CM;Ajaccio,Sparta Prag,Rizespor;2013-2026;74;b
Enis Bardhi|Bardhi;K. Makedonya;AM/CM;Levante,Trabzonspor,Konyaspor;2013-2026;75;y
Rayan Raveloson|Raveloson;Madagaskar;DM/CM;Troyes,Auxerre,Young Boys,Amedspor;2016-2026;74;b
Elliot Watt|E. Watt;İskoçya;CM;Bradford,Motherwell,Samsunspor;2018-2026;74;p
Abdelhamid Sabiri|Sabiri;Fas;AM/CM;Sampdoria,Fiorentina,Eyüpspor;2017-2026;74;y
Salih Uçan|S. Uçan;Türkiye;CM;Fenerbahçe,Roma,Alanyaspor,Beşiktaş,Gençlerbirliği;2011-2026;72;p
Novatus Miroshi|Miroshi;Tanzanya;DM/LB;Şahtar Donetsk,Göztepe;2019-2026;73;d`,
F:`Victor Osimhen;Nijerya;ST;Lille,Napoli,Galatasaray;2017-2026;90;h
Rafael Leão|Leão;Portekiz;LW;Lille,Milan,Galatasaray;2017-2026;87;k
Barış Alper Yılmaz|Barış Alper;Türkiye;LW/RW/ST;Ankara Keçiörengücü,Galatasaray;2019-2026;84;h
Leroy Sané|Sané;Almanya;RW/LW;Schalke,Man City,Bayern Münih,Galatasaray;2014-2026;84;k
Deniz Gül|D. Gül;Türkiye;ST;Hammarby,Porto,Galatasaray;2022-2026;76;p
Kerem Aktürkoğlu|Kerem;Türkiye;LW/LM;Galatasaray,Benfica,Fenerbahçe;2020-2026;83;k
Mason Greenwood|Greenwood;Jamaika;RW/ST;Man United,Getafe,Marsilya,Fenerbahçe;2018-2026;87;h
Romelu Lukaku|Lukaku;Belçika;ST;Chelsea,Everton,Man United,Inter,Roma,Napoli,Fenerbahçe;2009-2026;83;p
Vedat Muriqi|Muriqi;Kosova;ST;Rizespor,Fenerbahçe,Lazio,Mallorca;2013-2026;84;p
Leandro Trossard|Trossard;Belçika;LW/AM;Genk,Brighton,Arsenal,Beşiktaş;2012-2026;86;t
Dušan Vlahović|Vlahović;Sırbistan;ST;Fiorentina,Juventus,Beşiktaş;2015-2026;85;p
Oh Hyeon-gyu|Oh;G. Kore;ST;Celtic,Genk,Beşiktaş;2019-2026;78;g
Ernest Poku|Poku;Hollanda;RW/LW;AZ Alkmaar,Leverkusen,Beşiktaş;2021-2026;78;k
Semih Kılıçsoy|S. Kılıçsoy;Türkiye;ST/LW;Beşiktaş,Cagliari;2022-2026;76;g
Mohamed Salah|Salah;Mısır;RW;Roma,Liverpool,Trabzonspor;2010-2026;90;h
Paul Onuachu|Onuachu;Nijerya;ST;Midtjylland,Genk,Southampton,Trabzonspor;2012-2026;82;p
Franculino Djú|Franculino;Gine-Bissau;ST;Midtjylland,Trabzonspor;2021-2026;79;h
Aral Şimşir|A. Şimşir;Türkiye;LW;Midtjylland,Trabzonspor;2020-2026;78;k
Noah Saviolo|Saviolo;Belçika;LW/RW;Vitoria Guimaraes,Trabzonspor;2022-2026;75;k
Umut Nayir|U. Nayir;Türkiye;ST;Beşiktaş,Ümraniyespor,Fenerbahçe,Konyaspor,Trabzonspor;2011-2026;71;p
Eldor Şomurodov|Şomurodov;Özbekistan;ST;Genoa,Roma,Cagliari,Başakşehir;2014-2026;81;p
Davie Selke|Selke;Almanya;ST;Werder Bremen,RB Leipzig,Hamburg,Başakşehir;2013-2026;75;p
Yusuf Sarı|Y. Sarı;Türkiye;RW/LW;Marsilya,Trabzonspor,Adana Demirspor,Başakşehir;2016-2026;75;k
Umut Bozok|U. Bozok;Türkiye;ST;Kasımpaşa,Trabzonspor,Eyüpspor,Başakşehir;2015-2026;72;g
Cengiz Ünder|Cengiz;Türkiye;RW;Altınordu,Başakşehir,Roma,Marsilya,Fenerbahçe,Çorum FK;2014-2026;77;k
Jesús Ramírez|J. Ramírez;Venezuela;ST;Nacional,Çorum FK;2017-2026;76;g
Youssoufa Moukoko|Moukoko;Almanya;ST;Dortmund,Nice,Kopenhag,Çorum FK;2020-2026;74;h
Bruno Petković|Petković;Hırvatistan;ST;Bologna,Dinamo Zagreb,Kocaelispor;2012-2026;77;p
Dan Agyei|D. Agyei;Gana;RW/ST;Burnley,Leyton Orient,Kocaelispor;2015-2026;72;k
Marius Mouandilmadji|Marius;Çad;ST;Porto,Seraing,Samsunspor;2017-2026;75;p
Elayis Tavşan|E. Tavşan;Türkiye;RW;NEC,Verona,Samsunspor;2019-2026;73;k
Gyrano Kerk|G. Kerk;Hollanda;RW/ST;Utrecht,Lokomotiv Moskova,Antwerp,Erzurumspor;2014-2026;75;k
Eren Tozlu|E. Tozlu;Türkiye;ST;Giresunspor,Yeni Malatyaspor,Erzurumspor;2009-2026;72;g
Enis Destan|E. Destan;Türkiye;ST;Altınordu,Trabzonspor,Konyaspor;2018-2026;72;p
Mostafa Mohamed|M. Mohamed;Mısır;ST;Zamalek,Galatasaray,Nantes,Konyaspor;2016-2026;75;p
Jackson Muleka|Muleka;Kongo DC;ST;Standard Liege,Kasımpaşa,Beşiktaş,Konyaspor;2018-2026;73;g
Jean-Luc Dompé|Dompé;Fransa;LW;Amiens,Hamburg,Konyaspor;2014-2026;75;k
Gift Orban|G. Orban;Nijerya;ST;Gent,Lyon,Hoffenheim,Amedspor;2021-2026;76;h
Mbaye Diagne|M. Diagne;Senegal;ST;Kasımpaşa,Galatasaray,Karagümrük,Amedspor;2013-2026;75;p
Yira Sor|Y. Sor;Nijerya;LW/ST;Slavia Prag,Genk,Amedspor;2020-2026;74;k
Iván Cédric|I. Cédric;Kamerun;ST;Clermont,Alanyaspor;2020-2026;74;h
Hwang Ui-jo|Hwang;G. Kore;ST/AM;Bordeaux,Nottingham Forest,Alanyaspor;2013-2026;74;g
Adrian Benedyczak|Benedyczak;Polonya;ST/LW;Parma,Kasımpaşa;2018-2026;75;g
Juan Silva|Juan;Brezilya;ST;Southampton,Göztepe;2020-2026;76;h
Sinclair Armstrong|S. Armstrong;İrlanda;ST;QPR,Bristol City,Göztepe;2021-2026;71;h
Sékou Koïta|S. Koïta;Mali;ST/LW;Salzburg,CSKA Moskova,Gençlerbirliği;2017-2026;75;h
Tiago Gouveia|T. Gouveia;Portekiz;RW/LW;Benfica,Nice,Gençlerbirliği;2020-2026;76;k
Ali Sowe|A. Sowe;Gambiya;ST;CSKA Sofya,Ankaragücü,Rizespor;2012-2026;74;p
Ahmed Kutucu|A. Kutucu;Türkiye;LW/ST;Schalke,Başakşehir,Eyüpspor,Galatasaray,Rizespor;2018-2026;73;h
Halil Dervişoğlu|H. Dervişoğlu;Türkiye;ST;Brentford,Galatasaray,Hatayspor,Gaziantep FK;2016-2026;73;h`};
// Ekoller: hoca başına plan şablonu. w: aranan özellikler, m: takım çarpanları, k: hazır taktik
const SCH={
poss:{w:{K:{3:1},D:{2:1},O:{2:2,3:1},F:{3:1,2:1}},m:{poss:.3,att:1.03,open:1.08},k:'tiki'},
gegen:{w:{K:{3:1},D:{0:1,5:1},O:{5:1,0:1},F:{0:2,5:1}},m:{att:1.24,def:.87,tire:1.14},k:'gegen'},
counter:{w:{K:{4:1},D:{4:1,5:1},O:{4:1,5:1},F:{0:1,1:1}},m:{poss:-.14,def:.88,counter:.16},k:'kontra'},
lock:{w:{K:{4:1},D:{4:2,5:1},O:{4:1,0:1},F:{0:1,1:1}},m:{poss:-.2,def:.78,att:.96,counter:.12},k:'duvar'},
wing:{w:{K:{5:1},D:{0:1,5:1},O:{0:1,2:1},F:{0:1,1:1}},m:{att:1.24,def:.93,set:1.2},k:'kanat'},
star:{w:{K:{5:1},D:{4:1},O:{2:1,3:1},F:{1:1,3:1}},m:{chem:.5,star:1.6,att:1.05},k:'denge'},
disc:{w:{K:{4:1},D:{4:1,5:1},O:{4:1,5:1},F:{1:1,5:1}},m:{def:.83,att:1.06,foul:.7,set:1.4},k:'blok'},
bal:{w:{K:{0:1},D:{4:1},O:{5:1,2:1},F:{1:1,3:1}},m:{att:1.06,def:.94,bench:2},k:'denge'},
attack:{w:{K:{3:1},D:{2:1,3:1},O:{2:1,3:1},F:{3:1,1:1}},m:{att:1.19,poss:.08,open:1.09},k:'samba'},
direct:{w:{K:{5:1},D:{4:1,5:1},O:{5:1,2:1},F:{5:1,1:1}},m:{att:1.12,def:.93,set:1.4,poss:-.05},k:'direkt'},
fight:{w:{K:{5:1},D:{5:1,4:1},O:{5:1,4:1},F:{5:1,1:1}},m:{under:1.22,def:.88,att:1.1,late:.25},k:'gegen'}};
const xc=s=>s.split('\n').map(l=>{const [n,s,nat,cl,f,sch,plan,d]=l.split(';');const q=SCH[sch];return{n,s:s||n.split(' ').pop(),nat,cl:cl.split(','),f:f.split(','),plan,d,w:q.w,m:q.m,k:q.k}});
const CK=['kanat','tiki','tiki','kontra','denge','samba','gegen','gegen','duvar','gegen','direkt','blok','denge','samba','tiki'];C.forEach((c,i)=>c.k=CK[i]);
const CWX=xc(`Giovanni Trapattoni;;İtalya;Milan,Juventus,Inter,Bayern Münih,Benfica;4-4-2,5-3-2;lock;Önce gol yeme;Kompakt savunma ve sabır. 1-0 onun için sanat eseridir.
Ottmar Hitzfeld;;Almanya;Dortmund,Bayern Münih;3-5-2,4-4-2;bal;Akılcı rotasyon;Her mevkide denge arar, yedekler oyuna hazır girer.
Bob Paisley;;İngiltere;Liverpool;4-4-2;poss;Pas ver, hareket et;Sabırlı paslaşmayla rakibi yorar, topu geri vermez.
Bill Shankly;;İskoçya;Liverpool;4-4-2,4-3-3;fight;Tribünle birlikte savaş;Güçlü rakibe karşı motivasyon patlar.
Matt Busby;;İskoçya;Man United;4-3-3,4-4-2;attack;Gençlere güven, hücum et;Yetenekli hücumcular onun elinde parlar.
Zinedine Zidane;Zidane (TD);Fransa;Real Madrid,Juventus,Bordeaux;4-3-3,4-3-1-2;star;Büyük maç soğukkanlılığı;Yıldızları mutlu eder, en iyi üç oyuncu ekstra güç alır.
Diego Simeone;;Arjantin;Atletico Madrid,Inter,Lazio;4-4-2;lock;Dişini sık, maçtan maça;Dar blok ve sert mücadele. Rakibe nefes aldırmaz.
Marcelo Bielsa;;Arjantin;Newell's,Athletic Bilbao,Marsilya,Leeds;3-4-3,4-3-3;gegen;Adam adama delilik;Tüm sahada pres. Seyri harika, bacaklar için ölümcül.
Jupp Heynckes;;Almanya;Mönchengladbach,Bayern Münih,Real Madrid,Athletic Bilbao;4-2-3-1;bal;Güç ve denge;Presle top kapar, dengeyi bozmadan hücum eder.
Louis van Gaal;Van Gaal;Hollanda;Ajax,Barcelona,AZ Alkmaar,Bayern Münih,Man United;4-3-3,3-4-3;poss;Felsefe;Herkesin yeri belli, top hep bizde.
Guus Hiddink;;Hollanda;PSV,Real Madrid,Chelsea,Fenerbahçe;4-3-3,4-2-3-1;fight;Küçük takımdan dev yarat;Zayıf görünen takımıyla devleri devirir.
Mário Zagallo;Zagallo;Brezilya;Botafogo,Flamengo;4-3-3,4-2-3-1;star;Beş tane 10 numara;Yetenekleri aynı takıma sığdırmanın ustası.
Telê Santana;Telê;Brezilya;Fluminense,Atletico Mineiro,Sao Paulo;4-2-3-1,4-3-1-2;attack;Güzel oyun;Kazanmak kadar güzel oynamak da önemli. Arkada boşluk kalır.
Carlos Bilardo;;Arjantin;Estudiantes,Sevilla;3-5-2;counter;Kazanmak her şeydir;Kapan, topu yıldıza ver, sonucu al.
César Luis Menotti;Menotti;Arjantin;Barcelona,Boca Juniors,Atletico Madrid;4-3-3;attack;Hücum romantizmi;Teknik oyuncular özgür, savunma biraz açık.
Luiz Felipe Scolari;Scolari;Brezilya;Gremio,Palmeiras,Chelsea;3-4-3,4-2-3-1;disc;Scolari ailesi;Kenetlenmiş takım, sağlam savunma, duran top tehdidi.
Nereo Rocco;;İtalya;Milan,Torino;5-3-2;lock;Catenaccio'nun babası;Süpürücü arkada bekler, kapı kapalıdır.
Béla Guttmann;Guttmann;Macaristan;Benfica,Porto,Milan,Sao Paulo;4-2-3-1,3-4-3;attack;Dört yersek beş atarız;Hücumda sınır yok.
Ernst Happel;;Avusturya;Feyenoord,Hamburg,Club Brugge;4-3-3,4-4-2;gegen;Sert pres ve ofsayt tuzağı;Yüksek tempo ve yüksek hat.
Jock Stein;;İskoçya;Celtic;4-4-2,4-3-3;wing;Kanatlardan akın;Hızlı kanatlar ve bitmeyen koşular.
Luis Enrique;L. Enrique;İspanya;Barcelona,Roma,PSG,Celta Vigo;4-3-3;poss;Topla birlikte pres;Topu ister, kaybedince hemen geri alır.
Antonio Conte;;İtalya;Juventus,Chelsea,Inter,Tottenham,Napoli;3-5-2,3-4-3;disc;Askeri düzen;Ezberlenmiş hareketler, disiplinli savunma.
Miguel Muñoz;Muñoz;İspanya;Real Madrid,Sevilla;4-3-3;wing;Hızlı kanat, erken gol;Kanatlardan gelen tehlike hiç bitmez.
Enzo Bearzot;;İtalya;Torino;4-3-1-2,5-3-2;counter;Sus, savun, vur;Sıkı markaj, ani kontra.
Fatih Terim;;Türkiye;Galatasaray,Fiorentina,Milan;4-4-2,4-2-3-1;gegen;Korkma, bas;Cesur ön alan presi ve bitmeyen inanç.`);
const CT=xc(`Fatih Terim;;Türkiye;Galatasaray,Ankaragücü,Göztepe;4-4-2,4-2-3-1;gegen;Korkma, bas;Cesur ön alan presi. UEFA Kupası'nı getiren ruh.
Şenol Güneş;;Türkiye;Trabzonspor,Beşiktaş,Bursaspor,Antalyaspor;4-2-3-1;poss;Hoş paslar, hızlı bitiriş;Kısa pas ve hareketle rakibi açar.
Mustafa Denizli;;Türkiye;Galatasaray,Fenerbahçe,Beşiktaş,Altay;4-4-2,4-3-1-2;attack;Üç büyükle üç şampiyonluk;Hücumcu diziliş, yıldızlara özgürlük.
Mircea Lucescu;;Romanya;Galatasaray,Beşiktaş;4-2-3-1,4-4-2;star;Kurt tilki;Yıldızları doğru yerde kullanır, takım kimyası artar.
Christoph Daum;;Almanya;Beşiktaş,Fenerbahçe,Bursaspor;4-2-3-1,4-4-2;fight;Ateşli motivasyon;Soyunma odası konuşmasıyla güçlü rakibi devirir.
Jupp Derwall;;Almanya;Galatasaray;4-4-2,3-5-2;bal;Türk futbolunda devrim;Modern antrenman, dengeli takım.
Gordon Milne;G. Milne;İngiltere;Beşiktaş,Bursaspor,Trabzonspor;4-4-2;wing;Metin, Ali, Feyyaz;Kanattan orta, içeride bitiriş. Namağlup şampiyonluk.
Ahmet Suat Özyazıcı;A. Suat;Türkiye;Trabzonspor;4-3-3,4-4-2;disc;Karadeniz fırtınası;Az gol yiyen, disiplinli, kenetlenmiş takım.
Okan Buruk;;Türkiye;Galatasaray,Başakşehir,Gaziantepspor,Rizespor;4-2-3-1;gegen;Yüksek hat, bitmeyen baskı;Rakibi kendi sahasına hapseder.
Aykut Kocaman;;Türkiye;Fenerbahçe,Konyaspor,Başakşehir,Trabzonspor,Ankaraspor;4-2-3-1,4-3-3;disc;Temkinli kontrol;Alan savunması ve sabır.
Ersun Yanal;;Türkiye;Fenerbahçe,Gençlerbirliği,Trabzonspor,Antalyaspor;4-3-3,4-2-3-1;gegen;Koşan takım;Yüksek tempo ve bol koşu. Son bölümde bacaklar ağırlaşır.
Abdullah Avcı;;Türkiye;Başakşehir,Beşiktaş,Trabzonspor;4-3-3,4-2-3-1;bal;Yerleşim planı;Doğru yerde dur, doğru anda çık.
Sergen Yalçın;Sergen (TD);Türkiye;Beşiktaş,Gaziantepspor,Alanyaspor,Antalyaspor;4-2-3-1,4-3-3;attack;Serbest oyna, golünü at;Hücumculara sınırsız özgürlük.
Ertuğrul Sağlam;E. Sağlam;Türkiye;Bursaspor,Beşiktaş,Kayserispor,Samsunspor;4-2-3-1,4-4-2;fight;Timsah inadı;Anadolu'dan şampiyon çıkaran inanç.
Özkan Sümer;;Türkiye;Trabzonspor,Galatasaray;4-4-2;lock;Kapıyı kilitle;Sağlam savunma üstüne kurulu şampiyonluklar.
Carlos Alberto Parreira;Parreira;Brezilya;Fenerbahçe;4-3-1-2,4-4-2;counter;Sakin güç;Rakibin hatasını bekler, affetmez.
Didi;Didi (TD);Brezilya;Fenerbahçe;4-3-3,4-2-3-1;poss;Samba dersleri;Top ayakta, zarif paslar.
Todor Veselinović;;Sırbistan;Fenerbahçe;4-3-3,4-4-2;attack;103 gollü sezon;Durmadan hücum. Kaç yediğine bakma, kaç attığına bak.
Brian Birch;;İngiltere;Galatasaray;4-4-2;direct;Kondisyon ve direkt oyun;Üst üste üç şampiyonluk getiren fizik gücü.
Gündüz Kılıç;Baba Gündüz;Türkiye;Galatasaray,Beşiktaş,Fenerbahçe;4-2-3-1,4-3-3;star;Baba şefkati;Yıldızları tek yürek yapar, en iyi üç oyuncu coşar.
Vincenzo Italiano;Italiano;İtalya;Beşiktaş,Fiorentina,Bologna,Spezia;4-3-3,4-2-3-1;gegen;Yüksek hat, cesur pres;Önde basar, topu hemen geri ister.
İsmail Kartal;İ. Kartal;Türkiye;Fenerbahçe,Ankaragücü,Konyaspor,Rizespor,Sivasspor;4-2-3-1,4-3-3;attack;99 puan, 99 gol;Durmadan hücum, bol gol. Arkada biraz boşluk kalır.
Domenico Tedesco;;İtalya;Fenerbahçe,Schalke,RB Leipzig,Spartak Moskova;3-5-2,4-2-3-1;bal;Defterli hoca;Rakibe göre plan yapar, takımı dengede tutar.
Slaven Bilić;;Hırvatistan;Beşiktaş,West Ham,Hajduk Split,Everton,Lokomotiv Moskova;4-2-3-1,4-4-2;fight;Rock yıldızı;Yürekle oynatır, güçlü rakibe karşı coşar.
Zico;Zico (TD);Brezilya;Fenerbahçe,Flamengo,Udinese,CSKA Moskova,Olympiakos;4-3-1-2,4-4-2;star;Avrupa'da çeyrek final;Yıldızlara güvenir, en iyi üç oyuncu coşar.
Yılmaz Vural;;Türkiye;Kasımpaşa,Antalyaspor,Konyaspor,Bursaspor,Elazığspor;4-4-2,4-2-3-1;fight;Kulübede tek kişilik şov;Kenarda yerinde durmaz, küçük takımı deve çevirir.
Tolunay Kafkas;;Türkiye;Kayserispor,Gaziantepspor,Trabzonspor,Karabükspor;4-2-3-1,4-3-3;disc;Kupa canavarı;Sıkı savunma, az hata, duran topta tehlike.
John Toshack;;Galler;Beşiktaş,Real Madrid,Real Sociedad,Swansea,Sporting,Liverpool;5-3-2,3-5-2;direct;Üç stoper, uzun top;Güçlü forvetleri erkenden topla buluşturur.
Igor Tudor;;Hırvatistan;Galatasaray,Karabükspor,Juventus,Lazio,Marsilya,Udinese,Verona,Hajduk Split;3-4-3,3-5-2;gegen;Adam adama pres;Sahanın her yerinde ikili mücadele, yüksek tempo.
Jorge Jesus;J. Jesus;Portekiz;Fenerbahçe,Benfica,Sporting,Flamengo;4-4-2,3-5-2;attack;Hepiniz hücuma;Çift forvet, yüksek hat. Çok atar, arkada açık verir.
José Mourinho;;Portekiz;Fenerbahçe,Porto,Chelsea,Inter,Real Madrid,Man United,Roma;4-2-3-1,3-5-2;counter;Özel biri;Kapanır, rakibin hatasını kontrayla cezalandırır.
Eric Gerets;;Belçika;Galatasaray,Marsilya,PSV;4-4-2,4-2-3-1;wing;Aslan yürekli hücum;Kanatlardan bindirir, son dakikaya kadar bırakmaz.
Graeme Souness;;İskoçya;Galatasaray,Liverpool,Rangers,Blackburn;4-4-2;fight;Kadıköy'e bayrak;Sert, inatçı, büyük maçların adamı.
Karl-Heinz Feldkamp;Feldkamp;Almanya;Galatasaray,Beşiktaş,Kaiserslautern;4-4-2,3-5-2;bal;Kalli usulü denge;Gençlere güvenir, yedekler oyuna hazır girer.
Rıza Çalımbay;;Türkiye;Beşiktaş,Sivasspor,Denizlispor,Antalyaspor,Trabzonspor;4-2-3-1,4-4-2;direct;Atom Karınca;Koşan, mücadele eden, dikine oynayan takım.
Samet Aybaba;;Türkiye;Beşiktaş,Trabzonspor,Bursaspor,Gençlerbirliği;4-4-2,4-2-3-1;wing;Gençlere forma;Hızlı kanatlar ve cesur gençler.
Hikmet Karaman;H. Karaman;Türkiye;Rizespor,Kayserispor,Gaziantepspor,Ankaragücü,Bursaspor;4-2-3-1,4-4-2;counter;Kümede tutan adam;Sağlam durur, hızlı çıkar.
Hamza Hamzaoğlu;;Türkiye;Galatasaray,Bursaspor,Akhisarspor;4-2-3-1,4-3-3;star;Dördüncü yıldız;Yıldızları rahat bırakır, takım kimyası artar.
Frank Rijkaard;Rijkaard (TD);Hollanda;Galatasaray,Barcelona,Milan,Ajax;4-3-3;poss;Total futbol;Üç forvet, bol pas, top hep bizde.
Roberto Mancini;Mancini (TD);İtalya;Galatasaray,Inter,Man City,Fiorentina,Lazio,Sampdoria;4-3-1-2,4-2-3-1;disc;Atkılı disiplin;Az gol yer, işini sessizce bitirir.`);
Object.assign(FLAG,{Türkiye:'#e30a17','Sırbistan':'H#c6363c,#0c4076,#fff','İrlanda':'V#169b62,#fff,#ff883e','Fildişi Sahili':'V#f77f00,#fff,#009e60','Mısır':'H#ce1126,#fff,#111','Meksika':'V#006847,#fff,#ce1126','Slovenya':'H#fff,#005da4,#ed1c24','İsviçre':'V#d52b1e,#fff,#d52b1e','Japonya':'V#fff,#bc002d,#fff','Gürcistan':'V#fff,#f00,#fff','Rusya':'H#fff,#0039a6,#d52b1e','Ekvador':'H#fd0,#fd0,#034ea2,#ed1c24','Fas':'#c1272d','Avusturya':'H#ed2939,#fff,#ed2939','Kanada':'V#f00,#fff,#f00','G. Kore':'V#fff,#cd2e3a,#0047a0,#fff','Norveç':'V#ba0c2f,#fff,#00205b,#ba0c2f','Kolombiya':'H#fcd116,#fcd116,#003893,#ce1126','Gana':'H#ce1126,#fcd116,#006b3f','Gine':'V#ce1126,#fcd116,#009460','Nijerya':'V#008751,#fff,#008751','ABD':'H#b22234,#fff,#3c3b6e','Jamaika':'H#009b3a,#fed100,#111','Senegal':'V#00853f,#fdef42,#e31b23','Karadağ':'#c40308','Slovakya':'H#fff,#0b4ea2,#ee1c25','Yunanistan':'H#0d5eaf,#fff,#0d5eaf','Bosna-Hersek':'V#002395,#fecb00,#002395','Kosova':'V#244aa5,#d0a650,#244aa5','Avustralya':'V#00008b,#fff,#f00','Panama':'V#fff,#d21034,#005293','Yeşil Burun Adaları':'H#003893,#fff,#cf2027,#003893','Kongo DC':'V#007fff,#f7d618,#ce1021','Mali':'V#14b53a,#fcd116,#ce1126','İzlanda':'V#02529c,#fff,#dc1e35,#02529c','Gabon':'H#009e60,#fcd116,#3a75c4','Benin':'V#008751,#fcd116,#e8112d','Arnavutluk':'#e41e20','Özbekistan':'H#0099b5,#fff,#1eb53a','Kongo':'V#009543,#fbde4a,#dc241f','K. Makedonya':'V#d20000,#ffe600,#d20000','Madagaskar':'V#fff,#fc3d32,#007e3a','Tanzanya':'H#1eb53a,#fcd116,#00a3dd','Gine-Bissau':'V#ce1126,#fcd116,#009e49','Venezuela':'H#fc0,#00247d,#cf142b','Çad':'V#002664,#fecb00,#c60c30','Gambiya':'H#ce1126,#0c1c8c,#3a7728'});
const mk=(X,id0)=>{const o=[];for(const g of 'KDOF')for(const l of X[g].split('\n')){const [nn,nat,pos,cl,yr,ov,ty]=l.split(';'),[n,s]=nn.split('|');let h=7;for(const c of n)h=(h*31+c.charCodeAt(0))>>>0;
  if(!TYPE[g][ty])throw Error(l);const at=TYPE[g][ty].map(d=>{h=(h*1103515245+12345)>>>0;return Math.max(22,Math.min(98,+ov+d+(h>>>16)%5-2))});
  o.push({id:id0+o.length,g,n,s:s||n.split(' ').pop(),nat,pos:pos.split('/'),cl:cl.split(','),yr:yr.split('-').map(Number),at,o:+ov})}return o};
const ids=a=>a.map((c,id)=>({...c,id}));
// İlk 100 oyuncu ve 15 hocanın sırası eski kayıtlar için korunur
const CATS={
w:{n:'Dünya, tüm zamanlar',d:'Gelmiş geçmiş en iyiler, 40 hoca',P:[...P,...mk(XW,P.length)],C:ids([...C,...CWX])},
wc:{n:'Dünya, güncel',d:'2026-27 sezonunun yıldızları, 40 hoca',P:mk(XWC,0),C:ids([...C,...CWX])},
t:{n:'Süper Lig, tüm zamanlar',d:'Türkiye liginden geçen efsaneler, 40 hoca',P:mk(XT,0),C:ids(CT)},
tc:{n:'Süper Lig, güncel',d:'2026-27 kadroları, 40 hoca',P:mk(XTC,0),C:ids(CT)}};
let CAT='w',ADJ=0;
function usePool(c){if(!CATS[c])c='w';if(CAT===c&&ADJ!==null&&P===CATS[c].P)return;CAT=c;P=CATS[c].P;C=CATS[c].C;ADJ=91.4-P.slice(0,255).reduce((a,p)=>a+p.o,0)/255;roleBase()}
