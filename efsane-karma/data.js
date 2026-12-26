// Ad;Kısa;Ülke;Mevkiler;Kulüpler;Kariyer;6 özellik;Genel
// Saha oyuncusu: HIZ ŞUT PAS DRİ SAV FİZ — Kaleci: REF ELL HAV AYK YER LİD
const RAW = {
K:`Lev Yaşin;Yaşin;SSCB;GK;Dinamo Moskova;1950-1970;96 93 94 78 95 95;95
Gianluigi Buffon;Buffon;İtalya;GK;Parma,Juventus,PSG;1995-2023;94 92 91 78 95 95;94
Iker Casillas;Casillas;İspanya;GK;Real Madrid,Porto;1999-2019;96 89 84 76 91 92;92
Manuel Neuer;Neuer;Almanya;GK;Schalke,Bayern Münih;2005-2026;93 90 91 95 92 92;93
Peter Schmeichel;Schmeichel;Danimarka;GK;Bröndby,Man United,Sporting,Aston Villa,Man City;1984-2003;94 90 92 80 91 95;92
Dino Zoff;Zoff;İtalya;GK;Udinese,Napoli,Juventus;1961-1983;91 94 90 74 95 94;92
Gordon Banks;Banks;İngiltere;GK;Leicester,Stoke;1958-1973;95 91 89 72 92 88;91
Edwin van der Sar;Van der Sar;Hollanda;GK;Ajax,Juventus,Fulham,Man United;1990-2011;90 90 92 91 92 90;90
Oliver Kahn;Kahn;Almanya;GK;Karlsruhe,Bayern Münih;1987-2008;94 89 88 74 90 97;91
Petr Čech;Čech;Çekya;GK;Rennes,Chelsea,Arsenal;1999-2019;91 91 92 76 91 89;90`,
D:`Franz Beckenbauer;Beckenbauer;Almanya;CB/DM;Bayern Münih,Hamburg,Cosmos;1964-1983;84 78 93 89 95 86;96
Paolo Maldini;Maldini;İtalya;LB/CB;Milan;1984-2009;86 58 84 82 96 88;95
Franco Baresi;Baresi;İtalya;CB;Milan;1977-1997;80 55 85 78 96 83;94
Bobby Moore;Moore;İngiltere;CB;West Ham,Fulham;1958-1978;72 55 86 74 95 84;92
Daniel Passarella;Passarella;Arjantin;CB;River Plate,Fiorentina,Inter;1973-1989;78 82 83 76 91 88;91
Elías Figueroa;Figueroa;Şili;CB;Penarol,Internacional;1964-1982;77 62 82 78 93 89;91
Gaetano Scirea;Scirea;İtalya;CB;Atalanta,Juventus;1972-1988;79 62 86 80 93 80;91
Alessandro Nesta;Nesta;İtalya;CB;Lazio,Milan;1993-2014;83 45 78 76 95 86;92
Fabio Cannavaro;Cannavaro;İtalya;CB;Napoli,Parma,Inter,Juventus,Real Madrid;1992-2011;84 46 70 72 95 88;91
Sergio Ramos;Ramos;İspanya;CB/RB;Sevilla,Real Madrid,PSG;2003-2025;81 78 82 77 91 89;91
Carles Puyol;Puyol;İspanya;CB/RB;Barcelona;1999-2014;79 45 73 68 93 91;90
Ronald Koeman;Koeman;Hollanda;CB/DM;Groningen,Ajax,PSV,Barcelona,Feyenoord;1980-1997;68 90 92 77 86 82;90
Matthias Sammer;Sammer;Almanya;CB/DM;Dinamo Dresden,Stuttgart,Inter,Dortmund;1985-1998;82 74 86 82 90 85;89
Virgil van Dijk;Van Dijk;Hollanda;CB;Groningen,Celtic,Southampton,Liverpool;2011-2026;83 60 80 73 93 92;91
Marcel Desailly;Desailly;Fransa;CB/DM;Nantes,Marsilya,Milan,Chelsea;1986-2006;79 52 75 72 92 94;90
Lilian Thuram;Thuram;Fransa;RB/CB;Monaco,Parma,Juventus,Barcelona;1991-2008;86 50 74 77 92 91;90
Fernando Hierro;Hierro;İspanya;CB/DM;Valladolid,Real Madrid,Bolton;1987-2005;70 82 88 76 88 86;89
Thiago Silva;T. Silva;Brezilya;CB;Fluminense,Milan,PSG,Chelsea;2004-2026;75 52 81 75 91 82;89
Roberto Carlos;R. Carlos;Brezilya;LB;Palmeiras,Inter,Real Madrid,Fenerbahçe,Corinthians;1991-2015;95 88 85 86 83 88;92
Giacinto Facchetti;Facchetti;İtalya;LB/CB;Inter;1960-1978;89 76 80 80 91 88;91
Marcelo;Marcelo;Brezilya;LB;Fluminense,Real Madrid,Olympiakos;2005-2025;83 74 87 91 79 77;88
Nilton Santos;N. Santos;Brezilya;LB/CB;Botafogo;1948-1964;83 66 86 86 92 82;92
Paul Breitner;Breitner;Almanya;LB/CM;Bayern Münih,Real Madrid;1970-1983;84 84 87 85 86 86;90
Ruud Krol;Krol;Hollanda;LB/CB;Ajax,Napoli;1968-1986;84 70 87 81 90 84;90
Philipp Lahm;Lahm;Almanya;RB/LB/DM;Bayern Münih,Stuttgart;2002-2017;85 60 89 86 91 72;92
Cafu;Cafu;Brezilya;RB/RM;Sao Paulo,Palmeiras,Roma,Milan;1989-2008;92 64 84 85 87 91;93
Carlos Alberto;C. Alberto;Brezilya;RB;Fluminense,Santos,Flamengo,Cosmos;1962-1982;87 80 88 85 89 86;93
Dani Alves;D. Alves;Brezilya;RB/RM;Sevilla,Barcelona,Juventus,PSG,Sao Paulo;2001-2022;88 74 89 87 82 78;90
Djalma Santos;Dj. Santos;Brezilya;RB;Palmeiras;1948-1970;86 60 82 82 92 87;91
Javier Zanetti;Zanetti;Arjantin;RB/DM/LB;Banfield,Inter;1992-2014;88 64 82 86 87 93;90`,
O:`Diego Maradona;Maradona;Arjantin;AM/ST;Boca Juniors,Barcelona,Napoli,Sevilla;1976-1997;91 92 95 99 40 78;98
Zinedine Zidane;Zidane;Fransa;AM/CM;Bordeaux,Juventus,Real Madrid;1989-2006;81 87 96 97 66 86;96
Michel Platini;Platini;Fransa;AM/CM;Nancy,Saint-Etienne,Juventus;1972-1987;82 93 96 91 56 74;95
Xavi;Xavi;İspanya;CM/DM;Barcelona;1998-2019;74 76 98 92 70 68;95
Andrés Iniesta;Iniesta;İspanya;CM/AM/LM;Barcelona;2002-2024;80 76 95 96 64 66;94
Lothar Matthäus;Matthäus;Almanya;CM/DM/CB;Mönchengladbach,Bayern Münih,Inter;1979-2000;90 90 91 87 90 92;95
Luka Modrić;Modrić;Hırvatistan;CM/AM;Dinamo Zagreb,Tottenham,Real Madrid,Milan;2003-2026;78 79 94 93 74 70;93
Andrea Pirlo;Pirlo;İtalya;DM/CM;Brescia,Inter,Milan,Juventus;1995-2017;66 80 97 90 66 68;92
Ruud Gullit;Gullit;Hollanda;AM/CM/ST/RM;Feyenoord,PSV,Milan,Sampdoria,Chelsea;1979-1998;88 90 90 90 80 94;94
Frank Rijkaard;Rijkaard;Hollanda;DM/CB/CM;Ajax,Zaragoza,Milan;1980-1995;82 76 86 83 91 91;92
Zico;Zico;Brezilya;AM/ST;Flamengo,Udinese;1971-1994;86 94 94 95 42 72;95
Didi;Didi;Brezilya;CM/AM;Fluminense,Botafogo,Real Madrid;1946-1966;76 85 95 91 70 76;92
Paulo Roberto Falcão;Falcão;Brezilya;CM/DM;Internacional,Roma,Sao Paulo;1973-1986;80 82 92 90 80 81;92
Sócrates;Sócrates;Brezilya;CM/AM;Corinthians,Fiorentina,Flamengo,Santos;1974-1989;70 86 93 89 64 80;91
Steven Gerrard;Gerrard;İngiltere;CM/AM/DM/RM;Liverpool,LA Galaxy;1998-2016;82 90 91 84 80 88;91
Frank Lampard;Lampard;İngiltere;CM/AM;West Ham,Chelsea,Man City;1995-2016;76 90 89 82 72 82;90
Claude Makélélé;Makélélé;Fransa;DM;Nantes,Marsilya,Celta Vigo,Real Madrid,Chelsea,PSG;1991-2011;80 48 80 77 91 88;89
Sergio Busquets;Busquets;İspanya;DM;Barcelona,Inter Miami;2008-2025;58 60 91 86 88 76;90
Patrick Vieira;Vieira;Fransa;DM/CM;Milan,Arsenal,Juventus,Inter,Man City;1993-2011;83 74 84 83 88 93;91
Pavel Nedvěd;Nedvěd;Çekya;LM/AM;Sparta Prag,Lazio,Juventus;1991-2009;88 89 87 88 66 88;91
Luís Figo;Figo;Portekiz;RM/RW;Sporting,Barcelona,Real Madrid,Inter;1989-2009;88 84 90 94 48 78;92
David Beckham;Beckham;İngiltere;RM/CM;Man United,Real Madrid,LA Galaxy,Milan,PSG;1992-2013;75 86 95 82 62 78;89
Toni Kroos;Kroos;Almanya;CM/DM;Bayern Münih,Leverkusen,Real Madrid;2007-2024;62 83 96 83 71 70;91
Kaká;Kaká;Brezilya;AM/CM;Sao Paulo,Milan,Real Madrid;2001-2017;91 88 88 92 44 75;91
Michael Laudrup;Laudrup;Danimarka;AM/LM;Bröndby,Lazio,Juventus,Barcelona,Real Madrid,Ajax;1981-1998;86 82 95 95 42 68;92
Gheorghe Hagi;Hagi;Romanya;AM/LM;Steaua Bükreş,Real Madrid,Brescia,Barcelona,Galatasaray;1982-2001;84 90 92 94 42 70;91
Kevin De Bruyne;De Bruyne;Belçika;AM/CM/RM;Genk,Chelsea,Wolfsburg,Man City,Napoli;2008-2026;76 88 96 87 62 77;91
Johan Neeskens;Neeskens;Hollanda;CM/DM;Ajax,Barcelona,Cosmos;1968-1991;86 84 84 83 86 91;91
Bobby Charlton;B. Charlton;İngiltere;AM/CM/LM;Man United;1956-1976;86 94 91 90 60 80;93
Ryan Giggs;Giggs;Galler;LM/LW;Man United;1990-2014;91 80 87 93 50 70;90`,
F:`Pelé;Pelé;Brezilya;ST/AM;Santos,Cosmos;1956-1977;95 97 93 97 55 82;98
Lionel Messi;Messi;Arjantin;RW/ST/AM;Barcelona,PSG,Inter Miami;2003-2026;89 95 96 99 38 68;98
Cristiano Ronaldo;C. Ronaldo;Portekiz;LW/ST;Sporting,Man United,Real Madrid,Juventus;2002-2026;93 97 83 91 38 87;97
Johan Cruyff;Cruyff;Hollanda;ST/LW/AM;Ajax,Barcelona,Feyenoord;1964-1984;93 92 94 97 48 74;97
Alfredo Di Stéfano;Di Stéfano;Arjantin;ST/AM;River Plate,Millonarios,Real Madrid;1945-1966;88 94 91 92 64 85;96
Ferenc Puskás;Puskás;Macaristan;ST/AM;Honved,Real Madrid;1943-1966;84 98 90 92 38 76;95
Ronaldo Nazário;Ronaldo;Brezilya;ST;Cruzeiro,PSV,Barcelona,Inter,Real Madrid,Milan,Corinthians;1993-2011;96 96 80 97 34 82;96
Eusébio;Eusébio;Portekiz;ST/RW;Benfica;1960-1978;94 96 82 90 40 84;94
Garrincha;Garrincha;Brezilya;RW/RM;Botafogo,Corinthians,Flamengo;1953-1972;93 84 86 98 32 72;94
Marco van Basten;Van Basten;Hollanda;ST;Ajax,Milan;1981-1995;85 96 83 90 38 82;94
Gerd Müller;G. Müller;Almanya;ST;Bayern Münih;1964-1981;84 98 74 85 42 83;94
Romário;Romário;Brezilya;ST;Vasco,PSV,Barcelona,Flamengo;1985-2009;88 96 80 93 26 74;93
Thierry Henry;Henry;Fransa;ST/LW;Monaco,Juventus,Arsenal,Barcelona;1994-2014;95 93 84 91 40 80;93
Ronaldinho;Ronaldinho;Brezilya;LW/AM;Gremio,PSG,Barcelona,Milan,Flamengo;1998-2015;90 88 92 97 34 78;94
George Best;Best;K. İrlanda;RW/LW;Man United,Fulham;1963-1984;92 88 84 96 45 72;93
Rivaldo;Rivaldo;Brezilya;LW/AM/ST;Palmeiras,Deportivo,Barcelona,Milan,Olympiakos;1991-2015;86 93 88 92 40 76;92
Gabriel Batistuta;Batistuta;Arjantin;ST;River Plate,Boca Juniors,Fiorentina,Roma,Inter;1988-2005;83 96 70 80 38 88;91
Andriy Şevçenko;Şevçenko;Ukrayna;ST/LW;Dinamo Kiev,Milan,Chelsea;1994-2012;89 93 78 87 45 82;91
Robert Lewandowski;Lewandowski;Polonya;ST;Poznan,Dortmund,Bayern Münih,Barcelona;2006-2026;78 95 80 86 44 85;92
Zlatan Ibrahimović;İbrahimović;İsveç;ST;Malmö,Ajax,Juventus,Inter,Barcelona,Milan,PSG,Man United,LA Galaxy;1999-2023;77 93 82 88 35 91;91
Samuel Eto'o;Eto'o;Kamerun;ST/RW;Mallorca,Barcelona,Inter,Chelsea,Everton,Antalyaspor;1997-2019;93 91 79 88 48 80;91
Roberto Baggio;Baggio;İtalya;AM/ST;Fiorentina,Juventus,Milan,Bologna,Inter,Brescia;1982-2004;85 93 90 95 34 64;92
George Weah;Weah;Liberya;ST;Monaco,PSG,Milan,Chelsea,Man City,Marsilya;1985-2003;93 91 78 90 42 90;91
Hristo Stoiçkov;Stoiçkov;Bulgaristan;LW/ST;CSKA Sofya,Barcelona,Parma;1982-2003;90 93 84 90 40 81;91
Dennis Bergkamp;Bergkamp;Hollanda;ST/AM;Ajax,Inter,Arsenal;1986-2006;80 91 90 92 38 76;91
Luis Suárez;Suárez;Uruguay;ST;Groningen,Ajax,Liverpool,Barcelona,Atletico Madrid,Inter Miami;2005-2025;83 94 83 89 45 84;91
Neymar;Neymar;Brezilya;LW/AM;Santos,Barcelona,PSG;2009-2026;90 87 88 96 32 62;91
Kylian Mbappé;Mbappé;Fransa;LW/ST/RW;Monaco,PSG,Real Madrid;2015-2026;97 92 81 93 36 78;91
Arjen Robben;Robben;Hollanda;RW;Groningen,PSV,Chelsea,Real Madrid,Bayern Münih;2000-2021;93 89 83 94 36 66;90
Jairzinho;Jairzinho;Brezilya;RW/ST;Botafogo,Marsilya,Cruzeiro;1959-1982;94 89 82 93 38 87;91`};
const ATT = ['HIZ','ŞUT','PAS','DRİ','SAV','FİZ'], GKATT = ['REF','ELL','HAV','AYK','YER','LİD'];
let P = [];
for (const g of 'KDOF') for (const l of RAW[g].split('\n')) {
  const [n,s,nat,pos,cl,yr,at,o] = l.split(';');
  P.push({id:P.length,g,n,s,nat,pos:pos.split('/'),cl:cl.split(','),yr:yr.split('-').map(Number),at:at.split(' ').map(Number),o:+o});
}
// w: hat başına istenen özellikler (index:ağırlık). m: takım çarpanları
let C = [
{n:'Sir Alex Ferguson',s:'Ferguson',nat:'İskoçya',cl:['Aberdeen','Man United'],f:['4-4-2','4-2-3-1'],plan:'Kanat akını ve son dakika baskısı',d:'Hızlı kanatlar ve asla pes etmeyen takım. 75. dakikadan sonra galip değilse hücum gücü fırlar.',w:{K:{5:1},D:{0:1,5:1},O:{0:1,5:1,2:1},F:{0:1,1:1}},m:{att:1.12,def:.95,late:.45}},
{n:'Rinus Michels',s:'Michels',nat:'Hollanda',cl:['Ajax','Barcelona','Köln','Leverkusen'],f:['4-3-3','3-4-3'],plan:'Total futbol',d:'Herkes her yerde oynar. Çok yönlü oyuncular parlar, mevki dışı oynama cezası yarıya iner.',w:{K:{3:1},D:{2:1,3:1},O:{2:1,5:1,4:1},F:{3:1,2:1}},m:{att:1.1,def:.96,poss:.12,flex:.5,tire:1.08}},
{n:'Pep Guardiola',s:'Guardiola',nat:'İspanya',cl:['Barcelona','Bayern Münih','Man City'],f:['4-3-3','3-4-3'],plan:'Pozisyon oyunu',d:'Top hep bizde. Pası iyi olan herkes yükselir, topa sahip olma oranı fırlar; kontraya açık kalır.',w:{K:{3:1},D:{2:1},O:{2:2,3:1},F:{3:1,2:1}},m:{poss:.34,open:1.1}},
{n:'José Mourinho',s:'Mourinho',nat:'Portekiz',cl:['Porto','Chelsea','Inter','Real Madrid','Man United','Tottenham','Roma','Fenerbahçe','Benfica'],f:['4-2-3-1','4-3-3'],plan:'Otobüsü çek, kontrayla vur',d:'Savunma disiplini ve hızlı çıkış. Öne geçince kapanır, rakibin pozisyon bulması iyice zorlaşır.',w:{K:{4:1},D:{4:1,5:1},O:{4:1,5:1},F:{0:1,1:1}},m:{poss:-.18,def:.92,counter:.16,lead:.8}},
{n:'Carlo Ancelotti',s:'Ancelotti',nat:'İtalya',cl:['Parma','Juventus','Milan','Chelsea','PSG','Real Madrid','Bayern Münih','Napoli','Everton'],f:['4-3-1-2','4-3-3','4-4-2'],plan:'Yıldızları serbest bırak',d:'Soyunma odasının ustası. Herkesin kimyası biraz artar, takımın en iyi üç oyuncusu ekstra güç alır.',w:{K:{5:1},D:{4:1},O:{2:1,3:1},F:{1:1,3:1}},m:{chem:.5,star:1.2,open:1.03}},
{n:'Johan Cruyff',s:'Cruyff (TD)',nat:'Hollanda',cl:['Ajax','Barcelona'],f:['3-4-3','4-3-3'],plan:'Rüya takım hücumu',d:'Gol ye ama daha çok at. Teknik oyuncular coşar, savunma arkası boş kalır.',w:{K:{3:1},D:{2:1,3:1},O:{2:1,3:1},F:{3:1,1:1}},m:{att:1.13,poss:.18,open:1.12}},
{n:'Arrigo Sacchi',s:'Sacchi',nat:'İtalya',cl:['Parma','Milan','Atletico Madrid'],f:['4-4-2'],plan:'Alan presi ve ofsayt hattı',d:'Tek vücut gibi hareket eden blok. Rakip pozisyonları azalır, enerji hızlı tükenir.',w:{K:{4:1},D:{4:1,0:1},O:{4:1,5:1},F:{5:1,1:1}},m:{def:.8,att:1.05,poss:.1,tire:1.15}},
{n:'Jürgen Klopp',s:'Klopp',nat:'Almanya',cl:['Mainz','Dortmund','Liverpool'],f:['4-3-3','4-2-3-1'],plan:'Gegenpressing',d:'Topu kaptırdığın an geri al. Hızlı ve güçlü oyuncular uçar ama son bölümde yorgunluk vurur.',w:{K:{3:1},D:{0:1,5:1},O:{5:1,0:1},F:{0:2,5:1}},m:{att:1.18,def:.9,counter:.1,tire:1.28}},
{n:'Helenio Herrera',s:'Herrera',nat:'Arjantin',cl:['Atletico Madrid','Sevilla','Barcelona','Inter','Roma'],f:['5-3-2','3-5-2'],plan:'Catenaccio',d:'Kapıyı kilitle. Rakibe pozisyon yok, hücumda az ama öz iş.',w:{K:{4:1},D:{4:2,5:1},O:{4:1,0:1},F:{0:1,1:1}},m:{poss:-.24,def:.76,att:.95,counter:.14}},
{n:'Valeriy Lobanovski',s:'Lobanovski',nat:'Ukrayna',cl:['Dinamo Kiev'],f:['4-4-2','5-3-2'],plan:'Bilimsel kolektif futbol',d:'Bilgisayarla çalışan ilk ekol. Fizik kapasite her şeydir, takım maç boyunca yorulmaz.',w:{K:{0:1},D:{5:1,0:1},O:{5:2,0:1},F:{0:1,5:1}},m:{tire:.55,def:.91,att:1.08}},
{n:'Brian Clough',s:'Clough',nat:'İngiltere',cl:['Derby','Nottingham Forest','Leeds'],f:['4-4-2'],plan:'Sade oyna, topu yerde tut',d:'Büyük takımların korkulu rüyası. Kâğıt üstünde güçlü rakibe karşı motivasyon patlar.',w:{K:{5:1},D:{4:1,2:1},O:{2:1,5:1},F:{1:2,5:1}},m:{under:1.22,def:.9,att:1.06}},
{n:'Fabio Capello',s:'Capello',nat:'İtalya',cl:['Milan','Real Madrid','Roma','Juventus'],f:['4-4-2','3-5-2'],plan:'Demir disiplin',d:'Sağlam savunma, az faul, az kart. Duran toplarda tehlikeli.',w:{K:{4:1},D:{4:1,5:1},O:{4:1,5:1},F:{1:1,5:1}},m:{def:.84,att:1.03,foul:.6,set:1.5}},
{n:'Marcello Lippi',s:'Lippi',nat:'İtalya',cl:['Atalanta','Napoli','Juventus','Inter'],f:['4-3-1-2','4-2-3-1'],plan:'Dengeli ve acımasız',d:'Her hatta denge. Hem savunma hem hücuma küçük katkı, yedekler oyuna hazır girer.',w:{K:{0:1},D:{4:1},O:{5:1,2:1},F:{1:1,3:1}},m:{att:1.02,def:.97,bench:3}},
{n:'Arsène Wenger',s:'Wenger',nat:'Fransa',cl:['Nancy','Monaco','Arsenal'],f:['4-4-2','4-2-3-1'],plan:'Hızlı ve estetik hücum',d:'Dikine paslar, göz alıcı goller. Hız ve dribling öne çıkar.',w:{K:{1:1},D:{0:1,2:1},O:{2:1,0:1},F:{0:1,3:1}},m:{att:1.2,poss:.12,open:1.05}},
{n:'Vicente del Bosque',s:'Del Bosque',nat:'İspanya',cl:['Real Madrid','Beşiktaş'],f:['4-2-3-1','4-3-3'],plan:'Sabırlı pas ve sakin kontrol',d:'Orta sahayı kalabalık tut, oyunu uyut. Top bizdeyken rakip gol atamaz.',w:{K:{4:1},D:{4:1,2:1},O:{2:2,4:1},F:{2:1,3:1}},m:{poss:.24,def:.93,chem:.5}}
].map((c,id)=>({id,...c}));
// [mevki, x (soldan), y (kendi kalesinden)]
const F = {
'4-3-3':[['GK',50,5],['LB',13,27],['CB',37,21],['CB',63,21],['RB',87,27],['CM',26,50],['DM',50,43],['CM',74,50],['LW',18,77],['ST',50,84],['RW',82,77]],
'4-2-3-1':[['GK',50,5],['LB',13,27],['CB',37,21],['CB',63,21],['RB',87,27],['DM',35,43],['CM',65,43],['AM',50,63],['LW',17,69],['ST',50,86],['RW',83,69]],
'4-4-2':[['GK',50,5],['LB',13,27],['CB',37,21],['CB',63,21],['RB',87,27],['LM',12,55],['CM',37,49],['CM',63,49],['RM',88,55],['ST',35,81],['ST',65,81]],
'4-3-1-2':[['GK',50,5],['LB',13,27],['CB',37,21],['CB',63,21],['RB',87,27],['CM',22,50],['DM',50,41],['CM',78,50],['AM',50,64],['ST',32,83],['ST',68,83]],
'3-5-2':[['GK',50,5],['CB',22,22],['CB',50,20],['CB',78,22],['LM',11,52],['CM',33,54],['DM',50,41],['CM',67,54],['RM',89,52],['ST',34,82],['ST',66,82]],
'3-4-3':[['GK',50,5],['CB',22,22],['CB',50,20],['CB',78,22],['LM',11,52],['CM',37,47],['CM',63,47],['RM',89,52],['LW',20,77],['ST',50,85],['RW',80,77]],
'5-3-2':[['GK',50,5],['LB',9,33],['CB',29,21],['CB',50,19],['CB',71,21],['RB',91,33],['CM',26,53],['DM',50,45],['CM',74,53],['ST',34,82],['ST',66,82]]};
/* Orta saha seçimi: ortadaki her oyuncu DOS (D), MO (C) ya da OOS (A) olabilir. Dizilişin adı '4-3-3', değiştirilmişi '4-3-3:CDA' gibi tutulur.
   Çeşitler listelerde görünmez (Object.keys yalnızca ana dizilişleri verir) ama F[ad] ile okunur. */
