/* Havuz genişletme. Yeni oyuncular hep SONA eklenir: süren liglerde kadrolar sıra numarasıyla saklandığı için ilk 255'in sırası değişmez. */
const ZTC={K:`Deniz Ertaş|D. Ertaş;Türkiye;GK;Konyaspor;2023-2026;74;a
Ali Emre Yanar|A. E. Yanar;Türkiye;GK;Kasımpaşa;2019-2026;68;a
Mert Bayram|Me. Bayram;Türkiye;GK;Alanyaspor;2023-2026;67;c
Emre Bilgin|E. Bilgin;Türkiye;GK;Beşiktaş,Eyüpspor;2021-2026;67;c
Arda Özçimen|A. Özçimen;Türkiye;GK;Göztepe;2021-2026;67;a`,
D:`Mustafa Yumlu|M. Yumlu;Türkiye;CB;Trabzonspor,Akhisarspor,Erzurumspor;2006-2026;69;s
Orhan Ovacıklı|Ovacıklı;Türkiye;RB;Rizespor,Erzurumspor;2008-2026;69;b
Yakup Kırtay|Y. Kırtay;Türkiye;CB;Erzurumspor;2021-2026;67;s
Guram Giorbelidze|Giorbelidze;Gürcistan;LB;Wolfsberger,Erzurumspor;2015-2026;71;b
Nihad Mujakić|Mujakić;Bosna-Hersek;CB;Kortrijk,Ankaragücü,Partizan,Erzurumspor;2017-2026;71;s
Amar Gërxhaliu|Gërxhaliu;Kosova;CB;Erzurumspor;2021-2026;69;s
Kahraman Demirtaş|K. Demirtaş;Türkiye;CB;Amedspor;2013-2026;68;s
Mehmet Yeşil|M. Yeşil;Türkiye;CB;Amedspor;2017-2026;68;s
Miraç Acer|M. Acer;Türkiye;CB;Amedspor;2018-2026;67;s
Noah Sonko Sundberg|Sonko Sundberg;Gambiya;CB;Östersund,Ludogorets,Göztepe;2014-2026;72;s
Allan Godói|A. Godói;Brezilya;CB;Göztepe;2014-2026;72;s
Taha Altıkardeş|T. Altıkardeş;Türkiye;CB;Göztepe;2021-2026;71;s
Ogün Bayrak|O. Bayrak;Türkiye;RB;Göztepe;2017-2026;70;b
Furkan Bayır|F. Bayır;Türkiye;CB;Göztepe;2019-2026;69;s
Zak Jules|Z. Jules;İskoçya;CB;Exeter,Rotherham,Eyüpspor;2016-2026;70;s
Calegari;Brezilya;RB;Fluminense,LA Galaxy,Eyüpspor;2020-2026;71;b
Talha Ülvan|T. Ülvan;Türkiye;CB;Eyüpspor;2020-2026;69;s
Godfried Frimpong|G. Frimpong;Hollanda;LB;Benfica,Moreirense,Kasımpaşa;2019-2026;71;b
Adem Arous|A. Arous;Tunus;CB;Kasımpaşa;2023-2026;70;s
Kevin Mouanga|K. Mouanga;Kongo;CB;Lausanne,Kasımpaşa;2020-2026;71;s
Ömer Bayram|Öm. Bayram;Türkiye;LB;Kayserispor,Galatasaray,Eyüpspor,Kasımpaşa;2010-2026;70;b
Kamil Çörekçi|K. Çörekçi;Türkiye;RB;Trabzonspor,Hatayspor,Kasımpaşa;2011-2026;69;b
Fatih Aksoy|F. Aksoy;Türkiye;CB;Beşiktaş,Sivasspor,Alanyaspor;2017-2026;71;s
Nuno Lima|N. Lima;Portekiz;CB;Alanyaspor;2020-2026;71;s
Yusuf Özdemir|Y. Özdemir;Türkiye;LB;Alanyaspor;2020-2026;71;b
Rayyan Baniya|R. Baniya;Türkiye;CB;Verona,Karagümrük,Trabzonspor,Konyaspor;2018-2026;72;s
Uğurcan Yazğılı|U. Yazğılı;Türkiye;RB;Konyaspor;2019-2026;71;b
Yhoan Andzouana|Andzouana;Kongo;RB;Monaco,Konyaspor;2015-2026;72;b
Thalisson;Brezilya;CB;Gençlerbirliği;2017-2026;71;s
Žan Žužek|Ž. Žužek;Slovenya;CB;Bari,Gençlerbirliği;2015-2026;71;s
Metehan Baltacı|M. Baltacı;Türkiye;CB;Galatasaray,Eyüpspor,Gençlerbirliği;2021-2026;70;s
Abdurrahim Dursun|A. Dursun;Türkiye;LB;Trabzonspor,Gençlerbirliği;2017-2026;70;b`,
O:`Dia Saba|D. Saba;İsrail;AM/LM;Maccabi Haifa,Sivasspor,Amedspor;2011-2026;73;y
Furkan Soyalp|F. Soyalp;Türkiye;CM;Gaziantep FK,Konyaspor,Amedspor;2014-2026;70;p
Cem Üstündağ|C. Üstündağ;Avusturya;CM;WSG Tirol,Amedspor;2020-2026;70;b
Gökhan Gül|G. Gül;Almanya;DM;Fortuna Düsseldorf,Amedspor;2016-2026;69;d
Rayan Lutin|R. Lutin;Komorlar;AM/LM;Amiens,Amedspor;2021-2026;70;y
Sefa Akgün|S. Akgün;Türkiye;CM;Trabzonspor,Erzurumspor;2018-2026;69;b
Brandon Baiye|B. Baiye;Belçika;DM;Club Brugge,Clermont,Erzurumspor;2018-2026;71;d
Lawrence Agyekum|L. Agyekum;Gana;CM;Salzburg,Cercle Brugge,Erzurumspor;2022-2026;73;b
Alexis Antunes|A. Antunes;İsviçre;AM/CM;Servette,Göztepe;2018-2026;74;y
Tino Anjorin|T. Anjorin;İngiltere;CM/AM;Chelsea,Empoli,Torino,Göztepe;2019-2026;75;b
Efkan Bekiroğlu|E. Bekiroğlu;Türkiye;AM/CM;Alanyaspor,Ankaragücü,Göztepe;2015-2026;72;y
Alex Matos|A. Matos;İngiltere;CM;Chelsea,Sheffield United,Göztepe;2022-2026;71;b
Charles-André Raux-Yao|Raux-Yao;Fransa;DM;Eyüpspor;2020-2026;70;d
Chandrel Massanga|C. Massanga;Kongo;DM;Hatayspor,Eyüpspor;2019-2026;71;d
Taşkın İlter|T. İlter;Azerbaycan;CM;Eyüpspor;2014-2026;69;b
Hamza Akman|H. Akman;Türkiye;CM;Galatasaray,Eyüpspor;2022-2026;69;p
Kerem Demirbay|K. Demirbay;Almanya;CM/AM;Hoffenheim,Leverkusen,Galatasaray,Eyüpspor,Kasımpaşa;2013-2026;75;p
Andri Baldursson|A. Baldursson;İzlanda;DM/CM;Bologna,Elfsborg,Kasımpaşa;2019-2026;72;d
Mortadha Ben Ouanes|Ben Ouanes;Tunus;LM/LB;Kasımpaşa;2015-2026;72;k
İbrahim Kaya|İ. Kaya;Türkiye;CM;Alanyaspor;2020-2026;69;b
Enes Keskin|E. Keskin;Türkiye;CM;Alanyaspor;2020-2026;69;b
İzzet Çelik|İ. Çelik;Türkiye;CM;Alanyaspor;2022-2026;69;p
Emre Demir|Em. Demir;Türkiye;AM;Kayserispor,Fenerbahçe,Alanyaspor;2019-2026;70;y
Marko Jevtović|Jevtović;Sırbistan;DM;Partizan,Gaziantep FK,Konyaspor;2012-2026;72;d
Melih İbrahimoğlu|M. İbrahimoğlu;Türkiye;CM;Rapid Wien,Konyaspor;2018-2026;70;p
Peter Etebo|P. Etebo;Nijerya;CM/DM;Stoke,Getafe,Galatasaray,Watford,Gençlerbirliği;2015-2026;73;b
Franco Tongya|F. Tongya;İtalya;AM/CM;Marsilya,Salernitana,Gençlerbirliği;2020-2026;73;y
Oğulcan Ülgün|O. Ülgün;Türkiye;DM;Konyaspor,Gençlerbirliği;2017-2026;71;d
Rafael Luís|R. Luís;Portekiz;DM;Benfica,Strasbourg,Gençlerbirliği;2023-2026;73;d
Moussa Kyabou|M. Kyabou;Mali;DM;Sheriff Tiraspol,Gençlerbirliği;2017-2026;71;d`,
F:`Martín Rodríguez|M. Rodríguez;Şili;LW/ST;Colo-Colo,Altay,DC United,Erzurumspor;2013-2026;72;k
Mustafa Fettahoğlu|M. Fettahoğlu;Türkiye;ST;Erzurumspor;2019-2026;69;g
Ibrahim Sabra|I. Sabra;Ürdün;ST;Göztepe;2023-2026;70;h
Lenny Pintor|L. Pintor;Fransa;LW/RW;Brest,Lyon,Saint-Étienne,Eyüpspor;2017-2026;71;k
Bilal Boutobba|B. Boutobba;Fransa;RW/LW;Marsilya,Hatayspor,Eyüpspor;2014-2026;71;k
Fousseni Diabaté|F. Diabaté;Mali;LW/RW;Leicester,Trabzonspor,Partizan,Kasımpaşa;2016-2026;72;k
Mamadou Fall|M. Fall;Senegal;RW/LW;Charleroi,Kasımpaşa;2013-2026;71;h
Ali Yavuz Kol|A. Y. Kol;Türkiye;ST;Galatasaray,Kasımpaşa;2019-2026;68;g
Meschack Elia|M. Elia;Kongo DC;RW/ST;Young Boys,Nantes,Alanyaspor;2015-2026;76;h
Diogo Gonçalves|D. Gonçalves;Portekiz;LW/RW;Benfica,Kopenhag,Konyaspor;2016-2026;75;k
Blaž Kramer|B. Kramer;Slovenya;ST;Zürih,Legia Varşova,Konyaspor;2015-2026;73;p
Adama Traoré|Ad. Traoré;Mali;RW/LW;Monaco,Metz,Hull,Ferencvaros,Gençlerbirliği;2013-2026;74;k
Pedro Mendes|Pe. Mendes;Portekiz;ST;Sporting,Ascoli,Gençlerbirliği;2018-2026;72;p`};
const ZK={K:`Hakan Arıkan|H. Arıkan;Türkiye;GK;Ankaraspor,Beşiktaş,Mersin İdman Yurdu,Kayserispor;2000-2017;85;c
Orkun Uşak|O. Uşak;Türkiye;GK;Kayserispor,Galatasaray,Antalyaspor;1999-2014;82;c
Ufuk Ceylan;Türkiye;GK;Manisaspor,Galatasaray;2005-2015;81;c
Onur Kıvrak|O. Kıvrak;Türkiye;GK;Trabzonspor;2008-2019;91;a`,
D:`İbrahim Toraman|İ. Toraman;Türkiye;CB;Gaziantepspor,Beşiktaş,Sivasspor;1999-2016;89;s
İbrahim Üzülmez|İ. Üzülmez;Türkiye;LB;Gaziantepspor,Beşiktaş;1995-2011;93;b
Tomáš Zápotočný|Zápotočný;Çekya;CB/RB;Beşiktaş,Bursaspor;2008-2010;83;s
Egemen Korkmaz|E. Korkmaz;Türkiye;CB;Bursaspor,Trabzonspor,Beşiktaş,Fenerbahçe;2000-2017;88;s
Arkadiusz Głowacki|Głowacki;Polonya;CB;Trabzonspor;2010-2012;84;s
Hrvoje Čale|H. Čale;Hırvatistan;LB;Trabzonspor;2008-2011;84;b
Ondřej Čelůstka|Čelůstka;Çekya;RB/CB;Trabzonspor,Antalyaspor;2011-2020;84;b
Önder Turacı|Ö. Turacı;Belçika;RB/CB;Fenerbahçe,Kayserispor;2004-2013;86;b
Can Arat;Türkiye;CB;Fenerbahçe,Sivasspor,Başakşehir;2004-2015;81;s
Stjepan Tomas|S. Tomas;Hırvatistan;CB;Fenerbahçe,Galatasaray;2003-2007;86;s
Fábio Bilica|Bilica;Brezilya;CB;Sivasspor,Fenerbahçe,Elazığspor;2008-2013;87;s
Dany Nounkeu|Nounkeu;Kamerun;CB;Gaziantepspor,Galatasaray,Beşiktaş,Bursaspor;2011-2016;84;s
Ante Kulušić|A. Kulušić;Hırvatistan;CB;Gençlerbirliği,Balıkesirspor,Ankaragücü;2011-2021;83;s
Elyasa Süme|E. Süme;Türkiye;CB/RB;Gaziantepspor;2006-2014;80;b
İbrahim Öztürk|İ. Öztürk;Türkiye;CB;Bursaspor;2008-2017;84;s`,
O:`Matías Delgado|M. Delgado;Arjantin;AM;Beşiktaş;2006-2009;89;y
Rodrigo Tello|R. Tello;Şili;LM/LB;Beşiktaş,Eskişehirspor;2007-2013;89;k
Rodrigo Tabata|R. Tabata;Brezilya;AM/CM;Gaziantepspor,Beşiktaş;2008-2010;86;y
Fabian Ernst|F. Ernst;Almanya;DM/CM;Beşiktaş,Kasımpaşa;2009-2014;90;d
Edouard Cissé|E. Cissé;Fransa;DM;Beşiktaş;2007-2009;86;d
Michael Fink|M. Fink;Almanya;DM;Beşiktaş,Samsunspor;2009-2012;82;d
Federico Higuaín|F. Higuaín;Arjantin;AM/ST;Beşiktaş;2007-2008;81;y
Serdar Özkan;Türkiye;RM/LM;Samsunspor,Beşiktaş,Galatasaray,Sivasspor;2004-2017;83;k
Alanzinho;Brezilya;AM/LM;Trabzonspor;2009-2013;88;y
Gustavo Colman|G. Colman;Arjantin;CM;Trabzonspor;2008-2014;89;p
Ceyhun Gülselam|C. Gülselam;Türkiye;DM;Trabzonspor,Galatasaray,Kayserispor;2008-2020;84;d
Adrian Mierzejewski|Mierzejewski;Polonya;AM;Trabzonspor;2011-2014;84;y
Marek Sapara|M. Sapara;Slovakya;CM/AM;Trabzonspor,Gaziantepspor;2010-2014;82;p
Cristian Baroni|Cristian;Brezilya;CM/DM;Fenerbahçe;2009-2014;90;b
Claudio Maldonado|C. Maldonado;Şili;DM;Fenerbahçe;2008-2011;85;d
Josico;İspanya;DM;Fenerbahçe;2008-2009;82;d
Miloš Krasić|M. Krasić;Sırbistan;RM;Fenerbahçe;2012-2014;83;k
Tobias Linderoth|T. Linderoth;İsveç;DM;Galatasaray;2007-2010;83;d
Junichi Inamoto|J. Inamoto;Japonya;CM;Galatasaray;2006-2007;85;b
Lorik Cana|L. Cana;Arnavutluk;DM/CB;Galatasaray;2010-2011;87;d
Yekta Kurtuluş|Y. Kurtuluş;Türkiye;CM;Kasımpaşa,Galatasaray,Sivasspor;2007-2019;84;p
Franco Cángele|F. Cángele;Arjantin;AM/RM;Sakaryaspor,Kayserispor;2006-2013;87;y
Ivan Ergić|I. Ergić;Sırbistan;CM;Bursaspor;2009-2011;89;p
Radosav Petrović|R. Petrović;Sırbistan;DM;Gençlerbirliği;2012-2015;82;d
Cem Can|C. Can;Türkiye;CM;Gençlerbirliği;2006-2013;81;b
Ozan İpek|O. İpek;Türkiye;LM;Bursaspor;2008-2015;85;k
Jimmy Durmaz|J. Durmaz;İsveç;LM/RM;Gençlerbirliği,Galatasaray,Karagümrük;2012-2021;84;k`,
F:`Souleymane Youla|S. Youla;Gine;ST;Gençlerbirliği,Beşiktaş,Eskişehirspor;2003-2010;91;h
Filip Hološko|F. Hološko;Slovakya;ST/RW;Manisaspor,Beşiktaş,Başakşehir,Rizespor;2006-2016;90;h
Bebé|Bebé;Portekiz;RW;Beşiktaş;2011-2012;83;k
Isaac Promise|I. Promise;Nijerya;ST;Gençlerbirliği,Trabzonspor,Manisaspor,Antalyaspor;2005-2014;89;p
Jajá Coelho|Jajá;Brezilya;LW/ST;Trabzonspor,Kayserispor;2010-2013;88;t
Teófilo Gutiérrez|Teo Gutiérrez;Kolombiya;ST;Trabzonspor;2010-2011;87;g
Theofanis Gekas|T. Gekas;Yunanistan;ST;Samsunspor,Akhisarspor,Konyaspor,Eskişehirspor;2012-2017;91;g
Bruno Mezenga|B. Mezenga;Brezilya;ST;Orduspor,Akhisarspor,Eskişehirspor;2010-2016;85;p
Issiar Dia|I. Dia;Senegal;RW/LW;Fenerbahçe;2010-2012;84;k
Henri Bienvenu|H. Bienvenu;Kamerun;ST;Fenerbahçe,Eskişehirspor;2011-2016;84;h
Shabani Nonda|S. Nonda;Kongo DC;ST;Galatasaray;2007-2010;88;h
Bogdan Stancu|B. Stancu;Romanya;ST/LW;Galatasaray,Orduspor,Gençlerbirliği,Bursaspor,Eyüpspor;2011-2022;89;g
Nordin Amrabat|N. Amrabat;Fas;RW/LW;Kayserispor,Galatasaray;2011-2014;87;k
Ariza Makukula|A. Makukula;Portekiz;ST;Kayserispor,Manisaspor;2009-2013;89;p
Fernandão;Brezilya;ST;Bursaspor,Fenerbahçe,Alanyaspor;2014-2021;91;p
Stanislav Šesták|S. Šesták;Slovakya;ST/RW;Ankaragücü,Bursaspor;2010-2015;86;h
Volkan Şen|V. Şen;Türkiye;RW/LW;Bursaspor,Trabzonspor,Fenerbahçe;2005-2019;89;k
Pini Balili|P. Balili;İsrail;ST;Kayserispor,Sivasspor,Antalyaspor;2004-2011;89;g
Olcan Adın|O. Adın;Türkiye;LW/RW;Fenerbahçe,Gaziantepspor,Trabzonspor,Galatasaray;2003-2018;88;k
Ersen Martin|E. Martin;Türkiye;ST;Denizlispor,Trabzonspor,Manisaspor;1998-2012;86;p
Róbert Vittek|R. Vittek;Slovakya;ST;Ankaragücü,Trabzonspor;2010-2012;85;p`};
Object.assign(FLAG,{'Ürdün':'H#111,#fff,#007a3d','Komorlar':'H#ffc61e,#fff,#ce1126,#3a75c4'});
{const N={K:14,D:45,O:45,F:46},last=p=>p.cl[p.cl.length-1];
// k havuzuna listelerdeki yeni isimlerin en yüksek puanlılarını ekler
const ek=(k,ls,max=N)=>{const A=CATS[k].P,s=new Set(A.map(p=>p.n)),kn=new Set(A.map(p=>p.s)),L=[];for(const l of ls)for(const p of l)if(!s.has(p.n)){s.add(p.n);L.push(p)}
  for(const g of 'KDOF')A.push(...L.filter(p=>p.g===g).sort((a,b)=>b.o-a.o).slice(0,max[g]).map((p,i)=>{const c=kn.has(p.s)?p.n[0]+'. '+p.s:p.s;kn.add(c);return{...p,s:c,id:A.length+i}}))};
const w=[...CATS.w.P],wc=[...CATS.wc.P],pl=[...CATS.pl.P],plc=[...CATS.plc.P],cl=[...CATS.cl.P],clc=[...CATS.clc.P],t=[...CATS.t.P],tc=[...CATS.tc.P],ku=[...CATS.kult.P],yk=mk(ZK,0),shift=(p,d)=>({...p,o:p.o+d,at:p.at.map(x=>Math.max(22,Math.min(98,x+d)))});
const EN=new Set(plc.map(last)),UC=new Set(clc.map(last)),all=9e9,A9={K:all,D:all,O:all,F:all};
ek('tc',[mk(ZTC,0)],A9);
ek('kult',[yk],A9);
ek('w',[pl,cl,wc.filter(p=>p.o>=86)]);
ek('wc',[plc,clc]);
const Y=mk(YPL,0),YC=mk(YPLC,0),YL=mk(YCLC,0);
ek('pl',[Y,plc.filter(p=>p.o>=82)]);
ek('plc',[YC,wc.filter(p=>EN.has(last(p)))]);
ek('cl',[Y.filter(p=>p.cl.some(c=>UC.has(c)||c==='Chelsea')),clc.filter(p=>p.o>=84)]);
ek('clc',[wc.filter(p=>UC.has(last(p))),YC.filter(p=>UC.has(last(p))),YL,tc.filter(p=>['Galatasaray','Fenerbahçe'].includes(last(p))).map(p=>shift(p,-2))]);
// Kült puanı efsaneliktir, gerçek güce çevrilir
ek('t',[tc.filter(p=>p.o>=82),[...ku,...yk].map(p=>shift(p,-Math.max(6,Math.round(6+(94-p.o)*.15))))]);
}