const MIDL={DM:'D',CM:'C',AM:'A'},MIDP={D:'DM',C:'CM',A:'AM'},MIDY={D:42,C:50,A:62};
const bf=f=>String(f||'').split(':')[0],midsOf=f=>F[bf(f)].map((s,i)=>MIDL[s[0]]?i:-1).filter(i=>i>=0),midKey=f=>midsOf(f).map(i=>MIDL[F[f][i][0]]).join('');
const setMid=(f,i,pos)=>{const b=bf(f),m=midsOf(f),k=midKey(f).split('');if(m.indexOf(i)<0||!MIDL[pos])return f;k[m.indexOf(i)]=MIDL[pos];const q=k.join('');return q===midKey(b)?b:b+':'+q};
for(const b of Object.keys(F)){const m=midsOf(b),b0=midKey(b);for(let n=0;n<3**m.length;n++){let k='',z=n;for(let i=0;i<m.length;i++){k+='DCA'[z%3];z=z/3|0}if(k===b0)continue;
  const s=F[b].map(x=>[...x]);m.forEach((i,j)=>{if(k[j]!==b0[j]){s[i][0]=MIDP[k[j]];s[i][2]+=MIDY[k[j]]-MIDY[b0[j]]}});
  // aynı hizada üst üste gelenleri yana aç
  const o=[...m].sort((a,c)=>s[a][1]-s[c][1]||a-c);for(let r=0;r<12;r++)for(let j=0;j<o.length;j++)for(let q=j+1;q<o.length;q++){const A=s[o[j]],B=s[o[q]],g=19-(B[1]-A[1]);if(g>0&&Math.abs(A[2]-B[2])<10){A[1]-=g/2;B[1]+=g/2}}
  for(const i of m)s[i][1]=Math.round(Math.max(16,Math.min(84,s[i][1])));
  Object.defineProperty(F,b+':'+k,{value:s,enumerable:false})}}
const LINE = {GK:'K',LB:'D',CB:'D',RB:'D',DM:'O',CM:'O',AM:'O',LM:'O',RM:'O',LW:'F',ST:'F',RW:'F'};
const POSN = {GK:'KL',LB:'SLB',CB:'STP',RB:'SĞB',DM:'DOS',CM:'MO',AM:'OOS',LM:'SLO',RM:'SĞO',LW:'SLK',ST:'SF',RW:'SĞK'};
const FLAG = {SSCB:'#c8102e','İtalya':'V#008c45,#fff,#cd212a','İspanya':'H#aa151b,#f1bf00,#f1bf00,#aa151b','Almanya':'H#111,#d00,#ffce00','Danimarka':'H#c8102e,#fff,#c8102e','İngiltere':'V#fff,#ce1124,#fff','Hollanda':'H#ae1c28,#fff,#21468b','Çekya':'H#fff,#d7141a','Arjantin':'H#74acdf,#fff,#74acdf','Şili':'H#fff,#d52b1e','Fransa':'V#002395,#fff,#ed2939','Brezilya':'V#009c3b,#ffdf00,#009c3b','Hırvatistan':'H#f00,#fff,#171796','Portekiz':'V#060,#f00,#f00','Romanya':'V#002b7f,#fcd116,#ce1126','Belçika':'V#111,#fae042,#ed2939','Galler':'H#fff,#00ad36','Macaristan':'H#cd2a3e,#fff,#436f4d','K. İrlanda':'V#fff,#ce1124,#fff','Ukrayna':'H#0057b7,#ffd700','Polonya':'H#fff,#dc143c','İsveç':'V#006aa7,#fecc00,#006aa7','Kamerun':'V#007a5e,#ce1126,#fcd116','Liberya':'H#bf0a30,#fff,#bf0a30','Bulgaristan':'H#fff,#00966e,#d62612','Uruguay':'H#fff,#0038a8,#fff','İskoçya':'V#005eb8,#fff,#005eb8'};
