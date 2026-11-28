export type SourceQuote = {
  lang: string;
  original: string;
  en: string;
  nl?: string;
  credit: string;
};

export type LaterItem = {
  id: string;
  title: string;
  what: string;
  whyLater: string;
  sourceTitle?: string;
  url?: string;
  year?: string;
};

export type ChapterSectionPatch = {
  id: string;
  kicker?: string;
  title?: string;
  paragraphs?: string[];
  extraParagraphs?: string[];
};

export type NewChapter = {
  slug: string;
  catalog?: string;
  title: string;
  lede: string;
  traditionSlug?: string;
  related?: { slug: string; label: string }[];
  sections: { id: string; kicker?: string; title: string; paragraphs: string[] }[];
};

// Chapters that did not exist in the generated data. Each one is shown under
// "History" on its style page and at /history/<slug>. They are not listed on
// the history index (HISTORY_INDEX_SLUGS in catalog.ts is unchanged).
export const NEW_CHAPTERS: NewChapter[] = [
  {
    "slug": "kaale",
    "catalog": "12",
    "traditionSlug": "kaale",
    "title": "Finnish Kaale song: the road, the rules and the public stage",
    "lede": "The Kaale have lived in Finland for about five hundred years. Their songs were kept inside the family, and what became public was a small part of that.",
    "related": [
      {
        "slug": "hortto-kaalo",
        "label": "Hortto Kaalo"
      }
    ],
    "sections": [
      {
        "id": "arrival",
        "kicker": "01",
        "title": "Arrival",
        "paragraphs": [
          "The Roma reached the Nordic countries in the sixteenth century, when Finland was part of Sweden. The first official note of Roma in Finland is in the account books of Kastelholm Castle on the Åland Islands, dated 1559. It records that they were deported to mainland Sweden over the ice, and that most of them were deprived of their workhorses to slow the march. About twenty years later Roma were found settled on the Finnish mainland (Hedman and Åkerlund, Council of Europe factsheet).",
          "Researchers do not agree on the route. Some held that the Finnish Roma came from the east through Russia. Arthur Thesleff argued for a western route through Denmark and Scotland to Sweden, and on to Finland. Armas Viita proposed both, and the factsheet says current language research supports that. This archive does not choose between them. Until the 1960s the Kaale were itinerant."
        ]
      },
      {
        "id": "songs",
        "kicker": "02",
        "title": "What the songs are for",
        "paragraphs": [
          "The Finnish heritage register describes Kaale song as an oral and living tradition whose centre is the Romani home and family. Singing could earn money, but it was first of all a way to keep their identity and a tool for getting through life. New songs and singing styles are still learnt by ear within the family.",
          "The songs speak of markets and horse trading, of loved ones, of advice and instruction, and of the strength of one’s own family. Hilja Grönfors lists love, travelling, imprisonment and longing, and two named kinds: market songs (markkinalaulut) and songs of the might of a large family (mahtilaulut). Songs in Romani are protected communication within the community. Songs in Finnish may also carry euphemisms that only Romani listeners can read, so that an outsider often cannot tell what a verse means.",
          "The register also notes that the rhymed Finnish songs the Kaale took on, among them the sleigh songs (rekilaulut) sung on long winter journeys, were kept in the Romani community much longer than in the majority population, and were sung in a distinctive way."
        ]
      },
      {
        "id": "collecting",
        "kicker": "03",
        "title": "Collecting the songs",
        "paragraphs": [
          "As the Kaale travelled less, many songs and their words began to fade, and the melodies began to change. Hilja Grönfors saw this at a Romani language teacher course in 1996. The twelve students were all musical, but none could sing even one song from beginning to end. She decided not to keep the songs she knew to herself.",
          "After the course she drove across Finland in her own car and met older men and women from many Romani families. She played guitar in their homes and at gatherings, and drew the songs out of them. She wrote the words down by hand and kept the melodies in her memory, because she did not read musical notation. The result is recordings of about 130 songs. Some of them were notated at the Sibelius Academy and published in two songbooks (Uniarts Helsinki). In 2005 she was named Master Folk Singer at the Kaustinen Folk Music Festival."
        ]
      },
      {
        "id": "public",
        "kicker": "04",
        "title": "The public stage",
        "paragraphs": [
          "According to the researcher Risto Blomster, the Kaale became visible as musicians in Finland only around the turn of the twentieth century. After the Second World War the old travelling life largely ended, and music became a possible career for more Kaale (FMQ, 2016).",
          "Tango and iskelmä (Finnish schlager) became the main public route, and they were male-dominated. The tango singer Olavi Virta was influenced by the Romani singing style, and Romani singers followed him. Some of the first chose to Finnishise their names: Allan Isberg became Markus Allan and Taisto Lundberg became Taisto Tammi. Few female Romani singers were in the public spotlight; Anneli Sari is the notable exception (FMQ, 2016). Kai Åberg sees tango as a folk-style continuation of Romani song, because tango lyrics often deal with loss, loneliness and longing, and their restrained words suit Romani singers.",
          "In the 1960s Romani music also became more visible through bands such as Hortto Kaalo, which spoke for better social conditions. Their protest song Miksi ovet ei aukene meille? means “Why are the doors not opening for us?”. Åberg says that bands like this consciously strengthened their Romani identity by borrowing from Romani music in other countries. Christian music is another strong genre in the community (FMQ, 2016)."
        ]
      }
    ]
  },
  {
    "slug": "reisende",
    "catalog": "15",
    "traditionSlug": "reisende",
    "title": "The reisende in Norway: songs and state policy",
    "lede": "The song tradition of the Norwegian reisende was kept alive through a century in which the state worked to end the travelling life and the culture that went with it.",
    "sections": [
      {
        "id": "names",
        "kicker": "01",
        "title": "Names",
        "paragraphs": [
          "The minority is called romanifolket/taterne in the official Norwegian texts. Members of the group disagree about whether “tater” or “romanifolk” should be used, so the Norwegian education authority uses both. Reisende and vandriar are other names the group uses. People who travelled and lived in boats are called kystreisende (coastal travellers). The education authority estimates that several thousand people of the group live in Norway today (Utdanningsdirektoratet)."
        ]
      },
      {
        "id": "music",
        "kicker": "02",
        "title": "Music in the travelling life",
        "paragraphs": [
          "The first records of the group in the Nordic countries date from the sixteenth century. The first arrivals were well received, and that changed with the Reformation in 1536, when the king issued the first expulsion orders. In summer families travelled by horse and cart and in winter by sleigh. They sold goods and offered craft work from village to village, and in winter often slept in farmers’ barns and lofts.",
          "The Norwegian education authority states that music and song were and are important to the group. Folk musicians (spellemenn) of travelling families were popular across the country and helped to shape and preserve Norwegian folk music (Utdanningsdirektoratet)."
        ]
      },
      {
        "id": "policy",
        "kicker": "03",
        "title": "State policy",
        "paragraphs": [
          "The child welfare law of 1896 made it possible for the authorities to take children from travelling families, and the vagrancy law of 1900 made the travelling life a crime. From 1897 the state left the work of making the group “Norwegian” to a private association, best known as Norsk misjon blant hjemløse. It ran children’s homes, schools and labour colonies with the stated purpose of wiping out Romani/tater culture. At least 1,500 children were taken from their parents.",
          "More than a hundred families were sent to the Svanviken labour colony in Nordmøre. Under threat of losing their children, they were forbidden to speak Romani, wear traditional clothes or practise traditional crafts, and could not receive visits from relatives. The mission’s work at Svanviken lasted until 1989. The authorities also sterilised members of travelling families. The education authority gives a figure of at least 125 under the sterilisation law of 1934, up to 1977, and says others were sterilised without legal basis (Utdanningsdirektoratet)."
        ]
      },
      {
        "id": "apology",
        "kicker": "04",
        "title": "Apology and the present",
        "paragraphs": [
          "Norwegian authorities apologised officially in February 1998. A commission led by Knut Vollebæk reported in 2015 that state policy towards the Tater and Romani people had been, in his words, “totally misguided and detrimental”, and that the 1998 apology had been weak and had not reached the Norwegian or the Romani public. The government issued a new apology on 1 June 2015 (Norway’s News in English).",
          "The Glomdalsmuseet in Elverum has a department called Latjo Drom for documentation and presentation of the culture. Romanifolkets Landsforening, later renamed Taternes Landsforening, was founded in 1995 (Utdanningsdirektoratet). When Elias Akselsen, whose songs are on the style page above, received Arts Council Norway’s honorary award in 2023, he called it “a rehabilitation for the whole Romani people” (translated from Norwegian; Kulturdirektoratet)."
        ]
      }
    ]
  },
  {
    "slug": "romanichal-traveller",
    "catalog": "13",
    "traditionSlug": "romanichal-traveller",
    "title": "Romanichal and Traveller song: arrival, names and where to listen",
    "lede": "The songs of English Romanichal and of Irish and Scottish Travellers rest on different histories. This chapter gives the first records of the Romani side and points to the recordings.",
    "sections": [
      {
        "id": "records",
        "kicker": "01",
        "title": "The first records",
        "paragraphs": [
          "The first definite record of Romani people in Scotland is from 1505. The Treasurer’s accounts for King James IV record £7 “paid to the Egyptians by the King’s command”. Historians cannot say whether the payment was for entertainment or because the group was thought to be pilgrims carrying out penance (Our Migration Story; Gypsy Traveller history timeline, Shamus McPhee, 2017).",
          "The first definite record in England is from 1513 or 1514, depending on the source. Early groups were called “Egyptians”, from the belief that they came from “little Egypt”. Research since the late eighteenth century has shown that Romani people came from north-western India. Groups were often welcomed at first, and were paid for playing music or telling fortunes (Our Migration Story)."
        ]
      },
      {
        "id": "law",
        "kicker": "02",
        "title": "The Egyptians Act, 1530",
        "paragraphs": [
          "The Egyptians Act of 1530 ordered people calling themselves Egyptians to leave the realm and barred others from entering. It was not repealed until 1840 (Our Migration Story, quoting the Act held by The National Archives). The Council of Europe summary of Romani history likewise records England, Scotland and Ireland in the sixteenth century, and notes that England tried to expel the Roma."
        ]
      },
      {
        "id": "names",
        "kicker": "03",
        "title": "Names that stay apart",
        "paragraphs": [
          "The Council of Europe lists Romanichals as a Romani subgroup in England, and lists Travellers as a separate group. This archive follows that line. English Romanichal are Romani. Irish Travellers and some Scottish Travellers are not. They share sites and a song economy, so the singers are best read one by one, with their own family and community named."
        ]
      },
      {
        "id": "listen",
        "kicker": "04",
        "title": "Where to listen",
        "paragraphs": [
          "Mike Yates recorded Mary Ann Haynes and other singers in the 1970s for the Topic album Songs of the Open Road (1975). Her “The Young Officer” was reissued in 1998 on The Voice of the People, volume 11, My Father’s the King of the Gypsies. Volume 22, I’m a Romany Rai (2012), is described by Mainly Norfolk as an anthology of songs by “southern English Gypsy traditional singers”.",
          "The Vaughan Williams Memorial Library in London holds the collection described on the transmission page. Its project Gypsy and Traveller Voices in Music Archives commissioned a free resource by the Romani writer Dr Jo Clement, with QR codes linking to digitised recordings of Romani and Traveller singers (The Conversation, 2024)."
        ]
      }
    ]
  },
  {
    "slug": "kalbelia",
    "catalog": "14",
    "traditionSlug": "kalbelia",
    "title": "Kalbelia: from the village door to the festival stage",
    "lede": "The Kalbelia dance is a snake handlers’ tradition that reached public stages in the twentieth century. This chapter follows how that happened, and what its best-known dancer says about the name.",
    "sections": [
      {
        "id": "occupation",
        "kicker": "01",
        "title": "The trade behind the dance",
        "paragraphs": [
          "UNESCO’s nomination file describes the traditional life. Kalbelia men carried cobras in cane baskets from door to door, while the women sang, danced and asked for alms. The stories they told revered the cobra and argued against killing it. If a snake entered a house, a Kalbelia was called to take it away without harm, using music. The file calls the Kalbelia a community on the fringe of mainstream society. After the Wildlife Act, they moved away from snake handling, and many members of the community now work in the fields or elsewhere (UNESCO, nomination file 00340)."
        ]
      },
      {
        "id": "name",
        "kicker": "02",
        "title": "One dance, two names",
        "paragraphs": [
          "The dancer Gulabo Sapera says she dislikes the word Kalbeliya and calls the dance Sapera dance, after the movements of snakes. In her account, Kalbeliya is a negative term meaning “friends of death”, because snakes were linked with kaal, death, and the people who lived with them were named for it (The Indian Express, 2016). This is her explanation, and the archive gives it as hers. UNESCO uses Kalbelia, and so does this archive."
        ]
      },
      {
        "id": "stage",
        "kicker": "03",
        "title": "A dancer on the public stage",
        "paragraphs": [
          "Gulabo Sapera says she danced on bare ground at Holi, where onlookers threw coins, until 1985. That year, she says, officials of the Rajasthan tourism department saw her at the Pushkar fair and persuaded her father to let her, then thirteen, dance on a stage for the first time. She went on to perform abroad, and later worked with the French composer Thierry “Titi” Robin, with whom she released the album Rakhi in 2002 (The Indian Express, 2016).",
          "The date of her first appearance in the United States is given differently in different accounts, so it is not dated here. The Joncheere research cited on the style page dates the formation of the public women’s dance to the early 1980s, a period that includes her stage debut in the Pushkar account. The archive keeps both accounts side by side.",
          "In January 2016 she received the Padma Shri, the Indian state honour. The Indian Express reported that she was the first person from her community to be given it. She said she felt more responsible for preserving and promoting the art, and that she did not want to copyright the dance, because she did not own it (The Indian Express, 2016)."
        ]
      }
    ]
  },
  {
    "slug": "german-sinti-song",
    "catalog": "16",
    "traditionSlug": "german-sinti-song",
    "title": "Schnuckenack Reinhardt and Musik deutscher Zigeuner",
    "lede": "This chapter follows how a Sinti violinist from Weinsheim came to put the family dance music of German Sinti on the concert stage in the late 1960s. The jazz circuit that grew from it is on Gypsy Jazz Hub.",
    "related": [
      {
        "slug": "gypsy-jazz",
        "label": "Gypsy jazz: the living circuit is on the Hub"
      }
    ],
    "sections": [
      {
        "id": "lourdes",
        "kicker": "01",
        "title": "A meeting at Lourdes",
        "paragraphs": [
          "In 1966 Schnuckenack Reinhardt was noticed at a meeting at the pilgrimage town of Lourdes by the music agent Siegfried Maeker, who was not Sinto. The guitarist Daweli Reinhardt later said that Maeker had heart and understanding for the music, spoke the family’s language, and that without him the musicians would still be playing the same dance music as before. Maeker proposed that Reinhardt put together an ensemble (SWR2, 2009).",
          "Reinhardt first formed a band of fourteen. Its first and only concert was on 4 May 1967 in the Gürzenich in Cologne. In his own account the fee for fourteen players was too high, so he formed a quintet instead (SWR2, 2009)."
        ]
      },
      {
        "id": "quintet",
        "kicker": "02",
        "title": "The quintet",
        "paragraphs": [
          "The quintet had five players, all on string instruments, and no drums. Daweli Reinhardt later compared that line-up to Django Reinhardt’s Quintette du Hot Club de France, which had a violin, guitars and a double bass (SWR2, 2009). The quintet’s concerts in Heidelberg began in November 1967 (Django Station). In 1967 and 1968 it also played at the Waldeck festival (SWR2, 2009).",
          "The first album, Musik deutscher Zigeuner, was recorded on 23, 24 and 25 November 1968 at the Da Camera studio in Heidelberg and released in February 1969. A French review describes its programme as Django’s hits, standards and traditional pieces, some sung in Romani (Django Station).",
          "Reinhardt described the mixture himself: jazz as the direction, with swing valses, folklore, a touch of Hungarian Gypsy tune with csárdás, Romanian and French musette (SWR2, 2009; translated from German). The archive files the folkloric side here. The jazz side is on Gypsy Jazz Hub."
        ]
      },
      {
        "id": "after",
        "kicker": "03",
        "title": "After the first quintet",
        "paragraphs": [
          "On the centenary of his birth in 2021, Deutschlandfunk Kultur credited him as part of the reason that Sinti culture became known again in Germany."
        ]
      }
    ]
  },
  {
    "slug": "slovak-czech-song",
    "catalog": "17",
    "traditionSlug": "slovak-czech-song",
    "title": "Slovak and Czech Romani music: bands, a manuscript and new songs",
    "lede": "Two kinds of music sit side by side in Slovakia and the Czech lands: the songs sung inside the community, and the instrumental bands that played for others. This chapter adds the history of the bands and what scholars say about learning and authorship.",
    "related": [
      {
        "slug": "vlax-song",
        "label": "Vlax song and Rom-pop"
      }
    ],
    "sections": [
      {
        "id": "bands",
        "kicker": "01",
        "title": "The bands",
        "paragraphs": [
          "In Slovakia, the Slovak Roma (servike Roma) and the Hungarian Roma (ungrike Roma) made instrumental music for non-Roma communities as a characteristic trade. They had an important part in the string and cimbalom bands of Slovakia, more strongly from the eighteenth century. Ethnomusicologists have studied these bands systematically since the 1950s (Jana Ambrózová, habilitation lecture, 2022).",
          "Ambrózová says that the bands changed with their audiences. From the 1960s, and much more from the 1990s, their repertoire, instruments, social roles and place in village life changed. Nuska’s study of Klenovec and Kokava compares how the musicians there teach and learn inside their own community with the Slovak system of music education, and describes how the two differ (Petr Nuska, 2015)."
        ]
      },
      {
        "id": "manuscript",
        "kicker": "02",
        "title": "The Uhrovska manuscript",
        "paragraphs": [
          "The Uhrovska manuscript dates from the 1730s and is named after a Slovak town. It holds dance pieces written down for the violin, useful to the leaders of bands (primáši) in Hungary, Slovakia and elsewhere. One short piece, number 230 in the catalogue, is marked “Czigany”, meaning Romani. It is unclear whether this is a piece called “The Romani Dance” or something written down after the compiler heard a Romani musician. Michael Beckerman and Petra Gelbart use the manuscript to show how hard it is to separate Romani authorship from outside ideas of “Gypsiness”, and how often the question is contested (RomArchive)."
        ]
      },
      {
        "id": "talent",
        "kicker": "03",
        "title": "Talent and teaching",
        "paragraphs": [
          "Nuska’s article reports a debate in the Czech Republic. Veronika Ševčíková found in 2003 that the musical skills of Romani children were not higher than those of their non-Romani peers, and her research gave rise to a new model of music education for the Romani minority. Petra Gelbart (2010) criticised that work for reinforcing stereotypes, and concluded that belief in a natural Romani temperament is a myth held widely, including by teachers. Both authors point out that the musicality of the Roma is seen by the public as a positive stereotype, often explained by inherited talent (Petr Nuska, 2015)."
        ]
      },
      {
        "id": "newsongs",
        "kicker": "04",
        "title": "New songs",
        "paragraphs": [
          "Jana Belišová describes a layer of new songs (neve giľa) in Slovakia that musicians call rom-pop. It took musical elements from pop music while the words stayed more traditional. Most of its bands are in eastern Slovakia, where it began. It spreads in the way folklore does. In segregated communities it is replacing the older layer of songs, and young people are the ones who take it up and pass it on (Belišová). The origin of rom-pop in Czechoslovakia is on the Vlax song and Rom-pop page."
        ]
      }
    ]
  },
];

export type ChapterInsert = {
  afterId: string;
  section: {
    id: string;
    kicker?: string;
    title?: string;
    paragraphs: string[];
  };
};

export const CHAPTER_PATCHES: Record<
  string,
  {
    lede?: string;
    sections?: ChapterSectionPatch[];
    insertSections?: ChapterInsert[];
  }
> = {
  "alabanzas": {
    "lede": "A Calé sacred genre that grew as Gitano families entered the Filadelfia Pentecostal church: in Spain from the 1960s, in Portugal from the 1970s.",
    "insertSections": [
      {
        "afterId": "filadelfia",
        "section": {
          "id": "church-origins",
          "kicker": "01b",
          "title": "Where the church came from",
          "paragraphs": [
            "Ruy Llera Blanes (Social Anthropology, 2006) traces the Filadelfia movement to France in the 1950s, where Clément Le Cossec, a former Assemblies of God pastor, created a Pentecostal denomination aimed at Romani communities. It reached Spain in the 1960s. There the Filadelfia name, taken from one of the seven churches of the Book of Revelation, was adopted, and the church was then taken to Portugal. Blanes writes that the Portuguese movement among cigano communities developed from the 1970s and that the church was recognised there as a religious association in 1979.",
            "The Musée protestant (APATZI) gives Le Cossec’s dates as 1921–2001. He first met Romani communities in 1947 in northern France, while he was a pastor in Lille. From 1950 he devoted himself to the work and trained the first Romani preachers. The movement spread through France. The museum writes that he left his church in Rennes in order to take to the roads, and that the movement gradually acquired its own autonomy and rapidly distinguished itself from the settled Pentecostal congregations. It reports a first major gathering of more than a thousand people in Brest in November 1954, held despite opposition from the municipal authorities.",
            "Blanes began fieldwork in Madrid in October 2004 and found a Filadelfia church in the centre of the city known as the “Artists’ Church”. It was called that because professional gitano flamenco musicians who had converted attended it."
          ]
        }
      }
    ]
  },
  "russia": {
    "sections": [
      {
        "id": "seven",
        "extraParagraphs": [
          "The family’s own account of Alexander Kolpakov describes the traditional tuning as a G-major chord: D–G–B–d–g–b–d′. One of the first pieces he learned was Starushka (“An Old Woman”), a humorous piece kept in the Romani guitar tradition in a minor tuning, D–G–B♭–d–g–B♭–d′. He kept it in his concerts to the end of his career. Piotrowska lists the seven-string guitar, with tempo rubato and the alternation of declamatory and melancholic passages, among the features the choirs kept because they were deemed typical of Romani musical traditions.",
          "Oleg Timofeyev, whose own site calls him a pioneer in the revival of the Russian seven-string guitar, wrote a Duke University dissertation titled The Golden Age of the Russian Guitar: Repertoire, Performance Practice, and Social Function of the Russian Seven-String Guitar, 1800–1850. On his own site he says that he and Vadim Kolpakov play rare publications of Mikhail Vysotsky (1791–1837), arrangements by Sergei Orekhov (1936–1998) and pieces by Alexander Kolpakov. The written repertoire of the early nineteenth century and the family tradition meet in one programme. The Kolpakov family has its own page on this archive."
        ]
      }
    ],
    "insertSections": [
      {
        "afterId": "choirs",
        "section": {
          "id": "after-1917",
          "kicker": "01b",
          "title": "After 1917: from fashion to label",
          "paragraphs": [
            "Anna G. Piotrowska (2022): after the revolution the choirs, tied to their aristocratic sponsors, met anti-bourgeois suspicion. The word tsyganshchina came to mean a “craze” marred by pseudo-Romani pretension. The singers lost their patrons and were accused of servility to the bourgeoisie, and their style was called decadent. Several found themselves without work.",
            "In the 1920s some emigrated and sang in cabarets in cities such as Paris and Warsaw. Others stayed and sang in smaller groups, giving concerts in factory clubs for working-class audiences. Romances were still widely recorded and also heard in nightclubs. As one of the peoples of the USSR, Roma could benefit from policies to preserve cultures and languages, and some found state-supported work. The Ethnographic Theatre in Leningrad, established in 1928, took in about forty Romani performers in 1929. In Moscow the Indo-Romen studio became the Romen Theatre, which opened in 1931.",
            "V. V. Shapoval (2023, abstract): the repertoire committee Glavrepertkom controlled what could be heard on the stage, on the radio and on records. It often demanded that Romani songs be submitted with a translation. Restaurant “gypsyism” of a low kind was banned, while the Romani choir stayed a profitable business. The control moved from aesthetic to ideological criteria. In 1939 the romance was officially rehabilitated as a classical genre."
          ]
        }
      },
      {
        "afterId": "seven",
        "section": {
          "id": "romen",
          "kicker": "03",
          "title": "Romen: the choir becomes a theatre",
          "paragraphs": [
            "Petra Gelbart (RomArchive): the Romen Theatre continues the eighteenth- and nineteenth-century tradition of the Romani choirs that aristocrats patronised, but it was “very much a socialist project”. Predecessors of the theatre’s repertoire included an operetta in Romani, Romani folk songs and uniquely Romani interpretations of Russian music. The theatre’s own tour synopsis, which RomArchive quotes, gives its birth as 16 December 1931. Songs are often sung in Romani, or in a mix of Russian and Romani, and romances are performed as well. A film of the 1970s, Tabor ukhodit v nebo, spread the music and dance styles that took shape there, and the emigration of Russian Roma carried the repertoire to stages in other countries.",
            "Piotrowska names Ivan Lebedev (1903–1991, also Rom-Lebedev) among the theatre’s founders. She names the singer Lyalya Chernaya (1909–1982) and the guitarist Vava Poliakov (1907–1967) among the prominent musicians who made it their home. Gelbart adds that some of the Romani elite around the theatre were at the vanguard of Romani-language writing in the first part of the twentieth century."
          ]
        }
      }
    ]
  },
  "manele": {
    "insertSections": [
      {
        "afterId": "what",
        "section": {
          "id": "names",
          "kicker": "01b",
          "title": "Names for the same music",
          "paragraphs": [
            "Margaret Beissinger (RomArchive): in the 1970s and 1980s the music was called muzică sîrbească, “Serbian music”, and later muzică turcească, “Turkish music”. The nationalist Communist government outlawed it, and it circulated underground. After the collapse of Communism it emerged openly as muzică orientală, performed almost entirely by lăutari. By the early 2000s it was permanently called manele.",
            "Beissinger describes the sound. It uses Turkish-derived scales such as hicaz, sometimes with microtones, and virtuosic improvised instrumental passages. The predominant rhythm is the southern Balkan čoček, or kyuchek, in variants of 2/4 and 4/4. The synthesiser provides much of the “oriental” colour, with electric violin, accordion, clarinet, saxophone and drums. Kyuchek is also the rhythm that wedding bands were forbidden to play in Bulgaria in the 1980s, as the Papazov family page shows.",
            "She names the Romani guitarist Dan Armeancă as the guru of the genre in the 1990s. The vocalists Adrian Copilul Minune and Vali Vijelie had hit after hit. The next wave included Nicolae Guță and Florin Salam, whom she calls the most prominent manelist today. Songlines notes that Armeancă also sang two numbers on Fanfare Ciocărlia’s Iag Bari (2001). Manele became obligatory repertoire at Romani and at Romanian weddings. The solo manea, once a Romani women’s dance with small steps and delicately raised arms, became popular with both genders and all ethnic groups."
          ]
        }
      }
    ]
  },
  "central": {
    "insertSections": [
      {
        "afterId": "boyash",
        "section": {
          "id": "folklore-movement",
          "kicker": "02b",
          "title": "A folklore movement and the first record",
          "paragraphs": [
            "Katalin Kovalcsik (2011; translated from Hungarian) calls 1987 a turning point for Romani music-making in Hungary, the year of the first Kalyi Jag record of arranged Romani folk songs. She calls the release the result of about three decades of civil-rights and cultural-policy work aimed at winning recognition of the Roma as a cultural minority. The folklore movement was started and organised by Ágnes Daróczi, who won the recitation prize at the 1972 Ki mit tud? contest, and by her husband, the lawyer János Bársony.",
            "Kovalcsik traces the turn towards pop to the 1960s, in workers’ hostels. Romani men from different parts of the country lived there during the week. They played together in their free time and learned one another’s traditions, and radio and then television widened what they knew. Guitars came with the beat movement. Researchers of Romani music folklore first noted Romani youths playing guitar in the late 1960s and early 1970s, sometimes on instruments they had made themselves. The táncház movement, from 1972, gave another link to the majority culture. Daróczi and Bársony also visited villages and organised ensembles from singing families, modelled on the Hungarian Páva Circle movement.",
            "Kalyi Jag, from Szatmár and Nagyecsed, was the first really successful ensemble that could hold a stage. It waited eight years for a record, as socialist cultural policy slowly eased its bans, and the record was a revelation to Hungary’s Romani population. Kovalcsik says its arrangements let traditional songs the community loved enter the music carried by the media. She names other ensembles with Nagyecsed roots: Nagyecsedi Fekete Szemek, Romanyi Rota, some members of Ando Drom, Lindri, Vojake Roma and the youth ensemble Ternipe, which was under Kalyi Jag’s direct influence. Kalyi Jag has its own page on this archive."
          ]
        }
      }
    ]
  },
  origins: {
    sections: [
      {
        id: "no-single",
        kicker: "05",
        extraParagraphs: [
          "That circular-definition test is Petra Gelbart’s, on RomArchive: Is There Such a Thing as Romani Music? She writes that there is no Gypsy scale, rhythm or harmony that unites flamenco, jazz manouche, csárdás and the rest.",
        ],
      },
    ],
    insertSections: [
      {
        afterId: "porajmos",
        section: {
          id: "gelem",
          kicker: "04",
          title: "Gelem, gelem",
          paragraphs: [
            "Petra Gelbart, RomArchive: the song Gelem, gelem — also Dželem, dželem — was institutionalised as the Romani anthem at the first World Romani Congress in 1971. Until then it was a folk song to many Roma, primarily in the Balkans.",
            "After the congress the song spread as an international anthem. Gelbart: the third and fourth verses were conceived more or less anew there, together with the Romani flag. Some Romani people have never heard it, or do not take it as theirs.",
            "Many notices name Žarko Jovanović as the writer of those lyrics. This page files the 1971 congress act from Gelbart. The writer’s year is listed under Later.",
          ],
        },
      },
    ],
  },
  "roma-sinti": {
    sections: [
      {
        id: "rooms",
        extraParagraphs: [
          "Österreichisches Musiklexikon, on Austria: Burgenland Roma and Sinti have a long trade as professional musicians. They play what the room asks. For Burgenland Roma the main genre is Hungarian gypsy music. For Sinti it is Sinti-jazz. Both are ethnic mainstream: they carry identity, and they were made for a paying majority. A Romanes vocal tradition is almost gone, the lexicon says, citing Heinschink and Fennesz-Juhasz.",
        ],
      },
    ],
  },
  "gypsy-jazz": {
    sections: [
      {
        id: "names",
        extraParagraphs: [
          "Siv B. Lie, RomArchive Jazz: Gypsy jazz began to emerge as a genre in the 1950s, when musicians who had worked with Reinhardt kept playing his music. The term Gypsy jazz, and the names in other languages, did not come into usage until the 1970s, after a Sinti revival in the German collective Musik Deutscher Zigeuner.",
          "Lie also writes that the style is not necessarily representative of all Manouche and Sinti performing and listening. Reinhardt’s own records, she writes, are jazz. The genre name came later.",
          "Marcel Loeffler, Manouche accordionist from Alsace, told Lie on 8 November 2013 that the word jazz manouche did not exist in Django’s time. He said it came much later, beginning in the 1990s. Before that, people called it French jazz. Two dates for the public name: Lie’s 1970s, Loeffler’s 1990s. Both stay on the page.",
        ],
      },
      {
        id: "after-django",
        extraParagraphs: [
          "Musik Deutscher Zigeuner, Da Camera Song, Heidelberg. Schnuckenack Reinhardt Quintett: volume 1, February 1969; volume 4, April 1972. Wikipedia: volume 3, 1970, a live record with singer Lida Goulesco. The first concert of that quintet, Wikipedia: November 1967, Heidelberg.",
          "Häns’che Weiss played lead guitar on volumes 3 and 4. English Wikipedia: he left in September 1972 and formed his own quintet. German Wikipedia, citing Da Camera Song: the old quintet dissolved in May 1972. Both months stay filed. The chairs are not merged into one family.",
          "Marcel Loeffler, interviewed by Lie on 8 November 2013: in the 1980s he toured Europe with guitarist Mandino Reinhardt. Festivals in Italy, England, Norway, Russia, Poland. Accordion, not only guitar. Mandino is named as a playing partner, not as a new Reinhardt kinship.",
        ],
      },
    ],
  },
  hungary: {
    insertSections: [
      {
        afterId: "verbunkos",
        section: {
          id: "limberger-nota",
          kicker: "02b",
          title: "Limberger on Magyar nóta (musician’s testimony)",
          paragraphs: [
            "Tcha Limberger (Belgian Manouche; Limberger family on this archive) describes Magyar nóta from the Budapest café chair he went to learn — not from Western Manouche menu cards. Jimmy Grant interview, https://youtu.be/CSGObB0WIqw. This is one musician’s testimony. It sits beside Sárosi, Gelbart, and the Fiddle Channel. It does not replace them.",
            "Band. Primás violin; a second violin on inner voices and double stops; brács (viola / kontra — the chordal rhythm that often disappears into the texture until it stops and the band feels cut in half); cimbalom with hammers; double bass; cello; often clarinet. He points to a Hankó Ferenc (brács) / Boross Lajos (violin) home tape as a teaching copy for brács players — see the Boross family. The tape itself is filed there (https://youtu.be/8Mw2Ay4FBSE).",
            "How the book was made, in his telling. In the nineteenth century Hungarian nobility wanted a national upper-class music — not Viennese / Mozart, not peasant village song. They hired Romani musicians and had them trained in classical technique to play the new style. After that, he says, it has been Romani professionals who play it. Asked if that makes it “Gypsy music,” he will not settle the label.",
            "Two unfairnesses. Bartók and Kodály rang the alarm when nóta crowded out village music — he agrees losing the village would be a pity. Today purists call nóta “artificial folk.” He compares Portuguese fado: also composed and urban, not thousand-year village song, yet not dismissed that way. He likes both village music and Magyar nóta.",
            "Magyar nóta = Hungarian song, built with classical violin / bass / cello / clarinet technique into a folklore-like public sound.",
          ],
        },
      },
    ],
  },
  transmission: {
    sections: [
      {
        id: "unheard",
        extraParagraphs: [
          "Even what was recorded can drop out of sight in the catalogue. In Britain, songs recorded from Romani Gypsy and Traveller singers and held in national and regional sound archives were usually filed as English, Scottish or Irish folk song, and the singers’ ethnicity was seldom marked. Those recordings still fed the second English folk revival of the 1960s and 1970s. The project Gypsy and Traveller Voices in Music Archives (Hazel Marsh, Esbjörn Wettermark, Tiffany Hore) works with a Romani and Traveller focus group to make one such collection, held at the Vaughan Williams Memorial Library in London, easier to find (The Conversation, 2024). The singers appear on the Romanichal and Traveller song page.",
        ],
      },
      {
        id: "job",
        extraParagraphs: [
          "Limberger (Jimmy Grant interview, https://youtu.be/CSGObB0WIqw): a professional Romani musician’s first job is the local repertoire — or no money. In Transylvania that meant Hungarian and Romanian books (and earlier Jewish, Swabian, Saxon, and other local asks). More books, more work. There was not one product called “Gypsy music”; there were the local paying books. File as testimony on transmission, not as a new style page.",
        ],
      },
    ],
  },
};

export const TRADITION_PATCHES: Record<
  string,
  {
    summary?: string;
    about?: string[];
    extraAbout?: string[];
  }
> = {
  "romanichal-traveller": {
    extraAbout: [
      "Collectors heard this singing early. In 1907 Cecil Sharp heard the Romanichal singer Betsy Holland in Devon. He wrote: “Talk of folk-singing! It was the finest and most characteristic bit of singing I had ever heard.” (Quoted in Marsh, Wettermark and Hore, The Conversation, 2024.)",
      "Phoebe Smith was born in Faversham, Kent, in 1913, a daughter of the Scamp family, and grew up picking fruit in Kent. She learned many of her songs from her elder sisters and from her uncle Oliver Scamp, a horse dealer. She later settled near Woodbridge, Suffolk. Peter Kennedy recorded her at home in Melton in July 1956. Shirley Collins first heard “A Blacksmith Courted Me” in Phoebe Smith’s singing and recorded her own version in 1963 (Mike Yates for the East Anglian Traditional Music Trust; Mainly Norfolk).",
      "Mary Ann Haynes, the daughter of a horse dealer, travelled to fairs with her father as a girl and later settled in Brighton, where she sold flowers. Mike Yates recorded her from 1972. In his 1985 notes he wrote that she gave him close to a hundred songs, and that she died in 1977. Her songs include “All Through Mi Rakli”, a short song in Anglo-Romani that Yates describes as one English Gypsies kept to themselves (Topic 12T253 and 12TS395 notes).",
      "Martin Carthy learned “Georgie” from a 1974 field recording of Levi Smith, whose family was the source of many songs now sung on the folk scene (The Conversation, 2024). Jasper, Levi, Phoebe and Wiggy Smith and Mary Ann Haynes appear together on Songs of the Open Road (Topic, 1975), recorded by Mike Yates.",
      "In Scotland, the folklorist Hamish Henderson said in the 1950s that collecting songs from Travellers such as Belle and Sheila Stewart was like holding a can under Niagara Falls to catch the water. In London in the late 1970s, Jim Carroll and Pat Mackenzie recorded the Irish Traveller Mary Delaney, who had a very large store of songs and ballads. The Irish Traveller singer Thomas McCarthy sings that repertoire on public stages today (The Conversation, 2024).",
    ],
  },
  reisende: {
    extraAbout: [
      "Elias Akselsen was born in Årnes, Norway, in 1947. Store norske leksikon calls him the foremost representative of the music of the romanifolk in Norway, a music that came fully into public view at the end of the 1990s. As a young man he went to Sweden, where he came to know the troubadours Cornelis Vreeswijk and Fred Åkerström (NRK, 2010).",
      "His repertoire mixes secular and religious songs of Scandinavian and American origin, always sung in Norwegian or Swedish. He sings at church services, at dance-band fairs and on the Norwegian folk-music stage (Nordic Council, Music Prize nominee 2019).",
      "He received NRK’s folk music prize in 2001, has held a Norwegian state artist’s grant since 2010, and received Arts Council Norway’s honorary award for 2023. On receiving the award he said: “We have brought out songs that it was forbidden to perform until 1992.” He also recalled his father being fined for singing at a market in Solør when he was a child (Kulturdirektoratet, 2023; translated from Norwegian).",
    ],
  },
  kalbelia: {
    extraAbout: [
      "UNESCO inscribed “Kalbelia folk songs and dances of Rajasthan” on the Representative List of the Intangible Cultural Heritage of Humanity in 2010 (decision 5.COM 6.16, nomination file 00340, submitted by India).",
      "The nomination file describes the tradition this way. Women dance in black flowing skirts and imitate the movement of a snake. Men play the khanjari, a percussion instrument of wood and hide, and the poongi, a wind instrument made from a gourd and once played to catch snakes. The file also names the one-sided frame drum (chang or daph), the Loor dance performed at Holi, and the Matku dance.",
      "According to the same file, the songs carry mythological stories, singers often improvise lyrics in performance, and the tradition is passed on orally, with no texts or training manuals. The community traces its origin to Guru Kanni Pavji of the Nath sect. After wildlife law ended snake handling as a trade, many Kalbelia took other work. The file places them today mainly in the districts of Jodhpur, Jaisalmer, Jalore and Barmer, and in Jaipur and Pushkar.",
      "The UNESCO text is the nomination that India submitted. Joncheere’s research, cited above, dates the public women’s dance to the early 1980s. Read the two side by side.",
    ],
  },
  "russian-romani": {
    extraAbout: [
      "The professional choir began on a noble estate. In the 1770s Count Alexei Orlov had Ivan Sokolov form a choir from Romani serfs on his estate near Moscow. Sources give 1774 or 1775, and Anna Piotrowska calls this first choir semi-legendary. The singers were freed in 1807 and moved to Moscow. Under Ivan’s nephew Ilya Sokolov the ensemble became known as the Sokolovsky choir, the model for the choirs that followed (Piotrowska 2022; Council of Europe factsheet on Romani history).",
      "Choirs were organised along family lines, and leadership usually passed down the male line. Families such as the Sokolovs and the Shishkins became musical dynasties. After the war of 1812 the choirs moved from estates and officers’ gatherings into taverns and restaurants. Moscow’s Yar restaurant became famous for them (Piotrowska 2022; Scott 2008; Russian Commission for UNESCO).",
      "Theatre Romen grew out of the choir world. Georgy and Ivan Lebedev, from hereditary choir families, proposed a Romani theatre studio. The Indo-Romen studio opened in Moscow in January 1931 and became Theatre Romen after its first production, Life on Wheels. Its first plays were written by Romani playwrights and performed in Romani. From 1937, under Mikhail Yanshin, it added Russian and foreign classics in Russian (Theatre Romen; Russian Commission for UNESCO). In Leningrad, about forty Romani performers joined the Ethnographic Theatre in 1929 (Piotrowska 2022).",
    ],
  },
  "german-sinti-song": {
    extraAbout: [
      "Musik Deutscher Zigeuner LPs, Da Camera Song: Schnuckenack Reinhardt Quintett volume 1, February 1969; volume 4, April 1972. Siv B. Lie: the term Gypsy jazz came into usage in the 1970s after that Sinti revival.",
      "The Documentation and Cultural Centre of German Sinti and Roma, Heidelberg, holds a library of about 15,000 media units: 600 years of German Sinti and Roma history, the Porajmos, civil rights after 1945, literature in Romanes. From 24 January 2019 it also hosts RomArchive.",
    ],
  },
  hungarian: {
    extraAbout: [
      "Magyar nóta and the brács.",
      "Magyar nóta sits in the same café book as verbunkos and csárdás: authored urban song and dance pieces, carried by a Romani string band.",
      "The primás leads. The brács (viola / kontra) answers with chordal rhythm.",
      "Limberger’s note on the Hankó–Boross tape: in this practice the band follows the speed and position of the primás’s bow — not a fixed written pulse.",
      "Tempo can slow and speed without a count-in. That is why a brács player who cannot see the bow arm is a challenge.",
      "A clean Hankó–Boross home tape became a teaching copy in Budapest.",
    ],
  },
  "holland-hungary": {
    extraAbout: [
      "Western “Hungarian” ≠ Budapest book.",
      "Limberger (Manouche; Jimmy Grant interview, https://youtu.be/CSGObB0WIqw): Western Sinti/Manouche often say they play Hungarian music, but mean D-minor restaurant tunes that are largely Russian, sometimes Jewish or Hungarian — without Hungarian language or the Budapest craft. The Dutch café primás line on this page (Veres, Mirando, Serban) is the restaurant book on the road. The Manouche guitar camps are another world. Same word on a poster; not the same right hand. Full nóta craft on the Hungarian style page.",
    ],
  },
  "gypsy-jazz": {
    extraAbout: [
      "Separate from the café book.",
      "Limberger treats Django’s project as separate from Magyar nóta / Romanian / Balkan café and village styles. Django wanted jazz. Occasional “Hungarian”-flavoured or Russian romance tunes in the wider circuit are not the Budapest band. Limberger’s own road: Manouche family → violin recovery → Budapest nóta study — two chairs, one musician. Family page: Limberger. Jimmy Grant interview, https://youtu.be/CSGObB0WIqw.",
    ],
  },
};

export const FAMILY_PATCHES: Record<string, Record<string, unknown>> = {
  "papazov": {
    "history": [
      "Bulgarian Romani wedding music found a public face in Ivo Papazov (b. 1952). Clarinet, 9/8 and 7/8, a floor that never stopped being a wedding.",
      "Carol Silverman gives his birth name as Ibryam Hapazov. He founded Orkestŭr Trakiya, the “Orchestra from Thrace”, with his cousin Neshko Neshev. In the 1970s and 1980s, she writes, it was the most famous band in Bulgaria, and patrons waited months or even years to book it. Cottrell dates the band to 1974. Yuri Yunakov joined it in the early 1980s. Silverman notes that all the instrumentalists were Turkish-speaking Muslim Roma. Sources spell the surname both Papazov and Papasov.",
      "Cottrell: his family background is a mixture of Turkish and Romani. His paternal relatives were Turkish-speaking zurna players from what is now northern Greece, and he learned both the clarinet and the zurna as a child. Cottrell describes wedding music as rooted in Bulgarian narodna muzika but infused with Greek, Macedonian, Serbian, Turkish and Romani music and with rock and jazz. It calls for great individual virtuosity, fast tempos and heavy amplification, and Cottrell calls Papazov its most widely recognised star.",
      "Silverman: purists called wedding music kitsch, and the socialist government prohibited it and kept it out of state media and festivals. Its absence from official media helped it spread through unofficial ones. In the 1980s the state policy of mono-ethnism went with a ban on kyuchek, forced name changes among Muslims and bans on the Turkish and Romani languages and on the zurna. By the mid-1980s wedding musicians faced prohibitions, harassment, fines and prison. Trakiya’s members were singled out as examples: their cars’ licence plates were confiscated, and they were fined, beaten and jailed. In prison their heads were shaved and they were made to break rock and dig canals. Ágoston dates the campaign to 1984–1989 and says Papazov and his musicians were arrested twice in that time for playing kyuchek.",
      "Silverman quotes Papazov on the trials: “In sum, they wanted to slap the hand of Romani and Turkish folklore to show that, look, the greatest artists are in jail—the rest of you, be careful.” Silverman reports his recollection that no law existed about kyuchek, so the charges had to be invented: hooliganism and, in his words, “political propaganda”. Cottrell, citing Buchanan, reports that he was imprisoned for “speaking Turkish in public and propagandising Turkish music”.",
      "Travel from Bulgaria to Yugoslavia was prohibited in the 1980s. Silverman reports Papazov saying that he and the Macedonian Romani musician Ferus Mustafov swapped tunes over the telephone. Ágoston adds that the British impresario Joe Boyd of Hannibal Records organised a sponsored tour of Trakiya in Europe and the United States, and that Papazov defined his music as balkanski dzhaz, “Balkan jazz”. Silverman’s book on the 1991 album Balkanology argues that it reached world audiences just as communism fell in Eastern Europe."
    ],
    "members": [
      {
        "name": "Ivo Papazov",
        "years": "b. 1952",
        "role": "Clarinet",
        "artistSlug": "ivo-papazov",
        "note": "Kardzhali school."
      },
      {
        "name": "Neshko Neshev",
        "role": "Co-founder of Trakiya (cousin)",
        "note": "Silverman, 2007."
      },
      {
        "name": "Yuri Yunakov",
        "role": "Joined Trakiya in the early 1980s",
        "note": "Silverman, 2007."
      }
    ]
  },
  "kolpakov": {
    "history": [
      "The Kolpakov family teaches the semistrunnaya — seven-string guitar, tabor song, choir memory. The trio is the public form of a domestic craft.",
      "Petra Gelbart (RomArchive): Moscow’s Romani theatre has been the hub of several musical dynasties, and the Kolpakovs are one of them. Alexander (Sasha) Kolpakov, born in 1943, was a seven-string guitarist, composer and singer. He passed the seven-string tradition on to his nephew Vadim.",
      "The family’s own site gives Alexander’s birth as 15 February 1943 in Buzuluk, in the Orenburg region, into a settled family of Servy, a Romani group found mainly in Ukraine and Russia. His mother sang well, and an uncle on her side, Konstantin Volshaninov, was a professional guitarist, singer and ensemble leader. He began playing the seven-string guitar at eleven and never had systematic formal training. At seventeen he played in one of the small Romani ensembles that were very popular across the Soviet Union in the 1960s and 1970s. Drafted in 1964, he was assigned to direct a military band.",
      "After his service he joined the Romen Theatre in Moscow, but left in 1968 after a year. He then spent nearly a decade touring with Romani ensembles, among them those of his uncle Volshaninov and of Nikolay Zhemchuzhny. In 1977 he returned to Romen and soon became its musical director, a post he held for nearly thirty years. The site compares the role to that of the choir leaders of the pre-revolutionary choirs: guitar in hand, the director guided singers and instrumentalists as they performed. In 1990 he founded the Kolpakov Trio. The same site gives his death as 13 November 2025, in Moscow. A notice on rroma.org, dated 14 November 2025, says he had died the day before.",
      "Vadim learned from his uncle and also attended the theatre’s Gilori (“Little Song”) school. In his words to RomArchive (translated from Romani), the school had classes in stage speech, acting, dance, singing and musical instruments. “We did not have many instrumental classes – all the boys wanted to play the guitar.” There was also a class in the Romani language, in which students spoke different dialects but understood one another. The Zingaresca ensemble’s own biography says Vadim joined the theatre at fifteen and worked there for eight years as lead guitarist, actor and dancer.",
      "RomArchive: the Kolpakovs travelled widely, together and separately, and appeared as soloists in Madonna’s Sticky & Sweet tour of 2008–2009. It says their advocacy led Madonna to make a statement on Romani rights in Romania. Alexander’s grandson, the guitarist Sasha Kolpakov Jr., became Vadim’s protégé. The three have played repertoire from centuries-old Romani pieces and Western art music to popular styles and their own compositions."
    ],
    "members": [
      {
        "name": "Kolpakov Trio",
        "years": "from 1990",
        "role": "Seven-string guitar, voice",
        "artistSlug": "kolpakov-trio",
        "note": "Founded by Alexander Kolpakov in 1990 (vadimkolpakov.com)."
      },
      {
        "name": "Alexander (Sasha) Kolpakov",
        "years": "1943–2025",
        "role": "Seven-string guitar, voice, composer",
        "note": "Born in Buzuluk. Musical director of the Romen Theatre for nearly thirty years (vadimkolpakov.com; RomArchive)."
      },
      {
        "name": "Vadim Kolpakov",
        "role": "Seven-string guitar — nephew and pupil",
        "note": "RomArchive."
      },
      {
        "name": "Sasha Kolpakov Jr.",
        "role": "Guitar — Alexander’s grandson",
        "note": "RomArchive."
      }
    ]
  },
  "loyko-house": {
    "history": [
      "Loyko formed in 1990 and carried Russian Romani violin and song onto the world-music circuit. Another chair of the same eastern family as the Kolpakovs, not the same family.",
      "Loyko was founded in 1990 by the violinist Sergei Erdenko, at first as a duo with Igor Staroseltsev (ORF; World Music Central). Sources differ on whether it began in Dublin or in London, so this page names no city. The name comes from a character in Maxim Gorky’s story “Makar Chudra”. Erdenko describes Loyko as a gifted violinist who played so soulfully that birds sat on his shoulders and sang along (Ruskeala Symphony festival).",
      "World Music Central: Erdenko came from a Romani musical family, trained on the violin and later studied acting at GITIS in Moscow. Before Loyko he formed a duo with his classmate Alexey Paperniy, exploring Romani and Jewish repertoire. He joined Moscow’s Romen Theatre, worked with the director Mark Rozovsky and played the musician Sashka in a production of Kuprin’s Gambrinus. He came to see the violin as a dramatic voice that can say more than a script.",
      "Ireland became an important base, and Celtic elements entered the repertoire (World Music Central). ORF gives the first album as Live in Concert, in 1993. After about ten years abroad Erdenko returned to Russia in 2000 and formed a new line-up with the guitarist Alexey Bezlepkin, the violinist Georgiy Osmolovsky and his niece Leonsia Erdenko. Later the group became a trio again: with the guitarist Mikhail Savichev and the violinist Vladimir Bessonov, and from 2011 with Artur Gorbenko in Bessonov’s place (ORF).",
      "Erdenko treated the trio as a form of musical theatre, in which improvisation, virtuosity and the interplay of the players carry dramatic weight. Alongside Romani repertoire it drew on classical music, jazz and rock. ORF adds klezmer, Celtic and Irish music, flamenco and east European folklore. RIA Novosti (28 September 2026; translated from Russian) and World Music Central report that Erdenko died on 25 September 2026, aged 67, after a long illness."
    ],
    "members": [
      {
        "name": "Loyko",
        "years": "formed 1990",
        "role": "Violin, guitar, voice",
        "artistSlug": "loyko"
      },
      {
        "name": "Sergei Erdenko",
        "role": "Violin — founder",
        "note": "World Music Central, 2026."
      },
      {
        "name": "Igor Staroseltsev",
        "role": "Partner in the first duo of 1990",
        "note": "ORF; World Music Central."
      }
    ]
  },
  "nikolic-lakatos": {
    "history": [
      "Ruža Nikolić-Lakatos (1945–2022), Austrian Lovara singer. Hemetek; ICH Austria 2011.",
      "The Lovara take their name from an old trade: Lovara means horse-traders. According to the Austrian UNESCO Commission they came to what is now Austria about 150 years ago from Slovakia and Hungary, and settled around Vienna and in Burgenland. Under National Socialism most of them were murdered, and the oldest generation, which carried the language and the songs, was hit hardest. After the war many families hid that they were Roma, and in many families Romani was no longer passed on as the mother tongue.",
      "Lovara songs fall into two main kinds, the slow lyrical song and the dance song, and new ones are still made. The commission names Mongo Stojka, Ceija Stojka and Ruža Nikolić-Lakatos among the outstanding singers. In 2011 the songs of the Lovara were entered on Austria’s list of intangible cultural heritage, on her initiative.",
      "The Music and Minorities Research Center in Vienna writes that she repeatedly appeared as an “ambassador of Romani culture”, and that her career mirrors the Roma movement in Austria. She wrote the “Oberwart Song”, Phurde bajval phurde, five days after the bomb attack in Oberwart. Ursula Hemetek followed her work for more than thirty years, and the centre holds over 100 hours of recordings, the first from 25 October 1989. The Phonogrammarchiv of the Austrian Academy of Sciences also holds recordings of her, including some from as early as 1960. A digital exhibition, Ružake gila, built with her family in 2023–2025, presents selected songs with recordings, words and translations."
    ]
  },
  "monje": {
    "history": [
      "José Monje Cruz (1950–1992), of Gitano family from San Fernando. Camarón de la Isla remains the measure of flamenco singing in the late twentieth century.",
      "The Biblioteca Nacional de España writes his surname Monge. It says that Manolo Caracol recognised his talent in 1962 and encouraged him to enter the cante contest at the Festival de Montilla, which he won, and that he reached Madrid at sixteen, where he met Paco de Lucía. His first record with Paco de Lucía was Al verte las flores lloran, in 1968, and they went on to make further LPs together.",
      "In 1979 he made La leyenda del tiempo, his first record without Paco de Lucía and his first with the guitarist Tomatito. It used instruments new to flamenco, among them bass, drums, keyboards and electric guitar. It sold only about six thousand copies at first, yet the library calls it a turning point that opened the way for young flamenco musicians. Answering critics, he is quoted as saying: “Flamenco is made, but on what is made you can keep creating without cheating, without falsifying.” He died in Badalona on 2 July 1992, and about fifty thousand people came to his funeral in San Fernando (Biblioteca Nacional de España, translated from Spanish)."
    ]
  },
  "pavon": {
    "history": [
      "Pastora Pavón (1890–1969), La Niña de los Peines, Seville. A Gitana cantaora who set a standard for cante that later generations still study.",
      "Her name was Pastora María Pavón Cruz. She was born in Seville on 10 February 1890 and died there on 26 November 1969. Her recordings, all on 78 rpm discs, cover forty years, from 1910 to 1950, and more than 170 cantes, among them seguiriyas, soleá, tientos, tarantas, bulería, malagueñas, sevillanas and saetas. The Andalusian government has declared them a cultural asset (bien de interés cultural).",
      "The same text says that critics called her the most complete and outstanding cantaora of her time. Among her friends were the composer Manuel de Falla, the poet Federico García Lorca and the painter Julio Romero de Torres. She worked with guitarists including Melchor de Marchena, Ramón Montoya and Niño Ricardo. The decree stresses her place as a woman and a Gitana in the flamenco world (Junta de Andalucía, translated from Spanish)."
    ]
  },
  "amaya": {
    "history": [
      "Carmen Amaya was born in Barcelona in 1913, Gitana. Her footwork and presence took flamenco dance around the world. The public image of baile gitano in the twentieth century is still, in part, hers.",
      "She was born in the Somorrostro quarter of Barcelona and began to dance as a child in the city’s taverns, accompanied by her father, a guitarist. In the late 1920s she joined the company of Raquel Meller. She danced in Paris in 1929, and then toured Europe, South America, the United States and North Africa, and acted in films, among them María de la O (1936) and Los Tarantos (1963). She was self-taught. Visit Empordà describes a passionate, instinctive style, with emotion, tension and freedom of movement, a fast and exact zapateado, and sometimes trousers instead of the usual dress.",
      "On 13 December 1942 she danced in the Main Hall of Carnegie Hall in New York. The programme billed “Carmen Amaya and her troupe of Gypsy Dancers and Musicians”, with the guitarist Sabicas and the dancer Antonio Triana. She came to live in Begur in Catalonia in 1961, and died there on 19 November 1963, the day after the town named her an adopted daughter (Visit Empordà; Carnegie Hall)."
    ]
  },
  "gronfors": {
    "history": [
      "Hilja Grönfors: singing men’s songs in front of older men can insult; she later performs both because secrecy now risks loss. Latšo Džinta.",
      "In 1996, at a Romani language teacher course, she found that none of the twelve musical students could sing even one song from beginning to end, and she decided to stop keeping her songs to herself. She then drove across Finland in her own car and met older men and women from many Kaale families. She wrote the words down by hand and kept the melodies in memory, because she did not read notation. About 130 songs are now recorded, some of them notated at the Sibelius Academy in two songbooks (Uniarts Helsinki).",
      "The Kaustinen Folk Music Festival names her as the person most associated with Finnish Roma music today. The history of the tradition she collected is on the Finnish Kaale page and in its history chapter."
    ]
  },
  limberger: {
    history: [
      "Tcha Limberger’s site: born into a Belgian family of Manouche musicians. Grandfather Piotto Limberger, violinist and bandleader. Father Vivi Limberger, singer and guitarist, recorded and toured with Fapy Lafertin and the band Waso. Tcha studied Magyar nóta in Budapest with primás Horvát Béla, a Sinti player of the Hungarian restaurant book. The two families stay distinct.",
      "The Fiddle Channel, 2020, Hungarian Gypsy Music?: Tcha speaks at the end. Auto-caption wrote “Charlinberger.” This is his family page. He told the film Magyar nóta is high-level music making; it may be artificial folk and still be incredible; most Romani people play the music of the country they live in. The family stays Manouche. The book stays Hungarian.",
      "Jimmy Grant interview (https://youtu.be/CSGObB0WIqw): Tcha on Magyar nóta vs village music, on Western “Hungarian” menus, on Django kept separate, on Transylvania multi-repertoire work. Style history thickened from that interview. Brács teaching tape he points to: Hankó / Boross — see the Boross family (https://youtu.be/8Mw2Ay4FBSE).",
      "DjangoBooks 2005 adds chairs Tcha’s site does not name (Storro, Jan, Sas van Gent). Those are listed under Later. Whether Fapy is uncle or cousin also is listed under Later. Ferret of Paris is a different family. Living dates: Gypsy Jazz Hub.",
      "On 9 December 2020 Tcha uploaded a clean transfer of Hankó Ferenc (brács) and Boross Lajos (violin). A home tape from a Dutch tour in the 1960s, Limberger believes. He writes that hearing it made him go to Budapest to learn the style. The Boross family holds that recording. This family stays Manouche.",
    ],
    extraNeighbourSlugs: ["boross"],
    neighboursNote:
      "Boross is Hungarian Roma café violin. Limberger kept the tape. Not the same kinship.",
  },
  bajramovic: {
    history: [
      "Šaban Bajramović (1936–2008), Niš. A popular Romani voice of Yugoslavia, not a brass primás. The songs outlived the rooms.",
      "Library of Congress Homegrown, 16 May 2019: Eva Salina and Peter Stan played that Serbian Roma song-world in Washington. Peter “Perica” Stan is a Serbian/Romanian Roma accordionist. Eva Salina is an American interpreter of Vida Pavlović and of Šaban — a neighbour of this family, not a member.",
      "He was born in Niš on 16 April 1936 (AllMusic; his producer Dragi Šestić also confirms Niš and 1936). He was orphaned in the Second World War and left school after four years. He lived on his wits and sang at local Romani festivities (The Independent; AllMusic).",
      "At eighteen he deserted from the Yugoslav army to find a girl he loved. He could not read or write, so he could not write to her (Šestić, World Music Central). Sources give the prison sentence as five years or five and a half, so this page does not choose. They agree that he spent a year on Goli Otok. There, he said, he learned to read and write, and he played with the prison band (The Independent; The Guardian; AllMusic). Šestić adds that he kept goal for the prison football team and was known as the Black Panther.",
      "AllMusic: he left prison in 1959 and began to sing in the nightclubs and at the weddings of Niš. His first single, “Pelno me san”, came out in 1964. The Independent translates the title as “I Am Imprisoned” and names his band as the Black Mambas. By his own estimate he composed about 700 songs, among them “Rovena”, “Geljan dade” and “Bele ruže” (AllMusic).",
      "His success peaked in the 1970s. By the early 1990s competition from turbofolk and piracy had undermined him, and his profile crashed during the Balkan war (The Independent). Šestić, an Amsterdam-based Bosnian producer, found him again, and in 2001 they recorded A Gypsy Legend with Mostar Sevdah Reunion. It opened an international career. He toured the United States in 2004, his first and only tour there (AllMusic), and he was a guest on Fanfare Ciocărlia’s Queens and Kings (2007; The Independent). The album Saban appeared weeks before he died of heart failure at his home in Niš on 8 June 2008 (The Guardian; AllMusic).",
    ],
  },
  kocani: {
    summary:
      "Romani brass from Kočani. Naat Veliov, trumpet. Public name in the 1990s. Macedonian cousin of Guča and Zece Prăjini.",
    history: [
      "The Kočani Orkestar began as town wedding brass (1930s in family memory) and became a European festival name in the 1990s.",
      "Macedonian notices name Naat (Neat) Veliov as trumpet and leader: born Kočani, 25 May 1957, grandfather Ahmet on trumpet. English Wikipedia: he led until 2000; later line-ups kept the name. Two public names (King Naat Veliov Original Kočani Orkestar and Kočani Orkestar on Crammed) are not two families.",
      "Crammed Discs, the band’s label, gives its own account. The orchestra comes from the town of Kočani and was founded by the trumpet player Naat Veliov. It surprised Western audiences in 1997 with L’Orient est rouge. Its sound rests on a rhythm section of a drummer and four tubas, and on asymmetrical rhythms in 7/8 and 9/8, which the label says are called aksak in traditional Turkish music. The original repertoire drew on tunes from different parts of the Balkans and on Turkish and Bulgarian rhythms, with a hint of Latin colour. The label also says that such brass bands were created in the nineteenth century in imitation of the military bands of the Turkish janissaries.",
      "In the label’s telling, the album Alone at My Wedding came after a rejuvenated line-up took over: Veliov left and formed a separate band, Naat Veliov’s Original Koçani Orkestar. The new repertoire took in the “salon music” played at wedding parties in Macedonia, with darbuka, banjo and clarinet added to the brass. The label lists a cover of its tunes by Zach Condon of Beirut, a track in the film Borat, and a visit to Bucharest to join Taraf de Haïdouks on the live album Band of Gypsies. The label’s spelling is Koçani. This page keeps Kočani.",
    ],
    members: [
      {
        name: "Naat Veliov",
        years: "b. 1957",
        role: "Trumpet",
        artistSlug: "naat-veliov",
        note: "Kočani, 25 May 1957. Macedonian notices.",
      },
      {
        name: "Kočani Orkestar",
        years: "public 1990s",
        role: "Brass orchestra",
        artistSlug: "kocani-orkestar",
      },
    ],
  },
  bila: {
    summary:
      "Rom-pop from the Czech-Slovak lands. Věra Bílá took Romani-language song to a public stage with backbeat and guitar.",
    history: [
      "Věra Bílá (22 May 1954, Rokycany – 12 March 2019, Plzeň). Giňa clan. Father Karol/Karel Giňa, singer. Birth name / alternative Věra Giňová (RomArchive). Heart attack; Faculty Hospital Plzeň (iDNES / Radio Prague).",
      "Kale took public form in 1995 (RomArchive, Inka Jurková): related young men of Rokycany — Emil “Bišu” Miko, Emil “Pupa” Miko, Jan Dužda, Deziderius Lučka, Milan Kroka (later Marek Miko). Genre they named: Rom-pop. Songs in Romani, also Czech and Slovak.",
      "Earlier private/local band from 1986 (Emil Miko, Paměť národa). First CD: Miko says 1995; RomArchive files RomPop 1996 — both stand. Kale Kalore 1998. Split 2005: Kale continued without her (RomArchive). Film Black and White in Colour 1999 (Mira Erdevicki-Charap).",
      "From the 1990s, Věra Bílá & Kale put Romani-language identity on a festival stage after decades when the slow songs stayed inside the settlement.",
      "Ida Kelarová is a neighbour of this family. Dežo Dužda sat in Kale then Romano Rat with Kelarová — a hinge chair, not a merger. “Queen of Romany” and Ella Fitzgerald comparisons are journalists’ lines, not a community crown.",
    ],
    members: [
      {
        name: "Věra Bílá",
        years: "1954–2019",
        role: "Voice, Rom-pop",
        artistSlug: "vera-bila",
        note: "Giňa clan. Born Věra Giňová, Rokycany. Died Faculty Hospital Plzeň.",
      },
      {
        name: "Kale",
        years: "public form 1995",
        role: "Rom-pop",
        note: "Emil “Bišu” Miko, Emil “Pupa” Miko, Jan Dužda, Deziderius Lučka, Milan Kroka (later Marek Miko). RomArchive.",
      },
    ],
  },
  czinka: {
    quotes: [
      {
        lang: "hu",
        original:
          "Czinka Panna, Cinka (Sajógömör, 1711 – ? , 1772 ? ): cigányzenész. Atyja is zenész volt. Zenére pártfogója, Lányi János földbirtokos taníttatta Rozsnyón. 1730-ban férjhez ment egy nagybőgőshöz, vele és két zenész sógorával hozta létre korának egyik legnépszerűbb cigánybandáját. Hiteles műve nem maradt fenn. A híres ~-nóta kétségtelenül 19. sz.-i alkotás, úgyszintén mindazok a dallamok, amelyeket Fáy István és Káldy Gyula az ő neve alatt adtak közre. Ugyanez áll a Rákóczi-indulóra is, amely ugyancsak nem ~ műve, hanem a 19. sz. elejének reprezentáns m. hangszeres darabja.",
        en: "Czinka Panna, Cinka (Sajógömör, 1711 – ?, 1772?): gypsy musician. Her father was also a musician. Her patron, the landowner Lányi János, had her taught violin in Rozsnyó. In 1730 she married a double-bassist; with him and two musician brothers-in-law she formed one of the most popular gypsy bands of her time. No authentic work survives. The famous Czinka-nóta is certainly a nineteenth-century piece, as are the tunes Fáy István and Káldy Gyula issued under her name. The same holds for the Rákóczi March, which is not her work but a representative Hungarian instrumental piece of the early nineteenth century.",
        nl: "Czinka Panna, Cinka (Sajógömör, 1711 – ?, 1772?): muzikante. Haar vader was ook muzikant. Haar mecenas, grootgrondbezitter Lányi János, liet haar in Rozsnyó viool leren. In 1730 trouwde zij met een contrabassist; met hem en twee muzikante zwagers vormde zij een van de populairste bands van haar tijd. Er is geen authentiek werk bewaard. De bekende Czinka-nóta is zeker negentiende-eeuws, evenals de deuntjes die Fáy en Káldy onder haar naam uitgaven. Hetzelfde geldt voor de Rákóczi-mars, die niet van haar is maar een Hongaars instrumentaal stuk uit het begin van de negentiende eeuw.",
        credit: "Magyar életrajzi lexikon / MEK — Czinka Panna, Cinka",
      },
    ],
  },
  magyari: {
    history: [
      "Magyar életrajzi lexikon (Arcanum): Magyari Imre, born Debrecen 10 September 1894, died Budapest 27 April 1940; cigányprímás. Father, id. Magyari Imre, a named Debrecen primás. Violin at the Debrecen conservatory with Füredi József. Gold medal at a Budapest primás competition at nine. Moved to Budapest in 1916 and formed his own orchestra. From 1920 until his death he played at the Hungária Szálló restaurant. Tours: England, Italy, the Netherlands. Recordings survive. A csárdás, Baj van, nagy baj…, was still known when the lexicon was printed.",
      "The lexicon is the original for that career. Extra chairs once printed here from the grave register (Siófok 1909, Radics Béla, Royal Szálló, Magyar Rádió from 1925) did not come back from that register this pass. They are listed under Later until the original lines are in hand again.",
      "Hungarian Wikipedia prints 12 September 1894. The lexicon prints the 10th. This page files the 10th. The 12th is listed under Later. This is not Toki Horváth Gyula of Kaposvár.",
    ],
    quotes: [
      {
        lang: "hu",
        original:
          "Magyari Imre (Debrecen, 1894. szept. 10. – Bp., 1940. ápr. 27.): cigányprímás. Atyja, id. ~ Imre neves prímás volt Debrecenben. Hegedűtanulmányokat a debreceni konzervatóriumban folytatott Füredi Józsefnél. 9 éves korában aranyérmet nyert a bp.-i prímásversenyen. 1916-ban Bp.-re költözött és önálló zenekart alakított. 1920-tól haláláig a Hungária Szálló éttermében muzsikált, közben több ízben megfordult külföldön, nagy sikerrel szerepelt Angliában, Olaszo.-ban és Hollandiában. Játékát szépszámú lemezfelvétel őrzi, szerzeményei közül néhány (Baj van, nagy baj… c. csárdás) ma is ismert.",
        en: "Magyari Imre (Debrecen, 10 September 1894 – Budapest, 27 April 1940): gypsy primás. His father, Magyari Imre Sr., was a well-known primás in Debrecen. He studied violin at the Debrecen conservatory with Füredi József. At nine he won a gold medal at the Budapest primás competition. In 1916 he moved to Budapest and formed his own orchestra. From 1920 until his death he played in the restaurant of the Hungária Hotel, and toured abroad with success in England, Italy and the Netherlands. Numerous recordings survive; among his pieces the csárdás Baj van, nagy baj… was still known.",
        nl: "Magyari Imre (Debrecen, 10 september 1894 – Boedapest, 27 april 1940): primás. Zijn vader, id. Magyari Imre, was een bekende primás in Debrecen. Viool aan het conservatorium van Debrecen bij Füredi József. Op zijn negende goud op de primás-wedstrijd in Boedapest. In 1916 naar Boedapest, eigen orkest. Van 1920 tot zijn dood speelde hij in het restaurant van het Hungária Hotel; succes in Engeland, Italië en Nederland. Er zijn veel platen; de csárdás Baj van, nagy baj… was toen het lexicon verscheen nog bekend.",
        credit: "Magyar életrajzi lexikon, Arcanum",
      },
    ],
  },
  jaroka: {
    history: [
      "Id. Járóka Sándor was born 16 February 1922 in Kisvárda and died in Budapest on 11 April 1984. Magyar életrajzi lexikon (Arcanum): Népművészet Mestere, 1955. From 1932 a leading primás of the aranyosi Rajkó orchestra — the lexicon’s wording. Own ensemble from 1947. From 1952 he led the Interior Ministry artists’ folk orchestra. In 1958 he formed a new band and later opened the rebuilt Fortuna étterem with it. A six-week American tour in 1971 with a seven-piece band — Karádi Katalin and Svéd Sándor sang with them, as the lexicon spells the names. Six months in 1976 at the new Budapest restaurant in Detroit; in 1978 the Magyar Falu restaurant there also opened with his orchestra.",
      "The 100 Tagú Cigányzenekar’s own history: founded 1985 as a tribute to the late Sándor Járóka Sr., “King of the Prímás.” Roma musicians gathering to honour a master — that is the origin story the orchestra prints.",
      "His son, ifj. Járóka Sándor, was born in Budapest on 30 September 1954. Fidelio: Magyar Érdemrend lovagkeresztje, 20 August 2003. In 1994, in the United States, Romani musicians crowned him king of the primás, as they had his father. Diabetes; coma from 27 February 2004; he did not wake. Died 18 September 2007. Buried beside his father in the New Public Cemetery, Rákoskeresztúr. The 100 Tagú played at the grave, with Boross Lajos among the leaders. One joint record of father and son exists. Further chairs wait until they are sourced.",
    ],
    quotes: [
      {
        lang: "hu",
        original:
          "Járóka Sándor, id. (Kisvárda, 1922. febr. 16. – Bp., 1984. ápr. 11.): prímás, zenekarvezető, a Népművészet Mestere (1955). 1932-től az aranyosi Rajkó-zenekar egyik vezető prímása. 1947-ben megalakította saját együttesét. 1952-től a Belügymin. Művészegyüttes népi zenekarát vezette. 1958-ban új zenekart alakított s később ezzel nyitotta meg kapuit az újjáépített Fortuna-étterem. 1971-ben hathetes amerikai körutat tett héttagú együttesével, ahol Karádi Katalin és Svéd Sándor is énekelt zenekarával. 1976-ban hat hónapig Detroitban, az akkor megnyílt Budapest étteremben muzsikált, 1978-ban ugyanott a Magyar Falu étterem is az ő zenekarával nyílt meg.",
        en: "Járóka Sándor Sr. (Kisvárda, 16 February 1922 – Budapest, 11 April 1984): primás, bandleader, Master of Folk Art (1955). From 1932 one of the leading primáses of the Aranyos Rajkó orchestra. In 1947 he formed his own ensemble. From 1952 he led the folk orchestra of the Interior Ministry artists’ ensemble. In 1958 a new band, with which he later opened the rebuilt Fortuna restaurant. In 1971 a six-week American tour with seven players; Karádi Katalin and Svéd Sándor also sang with them. In 1976 six months at the new Budapest restaurant in Detroit; in 1978 the Magyar Falu restaurant there also opened with his orchestra.",
        nl: "Járóka Sándor sr. (Kisvárda, 16 februari 1922 – Boedapest, 11 april 1984): primás, orkestleider, Meester van de Volkskunst (1955). Vanaf 1932 een van de leidende primáses van het Aranyos-Rajkó-orkest. In 1947 eigen ensemble. Vanaf 1952 het volksorkest van het kunstenaarsensemble van Binnenlandse Zaken. In 1958 een nieuwe band, waarmee hij later het herbouwde Fortuna-restaurant opende. In 1971 zes weken Amerika met zeven man; Karádi Katalin en Svéd Sándor zongen mee. In 1976 zes maanden in Detroit, restaurant Budapest; in 1978 opende daar ook Magyar Falu met zijn orkest.",
        credit: "Magyar életrajzi lexikon, Arcanum",
      },
    ],
  },
  "toki-horvath": {
    history: [
      "Magyar életrajzi lexikon (Arcanum): Toki Horváth Gyula (Kaposvár, 17 September 1920 – Munich, 13 October 1971), cigányprímás, Master of Folk Art 1954. From the age of five, second primás in his hometown’s best orchestra. From autumn 1931 a leader of the Budapest rajkó orchestra; with that band he played in England, Germany and France, 1935–38. Own orchestra from 1938. First leading primás of the 32-member Fővárosi Népizenekar, formed 15 December 1950. In 1954 his orchestra played in Moscow at the Tchaikovsky Hall, in Kyiv, and in other Soviet cities. Hungarian folk song first took a large place in his programmes. In 1956 a Western European tour; he did not return. He lived in Munich, with shorter and longer interruptions, until his death.",
      "The Népművészet Mesterei register page that once carried the same career did not open this pass. The lexicon is the original in hand. A 2025 liner note that after Magyari Imre’s death in 1940 he was called “King of the Gypsies” is not in the lexicon. That crown is listed under Later.",
      "This is not Ernő Toki Balogh, named on the 100 Tagú page as the band József Sárközi jr. played with in Spain at ten. Same professional world. Different chair.",
    ],
    quotes: [
      {
        lang: "hu",
        original:
          "Toki Horváth Gyula (Kaposvár, 1920. szept. 17. – München, 1971. okt. 13.): cigányprímás, a népművészet mestere (1954). 5 éves korától másodprímás szülővárosa legjobb zenekarában. 1931 őszétől a bp.-i rajkózenekar egyik vezetője. E zenekarral szerepelt Angliában, Német- és Franciao.-ban (1935-38). 1938-tól saját zenekarával lépett fel. Első vezető prímása az 1950. dec. 15.-én alakult 32 tagú Fővárosi Népizenekarnak. 1954-ben zenekarával Moszkvában a Csajkovszkij-teremben, Kijevben és más szovjet városokban adott hangversenyeket. Az ő zenei repertoárjában jutott először jelentős szerephez a magyar népdal. 1956-ban zenekarával Ny-európai körútra indult és nem tért vissza. Haláláig – hosszabb-rövidebb megszakításokkal – Münchenben élt.",
        en: "Toki Horváth Gyula (Kaposvár, 17 September 1920 – Munich, 13 October 1971): gypsy primás, Master of Folk Art (1954). From the age of five, second primás in the best orchestra of his hometown. From autumn 1931 a leader of the Budapest rajkó orchestra; with that band he appeared in England, Germany and France (1935–38). From 1938 he played with his own orchestra. First leading primás of the 32-member Capital Folk Orchestra formed on 15 December 1950. In 1954 concerts in Moscow at the Tchaikovsky Hall, in Kyiv and other Soviet cities. Hungarian folk song first took a large place in his programmes. In 1956 a Western European tour; he did not return. Until his death he lived in Munich, with shorter and longer interruptions.",
        nl: "Toki Horváth Gyula (Kaposvár, 17 september 1920 – München, 13 oktober 1971): primás, Meester van de Volkskunst (1954). Vanaf zijn vijfde tweede primás in het beste orkest van zijn stad. Vanaf najaar 1931 leider van het Boedapestse rajkó-orkest; daarmee in Engeland, Duitsland en Frankrijk (1935–38). Vanaf 1938 eigen orkest. Eerste leidend primás van het 32-koppige hoofdstedelijk volksorkest, opgericht 15 december 1950. In 1954 Moskou (Tsjaikovski-zaal), Kiev en andere Sovjetsteden. Hongaars volkslied kreeg bij hem voor het eerst een grote plaats. In 1956 een West-Europese tournee; hij keerde niet terug. Tot zijn dood woonde hij, met onderbrekingen, in München.",
        credit: "Magyar életrajzi lexikon, Arcanum",
      },
    ],
  },
  boross: {
    history: [
      "HVG / MTI, 9 July 2014: Lajos Boross died in hospital on Tuesday night, aged 89 — so born 1925. Confirmed to RomNet by Beke Farkas Nándor, president of the 100 Tagú. Violin from the age of five, first from his father Boross Géza, then from Rácz Laci, “prímáskirály.” 1938–40 in the Öreg Rajkók; already on Hungarian Radio. 1940–42 at the Music Academy, teacher Zatureczky Ede.",
      "At seventeen he formed his own orchestra at the Trombitás étterem in Buda. Kodály Zoltán backed his appointment as leading primás of the Állami Népi Együttes in 1950. Népművészet Mestere, 1953. From 1958, leading primás of the Magyar Rádió folk orchestra. Halászbástya étterem, 1972: HVG says he met Yehudi Menuhin there, who asked to play Brahms’s Fifth Hungarian Dance with him; Menuhin later wrote of that playing in The Music of Man. Margitkert on Rózsadomb from 1981.",
      "In 1985, HVG: he was crowned king of the primáses, and the same year became alelnök and főprímás of the newly founded 100 Tagú Cigányzenekar. He stepped down in 1998 for health; kept as örökös, tiszteletbeli főprímás. Kossuth Prize, 2006, for work popularising Romani performing arts. The 100 Tagú English page still names him as the man who conferred the Chief Primás title on Lendvai Csócsi in 1998 — that orchestra’s own wording.",
      "### Hankó Ferenc — the brács beside him (Limberger)",
      "A home tape from a Dutch tour, kept as a teaching copy among Budapest café players.",
      "Tcha Limberger (Belgian Manouche; Limberger family on this archive — not Boross kin) uploaded a clean transfer of a private recording of Hankó Ferenc (brács) and Boross Lajos (violin / primás) on 9 December 2020. Limberger’s own YouTube description (https://youtu.be/8Mw2Ay4FBSE):",
      "The pair were touring in Holland in the 1960s (“I believe”).",
      "After a concert, in someone’s home, they had been drinking and argued. Boross claimed Hankó could not accompany him well if he could not see the bow arm. They stood back to back and played.",
      "The tape is revered among musicians who play Magyar nóta — Limberger calls it “the bible for all brács players.” Every self-respecting Gypsy musician in Budapest has a copy; many circulating copies are distorted. Limberger first heard a bad copy via Koen De Cauter; the clean one came from collector Edely Pitios, from the man who recorded it on a Revox. That hearing, Limberger writes, made him go to Budapest to learn the style.",
      "Spelling: Limberger writes Boros; this archive keeps Boross (also Boros on Hungarian plaques). Same primás.",
    ],
    extraNeighbourSlugs: ["limberger"],
    neighboursNote:
      "Limberger (Manouche; transmitter of the tape, not this family).",
    quotes: [
      {
        lang: "hu",
        original:
          "Elhunyt Boross Lajos Kossuth-díjas prímás, a 100 Tagú Cigányzenekar örökös, tiszteletbeli főprímása. A kórházban ápolt zenész 89 éves korában halt meg kedd éjjel. Boross Lajos ötévesen kezdett hegedülni, kezdetben édesapjától, Boross Gézától, majd Rácz Lacitól, a prímáskirálytól tanult. 1985-ben a prímások királyává koronázták, majd ugyanebben az évben lett az akkor alakult 100 Tagú Cigányzenekar alelnöke és főprímása. A cigány előadóművészet népszerűsítéséért végzett munkásságát 2006-ban Kossuth-díjjal ismerték el.",
        en: "Lajos Boross, Kossuth-prize primás, perpetual honorary főprímás of the 100 Member Hungarian Gypsy Orchestra, has died. The musician, in hospital, died on Tuesday night aged 89. He began the violin at five, first from his father Boross Géza, then from Rácz Laci, the king of primáses. In 1985 he was crowned king of the primáses, and the same year became vice-president and főprímás of the newly founded 100 Member orchestra. In 2006 a Kossuth Prize for work popularising gypsy performing art.",
        nl: "Lajos Boross, Kossuth-prijs-primás en eeuwig erelid-főprímás van het 100-koppige orkest, is overleden. In het ziekenhuis, 89 jaar, dinsdagnacht. Viool vanaf zijn vijfde, eerst van zijn vader Boross Géza, daarna van Rácz Laci, de primás-koning. In 1985 tot koning van de primáses gekroond, hetzelfde jaar vicevoorzitter en főprímás van het nieuwe 100-koppige orkest. In 2006 de Kossuth-prijs voor het uitdragen van de Roma-podiumkunst.",
        credit: "HVG, 9 July 2014, citing Beke Farkas Nándor / RomNet",
      },
      {
        lang: "en",
        original:
          "These revered recordings should be admired and known to all who like Magyar Nota, Hungarian Chanson. They are known to all the musicians who play the style as being the bible for all bracs players.",
        en: "These revered recordings should be admired and known to all who like Magyar Nota, Hungarian Chanson. They are known to all the musicians who play the style as being the bible for all brács players.",
        nl: "Deze vereerde opnamen moeten gekend zijn door ieder die van Magyar nóta houdt, Hungarian Chanson. Voor de muzikanten van de stijl zijn ze de bijbel van alle brács-spelers.",
        credit: "Tcha Limberger, YouTube, 9 December 2020 — Hanko Ferenc and Boros Lajos",
      },
    ],
  },
  santa: {
    history: [
      "Kultura.hu (2 March 2025, eightieth birthday notice): born 2 March 1945 in a Kaposvár cigányzenész dynasty — every ancestor a primás. Died 22 October 2024, aged 79, after a long illness. Father, id. Sánta Ferenc, already led a band in Jászberény at fifteen. Violin from age seven at the local school, with Lehota Dezső — the original order of the name.",
      "Fidelio (2 March 2020, seventy-fifth birthday): in the band at thirteen; later Pécs, then the Liszt Academy from eighteen; violin and teacher diplomas, 1969. First own folk orchestra, 1973. Budapest hotel rooms: Hilton, 1979–81; Átrium Hyatt Tokaj restaurant, 1981–90. First solo recording at Magyar Rádió, 1972. Founding member of the 100 Tagú Cigányzenekar. From 1994, artistic director and leading primás of the Magyar Nemzeti Cigányzenekar — about eighty players in that Fidelio notice.",
      "Awards kultura.hu lists include Liszt Ferenc-díj 2002, Kossuth-díj 2007, Nemzet Művésze 2014, Kossuth-nagydíj 2023, honorary citizen of Budapest 2011 and of Kaposvár 2024. The orchestra’s own team page names Johan János as főprímás and artistic director from 1 January 2026. That is a named successor, not a Sánta kinship unless a register says so.",
      "Roma Press Center, quoting 100 Tagú, printed 1946–2024. Fidelio’s seventy-fifth birthday on 2 March 2020 and kultura.hu’s eightieth on 2 March 2025 both say 1945. This page files 1945. The 1946 line is listed under Later. Children who graduated the Academy are named only as son (violin) and daughter (piano) — no given names here.",
    ],
    quotes: [
      {
        lang: "hu",
        original:
          "„Az orvos a testet gyógyítja, a cigányzenész pedig a lelket” – vallotta a nyolcvan éve, 1945. március 2-án született ifjabb Sánta Ferenc.",
        en: "“The doctor heals the body, the gypsy musician the soul” — as ifj. Sánta Ferenc, born 2 March 1945, used to say. That is his word cigányzenész, not this archive’s frame.",
        nl: "“De arts geneest het lichaam, de cigányzenész de ziel” — zo zei ifj. Sánta Ferenc, geboren 2 maart 1945. Dat is zijn woord, niet het kader van dit archief.",
        credit: "kultura.hu, 2 March 2025",
      },
    ],
  },
  "kalyi-jag": {
    origin: "Hungarian Roma — Nagyecsed / Budapest, from 1978",
    summary:
      "Kalyi Jag. End of August 1978. Szatmár Roma youth commuting between Nagyecsed and Budapest. The name is from a line of Bari Károly. Inward song, beside the restaurant primás families.",
    history: [
      "Kultura.hu, 5 September 2008, thirty years: the ensemble formed at the end of August 1978, from Szatmár Roma youth commuting between Nagyecsed and Budapest. They took the name from a poem by Bari Károly.",
      "Varga Gusztáv, speaking there for the ensemble: the founding was a “küldetés” — a sending. They meant Roma song and dance to stand in public culture. In 1979 the ensemble received the title Népművészet Ifjú Mestere.",
      "This page files that public group. It does not invent a family tree around the name.",
      "Rombase (Kovalcsik): first Hungaroton record 1987, Gypsy Folk Songs from Hungary. Young Masters of Folk Art 1979; the disc came later. Other public groups of this inward song sit on their own pages: Ternipe, Ando Drom, Rományi Rota, Kanizsa Csillagai. Not the café book.",
      "Katalin Kovalcsik (cigany-zene.hu, 2011; translated from Hungarian) calls Kalyi Jag the most representative ensemble of Hungarian Romani folklore. Its Romani members began making music in workers’ hostels in Budapest. At first the ensemble played mainly in hostels, youth clubs, camps and community centres. It received its licence to operate in 1980. Radio recordings followed, then a first tour abroad, to the Netherlands, in 1981. In 1982 it played for the first time at the táncház meeting in the Budapest Sportcsarnok.",
      "Kovalcsik names the early line-up: Varga Gusztáv (Nagyecsed), Balogh József (Újfehértó), Balogh’s wife Künstler Ágnes (from Budapest, of Hungarian origin) and Balogh Béla (Nagyecsed; 1958–1996). She adds that the Nagyecsed song tradition was only one of the things Kalyi Jag built on. The others were the members’ own family traditions, their schooling, the Romani and non-Romani music they met in the hostels, and the pop of the period.",
      "The first record appeared in 1987, eight years after the Young Masters title, as socialist cultural policy gradually eased its bans. Kovalcsik writes that it was a revelation for Hungary’s Romani population. Thirty thousand copies sold within a month, and in 1989 it went gold. Her discography lists four Hungaroton records: Gypsy Folk Songs from Hungary (1987), Lungoj o drom angla mande (1989), Karingszo me phirav (1992) and O suno (1993).",
      "From 1993 the ensemble took part in the Magnetenshow, a German–Austrian production that invited professional Romani ensembles from several countries. Kovalcsik names Esma Redžepova’s group and the group of the Spanish flamenco dancer María Serrano among them. In six months Kalyi Jag gave 138 concerts in Austria, Germany and Switzerland, with solo, pair and stick-dance choreography as well as songs.",
    ],
    members: [
      {
        name: "Kalyi Jag",
        years: "from 1978",
        role: "Voice, guitar — inward song",
        artistSlug: "kalyi-jag",
        note: "Name from Bari Károly. Kultura.hu, 2008.",
      },
      {
        name: "Varga Gusztáv",
        role: "Speaks for the ensemble at thirty years",
        note: "Kultura.hu, 2008. Founder in later Hungarian notices; this page files him as the voice of that anniversary, not a parish register.",
      },
    ],
    quotes: [
      {
        lang: "hu",
        original:
          "A Kalyi Jag tudatosan törekedett arra, hogy a roma népzene és néptánc a közkultúrába kerülhessen … az együttes már 1979-ben elnyerte A Népművészet Ifjú Mestere címet.",
        en: "Kalyi Jag meant Roma folk music and dance to reach public culture … in 1979 the ensemble already received the title Young Master of Folk Art.",
        nl: "Kalyi Jag wilde Roma-volksmuziek en -dans in de openbare cultuur brengen … in 1979 kreeg het ensemble de titel Jonge Meester van de Volkskunst.",
        credit: "Varga Gusztáv, kultura.hu, 5 September 2008",
      },
    ],
  },
  lunca: {
    origin: "Romanian Roma — Vărbilău, Prahova / Bucharest",
    summary:
      "Gabi Luncă. Digi24: Elena-Gabriela Luncă, born 16 October 1938, Vărbilău, Prahova; died 2 April 2021, Ilfov county hospital, COVID-19. Urban lăutărească. A different family from Puceanu.",
    history: [
      "Digi24, 3 April 2021: born 16 October 1938 in Vărbilău, Prahova. Father Dumitru Luncă, violinist of the Army Orchestra in Ploiești. She began to sing in 1951 with her father. From 1953, soloist of the workers’ folk orchestra at the Băicoi club.",
      "From 1993 she left the lăutărească stage and sang only at Pentecostal services in Bucharest. Digi24.",
      "Asphalt Tango: from Vărbilău in the Prahova valley; father the violinist Dumitru Luncă. Birth year 1938 matches Digi24. How many siblings Dumitru had is not settled here — six in some Romanian notices, twelve in the label note. That count is listed under Later.",
      "AGERPRES, 3 April 2021 (a biographical note drawing on other Romanian sites): from 1955 to 1957 she made her first recordings for Romanian Radio, where she made her debut with “Pe deasupra casei mele”. She was well known by the age of seventeen, working with the Flacăra Prahovei orchestra of the Ploiești Philharmonic, conducted by the violinist George Botez. At nineteen, Electrecord invited her to record a first album of four tracks. Its main song was “Dă-mi drumul nevastă-n casă”.",
      "AGERPRES: in 1964 she married the accordionist Ion Onoriu, and they had four children. From 1973 to the end of her career she recorded with her husband’s ensemble, which later added the clarinettist Mieluță Bibescu, the trumpeter Costel Vasilescu and the cimbalom player Toni Iordache. Her first concert abroad was in Israel in 1980. Berlin (1982), New York (1983), Paris and Madrid (both 1992) followed.",
      "AGERPRES places her with Dona Dumitru Siminică, Romica Puceanu and Victor Gore in the classic generation of urban (mahala) lăutărească. It lists Electrecord recordings from 1959 to 1991, among them the albums Gipsy Songs (1974) and Măi neicuță din Pitești (1983). In 1991 she and Onoriu organised what AGERPRES calls the largest concert of urban lăutărească in Romanian history, at the Dinamo stadium in Bucharest. At the end of the 1990s the Electrecord recordings reached Britain and BBC radio, with the album Gabi Luncă – Sounds From a Bygone Age Vol. 5. In 2002 she was nominated for the Listeners Award at BBC Radio 3’s Awards for World Music (BBC Radio 3; AGERPRES).",
    ],
    members: [
      {
        name: "Gabi Luncă",
        years: "1938–2021",
        role: "Voice — urban lăutărească",
        artistSlug: "gabi-lunca",
        note: "Elena-Gabriela. Digi24: Vărbilău, 16 October 1938 — Ilfov, 2 April 2021.",
      },
      {
        name: "Dumitru Luncă",
        role: "Violin — Orchestra Armatei, Ploiești",
        note: "Father. Digi24.",
      },
    ],
    quotes: [
      {
        lang: "ro",
        original:
          "Gabi (Elena-Gabriela) Luncă s-a născut la 16 octombrie 1938 în comuna Vărbilău, judeţul Prahova. Talentul muzical l-a moştenit de la tatăl ei, Dumitru Luncă, violonist în cadrul Orchestrei Armatei din Ploieşti. A început să cânte în anul 1951, alături de tatăl său.",
        en: "Gabi (Elena-Gabriela) Luncă was born on 16 October 1938 in the commune of Vărbilău, Prahova county. She took the music from her father, Dumitru Luncă, violinist of the Army Orchestra in Ploiești. She began to sing in 1951, beside her father.",
        nl: "Gabi (Elena-Gabriela) Luncă is geboren op 16 oktober 1938 in Vărbilău, district Prahova. De muziek kwam van haar vader Dumitru Luncă, violist van het legerorkest in Ploiești. In 1951 begon zij te zingen, naast haar vader.",
        credit: "Digi24, 3 April 2021",
      },
    ],
  },
  teodosievski: {
    origin: "Macedonian Roma — Skopje",
    summary:
      "Esma Redžepova with Stevo Teodosievski’s ensemble. BBC: died in Skopje, 11 December 2016, aged 73, after a short illness — hospital and family. Guardian: born in Skopje’s old town in the war years; married Stevo in 1968.",
    history: [
      "BBC, 11 December 2016: Macedonia’s “Romany music queen” died in Skopje after a short illness, according to hospital and family. Age 73. One of the first vocalists to sing in the Romani language on that public scale.",
      "Guardian obituary, 14 December 2016: born in Skopje’s old town in the war; father Ibrahim Redžepova, shoeshine; mother Canija, seamstress. Stevo Teodosievski, accordionist and bandleader, asked the father to let her join the ensemble. They married in 1968.",
      "Guardian: in 1976, performing in Chandigarh, India, the couple were given the honorary titles of Queen and King of Gypsy Music. That is the Guardian’s wording of an honorary title, not a parish register, and not filed here as a World Romani Congress act.",
      "The Skopje house planned as a museum is not a working public room. Macedonian reporting of a looted building is listed under Later.",
      "Library of Congress Homegrown, 2016: Esma Redžepova & Folk Masters Play Romani (Gypsy) & Macedonian Music. The word Gypsy is in the Library’s title. She died later that year.",
    ],
    members: [
      {
        name: "Esma Redžepova",
        years: "1943–2016",
        role: "Voice",
        artistSlug: "esma-redzepova",
        note: "BBC: died Skopje, 11 December 2016, aged 73. Guardian: Skopje old town; married Stevo 1968.",
      },
      {
        name: "Stevo Teodosievski",
        role: "Accordion, bandleader",
        artistSlug: "stevo-teodosievski",
        note: "Guardian: asked her father; married 1968. Exact birth and death days wait for a second Macedonian notice.",
      },
    ],
    quotes: [
      {
        lang: "en",
        original:
          "Esma Redzepova died in Skopje following a short illness, according to hospital and family sources.",
        en: "Esma Redžepova died in Skopje following a short illness, according to hospital and family sources.",
        nl: "Esma Redžepova stierf in Skopje na een korte ziekte, volgens het ziekenhuis en de familie.",
        credit: "BBC News, 11 December 2016",
      },
    ],
  },
  puceanu: {
    origin: "Romanian Roma — Bucharest, urban lăutărească",
    summary:
      "Romica Puceanu, singer of urban lăutărească. Death 24 October 1996 is on Discogs and Romanian notices. Birth year is not picked: 1926 and 1927 both appear. That is listed under Later.",
    history: [
      "Named in the same research map as Gabi Luncă. Urban Bucharest lăutărească.",
      "Death: 24 October 1996, Bucharest. Discogs: five days after a car crash on the way to a performance. Birth day is not filed. Romanian notices print 19 January 1927; some catalogues print 1926. This page leaves both dates.",
    ],
  },
  "zece-prajini": {
    history: [
      "Zece Prăjini kept a brass trade for village weddings and funerals.",
      "Songlines (Garth Cartwright, 14 October 2021) and the Kennedy Center artist note: in 1996 the German sound engineer Henry Ernst came to the village and put that brass on a world stage as Fanfare Ciocărlia. Songlines: “fanfare” is the Romanian word for a brass band; “ciocărlia” means lark.",
      "Public from 1996. Cousin to Balkan truba, not to the string taraf of Clejani.",
      "The Devil Rides Again, 2025. Asphalt Tango shop. Fanfare Ciocărlia with Canadian guitarist Adrian Raso. A second record after Devil’s Tale (2014). Not a concert diary.",
      "Songlines (Garth Cartwright, 2021): brass bands are rarely found in Romania, except in this part of Moldavia. The band say they learned from their fathers, who learned from theirs. Cartwright suggests that Russian military bands may have had an influence, and writes that the tradition “goes back a couple of centuries”. Until Henry Ernst, whom he describes as a young East German sound engineer, arrived in 1996, the village musicians had played only at local weddings and funerals.",
      "Ernst booked a tour that he imagined to be a one-off. The audiences reacted so strongly that the band became a fixture on the world-music circuit. Berlin’s Piranha label signed them, and the debut album Radio Pașcani came out in 1998. Baro Biao: World Wide Wedding followed in 1999 and Iag Bari in 2001. Iag Bari took in a version of Louis Armstrong’s “West End Blues”, two vocals from the Bucharest singer Dan Armeancă and “Lume, lume” with the Bulgarian vocal group Angelite. Ralf Marschalleck’s documentary Iag Bari: Brass on Fire followed the band from the village on tours of Europe and Japan. Gili Garabdi (2005) was the first record on their new label, Asphalt Tango. After years on the road the band spent a year back in the village, and most members then lived in houses of a kind the locals had never seen (Songlines).",
      "The Independent’s obituary of Šaban Bajramović lists his guest appearance on the band’s Queens and Kings (2007). His page is on this site, under Bajramović.",
    ],
  },
  "reyes-baliardo": {
    history: [
      "The Gipsy Kings grew from Gitane families around Arles and Montpellier: Reyes and Baliardo kinship, rumba catalana, the word “Gipsy” on world radio. Related to flamenco, not the same palo.",
      "Historia, May 2026. Cooking Vinyl. NPR Alt.Latino, 20 May 2026, played the title track. The public name on that record is Gipsy Kings featuring Tonino Baliardo.",
    ],
  },
  reinhardt: {
    history: [
      "Django was born 1910 into a Manouche family that already played. Paris jazz gave the family right hand a new room: the Quintette du Hot Club de France, with Stéphane Grappelli. He did not invent Sinti music. He named it for the century.",
      "Franz “Schnuckenack” Reinhardt (1921–2006) was a German Sinti violinist of the same name, driven east in 1938. He never met Django. After the war his quintet put Sinti swing back in German rooms so a public that had tried to erase it would have to hear it.",
      "Musik Deutscher Zigeuner, Da Camera Song. Volume 1, February 1969. Volume 4, April 1972. Wikipedia: first concert of the quintet, November 1967, Heidelberg. Häns’che Weiss on lead guitar for the later volumes, then his own quintet in 1972. Folklore and swing on the same discs. The chairs are not merged into this family.",
    ],
  },
};

export const NEW_HOUSES: Record<string, unknown>[] = [
  {
    slug: "bihari",
    name: "Bihari",
    catalog: "",
    alsoKnown: "Bihari János",
    chapterSlug: "hungary",
    traditionSlug: "hungarian",
    origin: "Hungarian Roma — Nagyabony / Pest, 1764–1827",
    summary:
      "Bihari János. Magyar életrajzi lexikon: Nagyabony, 21 October 1764 — Pest, 26 April 1827. Violinist and composer of the verbunkos age. Abony’s city notice repeats those dates. An ancestor the café Lakatos families name. The Rákóczi March as his work is unproven.",
    history: [
      "Lexicon: father also a violinist. Around 1801 he came to Pest and formed the band that made him famous, usually five players — cimbalom and strings. 1811, Pozsony, at the diet. He also played in Vienna, including at the time of the Congress. A restless touring life in Hungary. Around 1818 often in Veszprém, with Ruzitska Ignác as patron and friend.",
      "Peak in the early 1820s. 1822: Liszt heard him and wrote of him with high praise — the lexicon’s wording. From 1823 the career slowly declined. 1824: an accident; he broke the left arm. Virtuoso playing ended. He still fiddled, but had to give the primás chair to another. 1825: still played at the queen’s coronation in Pozsony. Old age, left alone.",
      "The lexicon calls him the outstanding composer and performer of the early nineteenth century, the greatest representative of verbunkos, with Lavotta and Csermák as a virtuoso triad. Not all works given to him are authentic. The idea that he wrote the Rákóczi song and the Rákóczi March is an unproven assumption — the lexicon’s own caution. Káldy Gyula’s claim that Beethoven often heard him in Vienna stays Káldy’s claim.",
    ],
    members: [
      {
        name: "Bihari János",
        years: "1764–1827",
        role: "Violin",
        artistSlug: "janos-bihari",
        note: "Lexicon: Nagyabony, 21 October 1764 — Pest, 26 April 1827.",
      },
    ],
    quotes: [
      {
        lang: "hu",
        original:
          "Bihari János (Nagyabony, 1764. okt. 21. – Pest, 1827. ápr. 26.): cigány származású zeneszerző és hegedűművész. Atyja is hegedűs volt. 1801 körül Pestre jött s itt megalakította híressé vált bandáját, amely többnyire 5 tagból állott (cimbalmos és vonósok).",
        en: "Bihari János (Nagyabony, 21 October 1764 – Pest, 26 April 1827): composer and violinist of Romani origin. His father was also a violinist. Around 1801 he came to Pest and formed the band that became famous, usually five players (cimbalom and strings).",
        nl: "Bihari János (Nagyabony, 21 oktober 1764 – Pest, 26 april 1827): componist en violist van Roma-afkomst. Ook zijn vader was violist. Rond 1801 kwam hij naar Pest en vormde daar de band die beroemd werd, meestal vijf spelers (cimbalom en strijkers).",
        credit: "Magyar életrajzi lexikon, Arcanum",
      },
    ],
  },
  {
    slug: "johan",
    name: "Johan",
    catalog: "",
    alsoKnown: "Johan János",
    chapterSlug: "hungary",
    traditionSlug: "hungarian",
    origin: "Hungarian Roma — Budapest, living chair",
    summary:
      "Johan János. First-person: own orchestra from 2005, Budapest; leading primás of the 100 Tagú, 2012–2025; from 2026 főprímás and artistic director of the Magyar Nemzeti Cigányzenekar. Not merged with Sánta.",
    history: [
      "His own page (zenekarokaz.hu): “Zenekaromat 2005-ben Budapest kiváló zenészeiből alapítottam.” 2012 to 2025, leading primás of the 100 Member Hungarian Gypsy Orchestra. From 2026, főprímás and artistic director of the Magyar Nemzeti Cigányzenekar. 2008: first prize, International Gypsy Orchestra Competition, with his band.",
      "Józsefváros Újság, 23 March 2026: the national orchestra’s idea already in the 1980s; the band set out in 1994 under ifj. Sánta Ferenc; now re-formed under Johan János; 1 April at the Hagyományok Háza.",
      "Kultura.hu, 11 May 2026: in January 2026 he decided to bring back into public view the Magyar Nemzeti Cigányzenekar, there called founded in 1988. 1988 and 1994 both sit in print. Both founding years remain listed under Later.",
    ],
    members: [
      {
        name: "Johan János",
        years: "living",
        role: "Violin, primás",
        artistSlug: "johan-janos",
        note: "Own orchestra 2005. 100 Tagú 2012–2025. MNCz from 2026. First-person page.",
      },
    ],
    quotes: [
      {
        lang: "hu",
        original:
          "Zenekaromat 2005-ben Budapest kiváló zenészeiből alapítottam. 2012 és 2025 között a 100 Tagú Cigányzenekar vezető prímása voltam. 2026-tól a Magyar Nemzeti Cigányzenekar főprímása és művészeti igazgatója vagyok.",
        en: "I founded my orchestra in 2005 from excellent musicians of Budapest. From 2012 to 2025 I was leading primás of the 100 Member Hungarian Gypsy Orchestra. From 2026 I am főprímás and artistic director of the Hungarian National Gypsy Orchestra.",
        nl: "Ik heb mijn orkest in 2005 opgericht met uitstekende musici uit Boedapest. Van 2012 tot 2025 was ik leidend primás van het 100-koppige Hongaarse Roma-orkest. Vanaf 2026 ben ik főprímás en artistiek directeur van het Hongaars Nationaal Cigány-orkest.",
        credit: "Johan János, zenekarokaz.hu (first person)",
      },
    ],
  },
  {
    slug: "mustafov",
    name: "Mustafov",
    catalog: "",
    alsoKnown: "Ferus Mustafov",
    chapterSlug: "balkans",
    traditionSlug: "balkan-brass",
    origin: "Macedonian Roma — Štip",
    summary:
      "Ferus Mustafov. Saxophone and clarinet. Songlines: Štip, 20 December 1950 — Skopje, 22 May 2023. A wedding-band king who mostly stayed off the world-music circuit.",
    history: [
      "Songlines, Kim Burton, 7 June 2023: born in Štip into a Roma family of musicians. Father Ilmi Jašarov, saxophone; mother Zumbrut also played. Violin and clarinet at the local school. Professional at seventeen.",
      "Songlines: Sarajevo in the 1970s folk new wave; then Skopje. Director of Romani-language music programming for television there. Globe Style and Tropical issued records for a Western ear. He preferred local and diasporic rooms, and a motel-restaurant with a studio of his own.",
      "Death: stroke, hospital in Skopje, 22 May 2023, aged 72. Macedonian notices: Xoraxane family. A different chair from Kočani brass. A merge with Naat Veliov is not recorded.",
    ],
    members: [
      {
        name: "Ferus Mustafov",
        years: "1950–2023",
        role: "Saxophone, clarinet",
        artistSlug: "ferus-mustafov",
        note: "Štip — Skopje. Songlines obituary.",
      },
      {
        name: "Ilmi Jašarov",
        role: "Saxophone",
        note: "Father. Songlines: credited with bringing the saxophone into that local folk.",
      },
    ],
  },
  {
    slug: "mahala-rai",
    name: "Mahala Rai Banda",
    catalog: "",
    alsoKnown: "Aurel Ioniță",
    chapterSlug: "romania",
    traditionSlug: "lautareasca",
    alsoTraditionSlugs: ["balkan-brass"],
    origin: "Romanian Roma — Bucharest",
    summary:
      "Bucharest Romani band, public from 2004. Crammed, then Asphalt Tango. Neighbour to the Clejani circuit. Not a merger.",
    history: [
      "Asphalt Tango artist page: eleven-piece from Bucharest streets; violin and brass together. Debut on Crammed Discs, 2004–05. Ghetto Blasters on Asphalt Tango, 2009.",
      "Aurel Ioniță is the named violin and composer on public cards. Some notices say a Clejani kinship with Taraf de Haïdouks. That kinship is not filed onto this family. The Clejani family stays Clejani.",
      "Festival bills put them next to Fanfare Ciocărlia. The circuit is not the village job.",
    ],
    members: [
      {
        name: "Aurel Ioniță",
        role: "Violin, voice",
        artistSlug: "aurel-ionita",
        note: "Named leader on the label cards. Kinship with Clejani is listed under Later.",
      },
    ],
  },
  {
    slug: "ando-drom",
    name: "Ando Drom",
    catalog: "",
    alsoKnown: "On the road",
    chapterSlug: "central",
    traditionSlug: "vlax-song",
    origin: "Hungarian Roma — Budapest, from 1984",
    summary:
      "Ando Drom. Romani: on the road. Named public group of inward song, from 1984. Jenő Zsigó. Inward song, beside the restaurant primás families.",
    history: [
      "Rombase (Kovalcsik): after Kalyi Jag, Ando Drom was among the groups that tried new genres of this inward song. The name is Romani for on the road.",
      "Public notices: founded 1984, Budapest. Musical director Jenő Zsigó, voice and instruments. Mónika Juhász Miczura (Mitsou) sang with them for years — a named voice. Guest chairs (Bratsch, Kálmán Balogh) belong on their own pages.",
      "A listener playlist of “traditional Hungarian Gypsy music” often files them next to Kalyi Jag. That is this inward song, not cigányzene.",
    ],
    members: [
      {
        name: "Jenő Zsigó",
        role: "Voice, instruments — director",
        artistSlug: "jeno-zsigo",
        note: "Named director in public notices. 1984.",
      },
      {
        name: "Ando Drom",
        years: "from 1984",
        role: "Voice, guitar, kanna — inward song",
        artistSlug: "ando-drom",
      },
    ],
  },
  {
    slug: "ternipe",
    name: "Ternipe",
    catalog: "",
    alsoKnown: "TerniPe — Youth",
    chapterSlug: "central",
    traditionSlug: "vlax-song",
    origin: "Hungarian Roma — Szabolcs-Szatmár-Bereg / Budapest, from 1989",
    summary:
      "Ternipe. Romani: youth. Named Vlach public group of inward song, from 1989. Rombase: close to Kalyi Jag’s folk approach. Inward song, beside the café families.",
    history: [
      "Rombase (Kovalcsik): among the known Vlach Roma ensembles, Ternipe stayed traditional in approach.",
      "Public notices: formed 1989 by young musicians from Szabolcs-Szatmár-Bereg county and Budapest. The name means youth. ARC issued an album titled Hungarian Gypsy Music (2006) — the label’s word, not this archive’s genre collapse.",
      "Named so the Vlax page holds more than Kalyi Jag and Bílá.",
    ],
    members: [
      {
        name: "Ternipe",
        years: "from 1989",
        role: "Voice, guitar — inward song",
        artistSlug: "ternipe",
      },
    ],
  },
  {
    slug: "romanyi-rota",
    name: "Rományi Rota",
    catalog: "",
    alsoKnown: "Roma Wheel",
    chapterSlug: "central",
    traditionSlug: "vlax-song",
    origin: "Hungarian Roma — Nagyecsed, from 1985",
    summary:
      "Rományi Rota. Roma Wheel. Named public group of inward song. Rombase lists it with Ando Drom among groups trying new genres.",
    history: [
      "Rombase (Kovalcsik): Rományi Rota (Roma Wheel) among the named folklore ensembles after Kalyi Jag.",
      "Public cards: Nagyecsed, Szatmár, from 1985. Same town-world as Kalyi Jag. A different family.",
    ],
    members: [
      {
        name: "Rományi Rota",
        years: "from 1985",
        role: "Voice — inward song",
        artistSlug: "romanyi-rota",
      },
    ],
  },
  {
    slug: "kanizsa-csillagai",
    name: "Kanizsa Csillagai",
    catalog: "",
    alsoKnown: "Stars of Kanizsa",
    chapterSlug: "central",
    traditionSlug: "vlax-song",
    origin: "Hungarian Beás — Nagykanizsa, from 1993",
    summary:
      "Kanizsa Csillagai. Stars of Kanizsa. Named Beás public family. Underground Magazin, 2005: first local stage 28 February 1993. Beás song, beside Oláh café music and beside Kalyi Jag.",
    history: [
      "Rombase (Kovalcsik): the first Boyash band was the short-lived Frácilor; then the Stars of Kanizsa. They adapted Boyash folksongs.",
      "Underground Magazin, 11 February 2005: Roma from Nagykanizsa; Beás songs. Leader Horváth Zoltán, guitar and voice. First appearance 28 February 1993, a local Ki mit tud? round. A family band in that notice: wife Ibi, voice; brother Sándor, guitar and mandolin. Extra chairs in that article are listed under Later until a family page records them.",
      "Beás dialect is Romanian-related, not Romani. That is already on this style page. This is the named singing family that page waited for.",
    ],
    members: [
      {
        name: "Horváth Zoltán",
        role: "Guitar, voice",
        artistSlug: "zoltan-horvath-kanizsa",
        note: "Underground Magazin 2005. Leader.",
      },
      {
        name: "Kanizsa Csillagai",
        years: "from 1993",
        role: "Voice, guitar, kanna — Beás song",
        artistSlug: "kanizsa-csillagai",
      },
    ],
  },
];

export const ORCHESTRA_PATCHES: Record<string, Record<string, unknown>[]> = {
  bila: [
    {
      year: "1995–2005",
      sort: 1995,
      kind: "found",
      band: "Věra Bílá & Kale",
      title: "Rom-pop",
      body: "Czech-Slovak Romani-language songs on a public stage; Kale continued after the 2005 split without her.",
    },
  ],
  bihari: [
    {
      year: "c. 1801",
      sort: 1801,
      kind: "found",
      band: "Bihari’s Pest band",
      title: "Usually five — cimbalom and strings",
      body: "Lexicon: around 1801 he came to Pest and formed the band that made him famous, usually five players.",
    },
    {
      year: "1824",
      sort: 1824,
      kind: "end",
      band: "Bihari’s Pest band",
      title: "Left arm broken — primás chair given up",
      body: "Lexicon: accident, left arm broken. Virtuoso career ended. He still played, but had to let another take the primás.",
    },
  ],
  "kalyi-jag": [
    {
      year: "1978",
      sort: 1978,
      kind: "found",
      band: "Kalyi Jag",
      title: "End of August, Nagyecsed–Budapest",
      body: "Kultura.hu, 2008: formed at the end of August 1978 from Szatmár Roma youth commuting between Nagyecsed and Budapest.",
    },
  ],
  johan: [
    {
      year: "2005",
      sort: 2005,
      kind: "found",
      band: "Johan János zenekara",
      title: "Own orchestra in Budapest",
      body: "First-person: founded in 2005 from excellent musicians of Budapest.",
    },
    {
      year: "2012–25",
      sort: 2012,
      kind: "lead",
      band: "100 Tagú Cigányzenekar",
      title: "Leading primás",
      body: "First-person: leading primás of the 100 Member orchestra, 2012 to 2025.",
    },
    {
      year: "2026",
      sort: 2026,
      kind: "lead",
      band: "Magyar Nemzeti Cigányzenekar",
      title: "Főprímás and artistic director",
      body: "First-person: from 2026. Józsefváros: re-formed under him; 1 April 2026, Hagyományok Háza. Founding year of that orchestra is listed under Later (1988 / 1994).",
    },
  ],
  lunca: [
    {
      year: "1951",
      sort: 1951,
      kind: "join",
      band: "With Dumitru Luncă",
      title: "Began to sing beside her father",
      body: "Digi24: she began to sing in 1951 with her father.",
    },
    {
      year: "1993",
      sort: 1993,
      kind: "end",
      band: "Urban lăutărească stage",
      title: "Left the stage for Pentecostal services",
      body: "Digi24: from 1993 she sang only at Pentecostal services in Bucharest.",
    },
  ],
  teodosievski: [
    {
      year: "1968",
      sort: 1968,
      kind: "join",
      band: "Teodosievski ensemble",
      title: "Marriage — voice and accordion",
      body: "Guardian: she married Stevo Teodosievski in 1968, after he asked her father to let her join the ensemble.",
    },
    {
      year: "1976",
      sort: 1976,
      kind: "rename",
      band: "Esma and Stevo",
      title: "Honorary titles in Chandigarh",
      body: "Guardian: in 1976, performing in Chandigarh, India, honorary titles Queen and King of Gypsy Music — the Guardian’s wording.",
    },
  ],
  "zece-prajini": [
    {
      year: "1996",
      sort: 1996,
      kind: "found",
      band: "Fanfare Ciocărlia",
      title: "Henry Ernst in the village",
      body: "Songlines 2021 and Kennedy Center: German sound engineer Henry Ernst came to Zece Prăjini in 1996. The public name Fanfare Ciocărlia — brass band, lark.",
    },
  ],
  kocani: [
    {
      year: "1957",
      sort: 1957,
      kind: "birth",
      band: "Kočani",
      title: "Naat Veliov born",
      body: "Macedonian notices: Kočani, 25 May 1957. Grandfather Ahmet, trumpet.",
    },
    {
      year: "1990s",
      sort: 1994,
      kind: "found",
      band: "Kočani Orkestar",
      title: "Public festival name",
      body: "Wedding brass from the town, then a European festival name. English Wikipedia prints 1994. Family memory of the 1930s also stands.",
    },
  ],
  mustafov: [
    {
      year: "1950",
      sort: 1950,
      kind: "birth",
      band: "Mustafov",
      title: "Štip",
      body: "Songlines: 20 December 1950, Štip. Roma family of musicians.",
    },
    {
      year: "2023",
      sort: 2023,
      kind: "end",
      band: "Mustafov",
      title: "Skopje",
      body: "Songlines: died 22 May 2023, hospital in Skopje, after a stroke. Aged 72.",
    },
  ],
  "mahala-rai": [
    {
      year: "2004",
      sort: 2004,
      kind: "found",
      band: "Mahala Rai Banda",
      title: "Crammed debut",
      body: "Bucharest band. Self-titled album recorded 2004, Crammed Discs 2005. Not merged with Clejani.",
    },
    {
      year: "2009",
      sort: 2009,
      kind: "record",
      band: "Mahala Rai Banda",
      title: "Ghetto Blasters",
      body: "Asphalt Tango. Henry Ernst and Marc Elsner.",
    },
  ],
};

export const ARTIST_PATCHES: Record<string, Record<string, unknown>> = {
  "vera-bila": {
    name: "Věra Bílá",
    years: "1954–2019",
    role: "Voice, Rom-pop",
    country: "Czech / Slovak Roma",
    bio: "Věra Bílá (22 May 1954, Rokycany – 12 March 2019, Plzeň). Giňa clan. Birth name / alternative Věra Giňová (RomArchive). With Kale she took Romani-language song to a public stage. First CD: Miko says 1995; RomArchive files RomPop 1996 — both stand. Split 2005: Kale continued without her. Heart attack; Faculty Hospital Plzeň (iDNES / Radio Prague).",
  },
  "janos-bihari": {
    years: "1764–1827",
    role: "Violin",
    country: "Kingdom of Hungary",
    bio: "Bihari János. Lexicon: Nagyabony, 21 October 1764 — Pest, 26 April 1827. Verbunkos violin. Around 1801 a five-piece band in Pest. Liszt heard him in 1822. 1824: left arm broken, primás chair given up. Rákóczi March as his work is an unproven assumption in the same lexicon.",
  },
  "esma-redzepova": {
    years: "1943–2016",
    role: "Voice",
    country: "Skopje",
    bio: "BBC: died Skopje, 11 December 2016, aged 73, hospital and family. Guardian: born Skopje old town in the war; father Ibrahim, mother Canija; married Stevo Teodosievski 1968; 1976 Chandigarh honorary titles — Queen and King of Gypsy Music, the Guardian’s wording.",
  },
  "gabi-lunca": {
    years: "1938–2021",
    role: "Voice — urban lăutărească",
    bio: "Digi24: Elena-Gabriela Luncă, Vărbilău, 16 October 1938; died 2 April 2021, Ilfov hospital, COVID-19. Father Dumitru Luncă, violin, Army Orchestra Ploiești. Sang from 1951. From 1993, Pentecostal services only.",
  },
  "kocani-orkestar": {
    bio: "Romani brass from Kočani. Naat Veliov, trumpet, led the public name. Macedonian notices: born Kočani, 25 May 1957; grandfather Ahmet, trumpet. English Wikipedia: he led until 2000. The 1930s village memory and the 1990s festival name both stand. Cousin to Zece Prăjini, not the same family.",
  },
  "boross-lajos": {
    bio: "Budapest, 7 January 1925 — 8 July 2014. Perpetual honorary főprímás of the 100 Tagú. A home tape with Hankó Ferenc (brács), Dutch tour, 1960s in Limberger’s telling. Tcha Limberger uploaded a clean transfer on 9 December 2020.",
  },
  "gipsy-kings": {
    bio: "Sons and nephews of José Reyes. Rumba catalana from Gitane families in the south of France, not Andalusian cante jondo. Historia, May 2026, Cooking Vinyl. NPR Alt.Latino, 20 May 2026, played the title track. Public name on that record: Gipsy Kings featuring Tonino Baliardo.",
  },
  "fanfare-ciocarlia": {
    bio: "Romani brass from Moldavia. Speed, precision, wedding stamina. Public from 1996. The Devil Rides Again, 2025, Asphalt Tango, with Adrian Raso — a second record after Devil’s Tale (2014). Cousin to Balkan truba more than to the string taraf.",
  },
  "schnuckenack-reinhardt": {
    bio: "German Sinti violinist, a relative of Django’s line, who never met him. His family was driven east in 1938. After the war he put Sinti music on German stages. Musik Deutscher Zigeuner, Da Camera Song: volume 1, February 1969; volume 4, April 1972. Wikipedia: first concert of the quintet, November 1967, Heidelberg.",
  },
};

export const NEW_ARTISTS: Record<string, unknown>[] = [
  {
    "slug": "betsy-holland",
    "name": "Betsy Holland",
    "role": "Voice — English Romanichal song",
    "country": "England (Devon)",
    "traditionSlug": "romanichal-traveller",
    "bio": "A Romanichal singer heard by the collector Cecil Sharp in Devon in 1907. Sharp wrote: “Talk of folk-singing! It was the finest and most characteristic bit of singing I had ever heard.” No dates of birth or death are filed here. Her photograph is held by the Vaughan Williams Memorial Library (The Conversation, 2024)."
  },
  {
    "slug": "phoebe-smith",
    "name": "Phoebe Smith",
    "years": "1913–2001",
    "role": "Voice — English Romanichal ballad and lyric song",
    "country": "England (Kent, Suffolk)",
    "traditionSlug": "romanichal-traveller",
    "bio": "Born in Faversham, Kent, a daughter of the Scamp family. She learned many songs from her elder sisters and from her uncle Oliver Scamp, and later settled near Woodbridge, Suffolk, with her husband Joe, a scrap dealer who played the fiddle. The BBC recorded her brother Charlie Scamp in the early 1950s, and he named her, which brought her to the attention of collectors. Peter Kennedy recorded her at home in Melton in July 1956, including “A Blacksmith Courted Me”, which Shirley Collins learned from her. Paul Carter and Frank Purslow recorded her in 1969 for the LP Once I Had a True Love. Mike Yates said that only the Scottish Traveller Jeannie Robertson could rival her among female singers he had heard (East Anglian Traditional Music Trust; Mainly Norfolk)."
  },
  {
    "slug": "mary-ann-haynes",
    "name": "Mary Ann Haynes",
    "years": "d. 1977",
    "role": "Voice — English Romanichal song; flower seller",
    "country": "England (Brighton, Sussex)",
    "traditionSlug": "romanichal-traveller",
    "bio": "The daughter of a horse dealer, she travelled to fairs with her father as a girl and later settled in Brighton, where she sold flowers. Mike Yates recorded her at her home in Brighton from 1972 and said that she gave him close to a hundred songs, and that he had probably not scratched the surface of her store. Her recordings appear on Songs of the Open Road (Topic, 1975) and Sussex Harvest (Topic, 1975). They include “All Through Mi Rakli”, a short Anglo-Romani song that Yates describes as one English Gypsies kept to themselves. She died in 1977 (Topic sleeve notes by Mike Yates; Mainly Norfolk)."
  },
  {
    "slug": "gulabo-sapera",
    "name": "Gulabo Sapera",
    "years": "b. 1972",
    "role": "Dance — Kalbelia (Sapera dance)",
    "country": "India (Rajasthan)",
    "traditionSlug": "kalbelia",
    "bio": "A Kalbelia dancer from Rajasthan, born into a community of snake handlers. By her own account she first danced on a stage at the Pushkar fair in 1985, aged thirteen, and later performed abroad. She prefers the name Sapera dance to Kalbeliya dance. She released the album Rakhi with the French composer Thierry “Titi” Robin in 2002, and received the Padma Shri in 2016, reported as the first given to a person from her community (The Indian Express, 2016). See the history chapter on the Kalbelia page for how her account sits beside other research."
  },
  {
    slug: "kalyi-jag",
    name: "Kalyi Jag",
    years: "from 1978",
    role: "Voice, guitar — inward song",
    country: "Hungary",
    traditionSlug: "vlax-song",
    bio: "Kultura.hu, 2008: formed at the end of August 1978, Szatmár Roma youth between Nagyecsed and Budapest. Name from Bari Károly. Népművészet Ifjú Mestere, 1979.",
  },
  {
    slug: "johan-janos",
    name: "Johan János",
    years: "living",
    role: "Violin, primás",
    country: "Hungary (Budapest)",
    traditionSlug: "hungarian",
    bio: "First-person: orchestra from 2005; 100 Tagú leading primás 2012–2025; from 2026 főprímás of the Magyar Nemzeti Cigányzenekar.",
  },
  {
    slug: "stevo-teodosievski",
    name: "Stevo Teodosievski",
    role: "Accordion, bandleader",
    country: "Skopje",
    traditionSlug: "balkan-brass",
    bio: "Guardian: accordionist and bandleader; asked Esma’s father; married 1968. Exact birth and death wait for a second Macedonian notice on this page.",
  },
  {
    slug: "jaroka-sandor-sr",
    name: "id. Járóka Sándor",
    years: "1922–1984",
    role: "Violin, primás",
    country: "Hungary",
    traditionSlug: "hungarian",
    bio: "Kisvárda, 16 February 1922 — Budapest, 11 April 1984. The master the 100 Tagú was founded to honour.",
  },
  {
    slug: "jaroka-sandor-jr",
    name: "ifj. Járóka Sándor",
    years: "1954–2007",
    role: "Violin, primás",
    country: "Hungary",
    traditionSlug: "hungarian",
    bio: "Budapest, 30 September 1954 — 18 September 2007. Knight’s Cross 2003.",
  },
  {
    slug: "boross-lajos",
    name: "Boross Lajos",
    years: "1925–2014",
    role: "Violin, primás",
    country: "Hungary",
    traditionSlug: "hungarian",
    bio: "Budapest, 7 January 1925 — 8 July 2014. Perpetual honorary főprímás of the 100 Tagú. A home tape with Hankó Ferenc (brács), Dutch tour, 1960s in Limberger’s telling. Tcha Limberger uploaded a clean transfer on 9 December 2020.",
  },
  {
    slug: "hanko-ferenc",
    name: "Hankó Ferenc",
    role: "Brács",
    country: "Hungary",
    traditionSlug: "hungarian",
    bio: "Named as the brács on a private tape with Boross Lajos. Tcha Limberger uploaded a clean transfer on 9 December 2020. Dutch tour, 1960s, Limberger believes. Birth and death are not filed. Not listed as Boross kin.",
  },
  {
    slug: "toki-horvath-gyula",
    name: "Toki Horváth Gyula",
    years: "1920–1971",
    role: "Violin, primás",
    country: "Hungary / Germany",
    traditionSlug: "hungarian",
    bio: "Kaposvár, 17 September 1920 — Munich, 13 October 1971. Left Hungary 1956.",
  },
  {
    slug: "santa-ferenc-jr",
    name: "ifj. Sánta Ferenc",
    years: "1945–2024",
    role: "Violin, primás",
    country: "Hungary",
    traditionSlug: "hungarian",
    bio: "Kaposvár, 2 March 1945 — 22 October 2024. Magyar Nemzeti Cigányzenekar.",
  },
  {
    slug: "magyari-imre",
    name: "Magyari Imre",
    years: "1894–1940",
    role: "Violin, primás",
    country: "Hungary",
    traditionSlug: "hungarian",
    bio: "Debrecen, 10 September 1894 — Budapest, 27 April 1940. Hungária Szálló.",
  },
  {
    slug: "nicolae-neacsu",
    name: "Nicolae Neacșu (Culai)",
    years: "1924–2002",
    role: "Violin, voice",
    country: "Romania (Clejani)",
    traditionSlug: "lautareasca",
    bio: "Taraf de Haïdouks. Birthplace on Later.",
  },
  {
    slug: "ferus-mustafov",
    name: "Ferus Mustafov",
    years: "1950–2023",
    role: "Saxophone, clarinet",
    country: "North Macedonia (Štip / Skopje)",
    traditionSlug: "balkan-brass",
    bio: "Songlines: Štip, 20 December 1950 — Skopje, 22 May 2023. Wedding clarinet and saxophone. Father Ilmi Jašarov. Not Kočani.",
  },
  {
    slug: "aurel-ionita",
    name: "Aurel Ioniță",
    role: "Violin, voice",
    country: "Romania (Bucharest)",
    traditionSlug: "lautareasca",
    bio: "Named leader of Mahala Rai Banda on Crammed and Asphalt Tango cards. Public from 2004. Clejani kinship not filed.",
  },
  {
    slug: "naat-veliov",
    name: "Naat Veliov",
    years: "b. 1957",
    role: "Trumpet",
    country: "North Macedonia (Kočani)",
    traditionSlug: "balkan-brass",
    bio: "Macedonian notices: Kočani, 25 May 1957. Trumpet of the Kočani Orkestar. Grandfather Ahmet, trumpet. Led the public name; English Wikipedia says until 2000.",
  },
  {
    slug: "ando-drom",
    name: "Ando Drom",
    years: "from 1984",
    role: "Voice, guitar, kanna — inward song",
    country: "Hungary (Budapest)",
    traditionSlug: "vlax-song",
    bio: "Romani: on the road. Jenő Zsigó. Rombase: after Kalyi Jag, a named public group of inward song. Not cigányzene.",
  },
  {
    slug: "jeno-zsigo",
    name: "Jenő Zsigó",
    role: "Voice, instruments — director",
    country: "Hungary (Budapest)",
    traditionSlug: "vlax-song",
    bio: "Musical director of Ando Drom, from 1984 in public notices.",
  },
  {
    slug: "ternipe",
    name: "Ternipe",
    years: "from 1989",
    role: "Voice, guitar — inward song",
    country: "Hungary",
    traditionSlug: "vlax-song",
    bio: "Romani: youth. Rombase: Vlach ensemble, traditional approach. Szabolcs-Szatmár-Bereg / Budapest, 1989.",
  },
  {
    slug: "romanyi-rota",
    name: "Rományi Rota",
    years: "from 1985",
    role: "Voice — inward song",
    country: "Hungary (Nagyecsed)",
    traditionSlug: "vlax-song",
    bio: "Roma Wheel. Rombase. Same town-world as Kalyi Jag. A different family.",
  },
  {
    slug: "kanizsa-csillagai",
    name: "Kanizsa Csillagai",
    years: "from 1993",
    role: "Voice, guitar — Beás song",
    country: "Hungary (Nagykanizsa)",
    traditionSlug: "vlax-song",
    bio: "Stars of Kanizsa. Beás public family. Underground Magazin: first stage 28 February 1993. Horváth Zoltán.",
  },
  {
    slug: "zoltan-horvath-kanizsa",
    name: "Horváth Zoltán",
    role: "Guitar, voice",
    country: "Hungary (Nagykanizsa)",
    traditionSlug: "vlax-song",
    bio: "Leader of Kanizsa Csillagai. Underground Magazin, 2005. Not the café Horváth line.",
  },
];

export const LINEAGE_PATCHES: Record<string, Record<string, unknown>> = {
  "vera-bila": {
    generation: 1,
    born: "22 May 1954",
    died: "12 March 2019",
    bornPlace: "Rokycany",
    diedPlace: "Plzeň",
    bio: "Giňa clan. Father Karol/Karel Giňa, singer. Birth name / alternative Věra Giňová (RomArchive). Heart attack; Faculty Hospital Plzeň (iDNES / Radio Prague).",
  },
  "janos-bihari": {
    generation: 1,
    born: "21 October 1764",
    died: "26 April 1827",
    bornPlace: "Nagyabony",
    diedPlace: "Pest",
    bio: "Lexicon. Verbunkos violin. Five-piece band in Pest from about 1801.",
  },
  "gabi-lunca": {
    generation: 2,
    born: "16 October 1938",
    died: "2 April 2021",
    bornPlace: "Vărbilău, Prahova",
    diedPlace: "Ilfov / Bucharest",
    bio: "Digi24. Father Dumitru, violin.",
  },
  "esma-redzepova": {
    generation: 1,
    born: "1943",
    died: "11 December 2016",
    bornPlace: "Skopje, old town",
    diedPlace: "Skopje",
    bio: "BBC death; Guardian birth in the old town. Day of birth not filed from a second notice here.",
  },
  "ferus-mustafov": {
    generation: 1,
    born: "20 December 1950",
    died: "22 May 2023",
    bornPlace: "Štip",
    diedPlace: "Skopje",
    bio: "Songlines. Father Ilmi Jašarov, saxophone.",
  },
  "naat-veliov": {
    generation: 1,
    born: "25 May 1957",
    bornPlace: "Kočani",
    bio: "Macedonian notices. Trumpet. Grandfather Ahmet.",
  },
};

export const NEW_SOURCES: {
  group: string;
  items: {
    id: string;
    kind: string;
    title: string;
    credit?: string;
    year?: string;
    place?: string;
    url?: string;
    used?: string;
  }[];
}[] = [
  {
    group: "flamenco",
    items: [
      {
        "id": "blanes-2006-r3",
        "kind": "article",
        "title": "The atheist anthropologist: Believers and non-believers in anthropological fieldwork",
        "credit": "Ruy Llera Blanes, Social Anthropology 14(2)",
        "year": "2006",
        "url": "https://www.ics.ulisboa.pt/file/4567/download?token=2OAUOtr5",
        "used": "Alabanzas chapter: origin of the Filadelfia church in France, Spain in the 1960s, Portugal from the 1970s and recognised in 1979; the Madrid church known as the ‘Artists’ Church’ (footnote 3 and fieldwork account)."
      },
      {
        "id": "musee-protestant-lecossec-r3",
        "kind": "web",
        "title": "Clément Le Cossec (1921–2001)",
        "credit": "APATZI, Musée protestant",
        "url": "https://museeprotestant.org/en/notice/clement-le-cossec-1921-2001/",
        "used": "Alabanzas chapter: Le Cossec’s first contacts in 1947, work from 1950, the first Romani preachers, the movement’s autonomy."
      },
      {
        "id": "bne-camaron-2017",
        "kind": "web",
        "title": "25 años sin Camarón de la Isla",
        "credit": "Laura Alonso Arce, Biblioteca Nacional de España",
        "year": "2017",
        "url": "https://www.bne.es/es/blog/blog-bne/25-anos-sin-camaron-de-la-isla",
        "used": "Monje Cruz family page: Montilla contest 1962; Madrid; Al verte las flores lloran 1968; La leyenda del tiempo 1979 and its instruments and sales; the quotation; death 2 July 1992; funeral. The library gives his birth as 1952 and writes Monge. The archive page keeps 1950 and Monje, and both should be checked against a second source."
      },
      {
        "id": "junta-nina-peines-bic",
        "kind": "web",
        "title": "Las grabaciones de La Niña de los Peines, declaradas bien de interés cultural",
        "credit": "Junta de Andalucía, Consejo de Gobierno",
        "url": "https://www.juntadeandalucia.es/consejo/970599.htm",
        "used": "Pavón family page: full name, birth and death dates, recordings 1910-1950 (more than 170 cantes), palos, friends and guitarists, the decree’s wording. The page is undated, so no date for the declaration is given. In Spanish; translated."
      },
      {
        "id": "visitemporda-amaya",
        "kind": "web",
        "title": "Carmen Amaya (biographical note)",
        "credit": "Visit Empordà, Consell Comarcal del Baix Empordà",
        "url": "https://visitemporda.com/en/recomenacions/propostes/patrimoni-cultural/personatges/carmen-amaya/",
        "used": "Amaya family page: Somorrostro; taverns with her father; Raquel Meller; Paris 1929; tours and films; self-taught style; Begur from 1961; death 19 November 1963."
      },
      {
        "id": "carnegiehall-amaya-1942",
        "kind": "record",
        "title": "Carmen Amaya with Antonio Triana, Main Hall, 13 December 1942",
        "credit": "Carnegie Hall Linked Open Data",
        "year": "1942",
        "url": "https://data.carnegiehall.org/events/30535/about",
        "used": "Amaya family page: Carnegie Hall billing, date, Sabicas and Antonio Triana."
      },
    ],
  },
  {
    group: "east",
    items: [
      {
        "id": "ria-erdenko-2026-r3",
        "kind": "web",
        "title": "Причиной смерти создателя группы «Лойко» Эрденко стала длительная болезнь",
        "credit": "RIA Novosti",
        "year": "2026",
        "url": "https://ria.ru/20260928/erdenko-2120688410.html",
        "used": "Loyko family page: death on 25 September 2026, aged 67, after a long illness, reported by people around him. Translated from Russian. The agency’s claim of a 1991 Rolling Stones album is not used."
      },
      {
        "id": "rroma-kolpakov-2025-r3",
        "kind": "web",
        "title": "Alexander “Sacha” Kolpakov",
        "credit": "rroma.org",
        "year": "2025",
        "url": "https://rroma.org/alexander-sacha-kolpakov/",
        "used": "Kolpakov family page: a notice dated 14 November 2025 saying he had died the day before, confirming the family’s date of 13 November 2025. Place of death is not given here."
      },
      {
        "id": "independent-bajramovic-r3",
        "kind": "web",
        "title": "Saban Bajramovic: ‘Gypsy king’ of Serbia (obituary)",
        "credit": "The Independent",
        "url": "https://www.independent.co.uk/news/obituaries/saban-bajramovic-gypsy-king-of-serbia-845067.html",
        "used": "Bajramović family page: orphaned, four years of school, deserted at eighteen, a year on Goli Otok, first recording 1964, the band, 1990s decline, Šestić, 2007 guest appearance on Fanfare Ciocărlia."
      },
      {
        "id": "guardian-bajramovic-2008-r3",
        "kind": "web",
        "title": "Šaban Bajramović (obituary)",
        "credit": "Garth Cartwright, The Guardian",
        "year": "2008",
        "url": "https://www.theguardian.com/music/2008/aug/15/serbia",
        "used": "Bajramović family page: a year on Goli Otok, learned to read and write there, died of heart failure at home in Niš."
      },
      {
        "id": "allmusic-bajramovic-r3",
        "kind": "web",
        "title": "Saban Bajramovic — Biography",
        "credit": "Jason Ankeny, AllMusic",
        "url": "https://www.allmusic.com/artist/saban-bajramovic-mn0000468670",
        "used": "Bajramović family page: born Niš 16 April 1936; released 1959; debut single 1964; his own estimate of 700 songs; A Gypsy Legend 2001; US tour 2004; died 8 June 2008."
      },
      {
        "id": "wmc-sestic-2008-r3",
        "kind": "web",
        "title": "Producer Dragi Sestic Talks About Saban Bajramovic",
        "credit": "Dragi Šestić, World Music Central",
        "year": "2008",
        "url": "https://worldmusiccentral.org/2008/06/11/producer-dragi-sestic-talks-about-saban-bajramovic/",
        "used": "Bajramović family page: birth in Niš in 1936; why he deserted; the prison football team and the name Black Panther."
      },
      {
        "id": "songlines-fanfare-2021-r3",
        "kind": "web",
        "title": "Fanfare Ciocărlia: A Beginner’s Guide",
        "credit": "Garth Cartwright, Songlines",
        "year": "2021",
        "url": "https://www.songlines.co.uk/content/features/fanfare-ciocarlia-a-beginners-guide",
        "used": "Zece Prăjini family page: brass bands rare in Romania outside this part of Moldavia; learned from fathers; first tour; records 1998–2005; Dan Armeancă on Iag Bari; the band back in the village."
      },
      {
        "id": "silverman-muzikologija-2007-r3",
        "kind": "article",
        "title": "Bulgarian wedding music between folk and chalg: Politics, markets and current directions",
        "credit": "Carol Silverman, Muzikologija 7",
        "year": "2007",
        "url": "https://doi.org/10.2298/muz0707069s",
        "used": "Papazov family page: Trakiya, the 1980s bans and prosecutions, the Mustafov telephone exchange, Papazov’s own words."
      },
      {
        "id": "silverman-balkanology-r3",
        "kind": "book",
        "title": "Ivo Papazov’s Balkanology (introduction)",
        "credit": "Carol Silverman",
        "url": "https://www.perlego.com/book/2013659/ivo-papazovs-balkanology-pdf",
        "used": "Papazov family page: birth name as given by Silverman; Orkestŭr Trakiya the most famous band of the 1970s–80s; the 1991 album Balkanology; the players as Turkish-speaking Muslim Roma."
      },
      {
        "id": "cottrell-clarinet-2006-r3",
        "kind": "book",
        "title": "The Clarinet and its Players in Eastern Europe and Greece",
        "credit": "S. J. Cottrell, in R. Heaton (ed.), The Versatile Clarinet, Routledge",
        "year": "2006",
        "url": "https://openaccess.city.ac.uk/id/eprint/3983/",
        "used": "Papazov family page: family background, zurna and clarinet, Trakiya put together in 1974, imprisonment (citing Buchanan 1996)."
      },
      {
        "id": "agoston-folklore-r3",
        "kind": "article",
        "title": "Improvisation and Variation: Post Communist Bulgaria Challenges National Folklore Tradition",
        "credit": "Ágoston, Folklore: Electronic Journal of Folklore 39",
        "url": "https://www.folklore.ee/folklore/vol39/agoston.pdf",
        "used": "Papazov family page: the 1984–1989 campaign, two arrests, the Joe Boyd tour, “Balkan jazz”. Author’s full name still to be confirmed."
      },
      {
        "id": "crammed-kocani-r3",
        "kind": "web",
        "title": "Koçani Orkestar — artist biography",
        "credit": "Crammed Discs",
        "url": "http://www.crammed.be/index.php?art_id=76&bio=full&id=34",
        "used": "Kočani family page: label’s account of L’Orient est rouge (1997), the line-up and rhythms, the split with Naat Veliov, Alone at My Wedding, collaborations. A label biography, so used as the label’s own account."
      },
      {
        "id": "romarchive-kolpakov-r3",
        "kind": "web",
        "title": "The Kolpakov Family",
        "credit": "Petra Gelbart, RomArchive",
        "url": "https://www.romarchive.eu/en/music/russia/kolpakov-family/",
        "used": "Kolpakov family page: Alexander and Vadim Kolpakov, the Gilori school (Vadim Kolpakov’s words, translated from Romani), Madonna tour 2008–09, the next generation."
      },
      {
        "id": "kolpakov-alexander-r3",
        "kind": "web",
        "title": "Alexander Kolpakov",
        "credit": "vadimkolpakov.com (the family’s own site)",
        "url": "https://vadimkolpakov.com/alexander-kolpakov",
        "used": "Kolpakov family page and Russia chapter: birth, family, career at the Romen Theatre, Kolpakov Trio 1990, death 13 November 2025 (the family’s own attribution), the guitar’s tuning."
      },
      {
        "id": "zingaresca-artists-r3",
        "kind": "web",
        "title": "About the Artists — Zingaresca Ensemble",
        "credit": "Zingaresca Ensemble (the performers’ own site)",
        "url": "https://www.zingaresca.info/artists",
        "used": "Kolpakov family page: Vadim Kolpakov’s training and eight years at the Romen Theatre."
      },
      {
        "id": "timofeyev-ensembles-r3",
        "kind": "web",
        "title": "Ensembles — Zingaresca",
        "credit": "Oleg Timofeyev (own site)",
        "url": "https://russian-guitar.com/ensembles/",
        "used": "Russia chapter: Timofeyev’s dissertation title; Vysotsky, Orekhov and Kolpakov repertoire."
      },
      {
        "id": "orf-loyko-2016-r3",
        "kind": "web",
        "title": "Loyko – Portrait",
        "credit": "ORF Volksgruppen, from the Gypsy Music Network",
        "year": "2016",
        "url": "https://volksgruppen.orf.at/v2/roma/stories/2758124/",
        "used": "Loyko family page: duo of 1990, first album 1993, later line-ups, styles. Translated from German."
      },
      {
        "id": "wmc-erdenko-2026-r3",
        "kind": "web",
        "title": "Sergei Erdenko, Romani Violinist and Founder of Loyko, Dies at 67",
        "credit": "World Music Central",
        "year": "2026",
        "url": "https://worldmusiccentral.org/sergei-erdenko-romani-violinist-and-founder-of-loyko-dies-at-67/",
        "used": "Loyko family page: Erdenko’s training and theatre work, founding 1990, Ireland, 2000 line-up; with RIA Novosti, the death on 25 September 2026, aged 67, after a long illness. The hospital in St Petersburg is only in this notice and is not used."
      },
      {
        "id": "ruskeala-loyko-r3",
        "kind": "web",
        "title": "Trio Loyko",
        "credit": "Ruskeala Symphony festival",
        "url": "https://ruskeala-symphony.com/en/page/loiko",
        "used": "Loyko family page: the name taken from Gorky’s “Makar Chudra”."
      },
      {
        "id": "romarchive-romen-r3",
        "kind": "web",
        "title": "Teatr Romen – Moscow’s Romen Theatre",
        "credit": "Petra Gelbart, RomArchive",
        "url": "https://www.romarchive.eu/en/music/russia/teatr-romen-moscows-romen-theatre/",
        "used": "Russia chapter: the Romen Theatre as heir to the choirs and a socialist project; its own date of 16 December 1931; repertoire; the 1970s film."
      },
      {
        "id": "piotrowska-2022-r3",
        "kind": "article",
        "title": "Tsyganshchina (цыганщина) and Romani Musicians in Tsarist, Soviet and Post-Soviet Russia: Change and Continuity",
        "credit": "Anna G. Piotrowska, European History Quarterly (SAGE)",
        "year": "2022",
        "url": "https://journals.sagepub.com/doi/10.1177/02656914221097293",
        "used": "Russia chapter: after 1917; the label tsyganshchina; emigration; factory clubs; Leningrad Ethnographic Theatre; Romen; Lebedev, Chernaya, Poliakov; the seven-string guitar as a marker."
      },
      {
        "id": "shapoval-2023-r3",
        "kind": "article",
        "title": "Repertoire control of pre-war Roma pop: from aesthetic to ideological criteria",
        "credit": "V. V. Shapoval, Bulletin of the Moscow City Pedagogical University",
        "year": "2023",
        "url": "https://vestnik-historicalsciences.mgpu.ru/2024/02/15/repertoire-control-of-pre-war-roma-pop-from-aesthetic-to-ideological-criteria/?lang=en",
        "used": "Russia chapter: Glavrepertkom control of stage and gramophone repertoire; translation demanded; the shift to ideological criteria; romance rehabilitated in 1939. Abstract only."
      },
      {
        "id": "unesco-at-lovara",
        "kind": "web",
        "title": "Songs of the Lovara (oral traditions in Burgenland and Vienna, inscribed 2011)",
        "credit": "Austrian UNESCO Commission",
        "url": "https://www.unesco.at/en/culture/intangible-cultural-heritage/inventory/element/songs-of-the-lovara",
        "used": "Nikolić-Lakatos family page: meaning of Lovara; arrival about 150 years ago; persecution; song genres; named singers; 2011 inscription."
      },
      {
        "id": "mmrc-ruzake-gila",
        "kind": "web",
        "title": "Ružake gila (Ruža’s songs): a digital exhibition on Ruža Nikolić-Lakatos",
        "credit": "Ursula Hemetek and team, Music and Minorities Research Center, mdw Vienna",
        "url": "https://www.mdw.ac.at/musicandminorities/projects/ruzake-gila/",
        "used": "Nikolić-Lakatos family page: ambassador role; Oberwart Song; recordings (100+ hours, first 25 October 1989); Phonogrammarchiv holdings from 1960; 2011 inscription on her initiative; exhibition 2023-2025."
      },
      {
        id: "piotrowska-tsyganshchina-2022",
        kind: "article",
        title: "Tsyganshchina and Romani Musicians in Tsarist, Soviet and Post-Soviet Russia: Change and Continuity",
        credit: "Anna G. Piotrowska, European History Quarterly",
        year: "2022",
        url: "https://journals.sagepub.com/doi/10.1177/02656914221097293",
        used: "Russian Romani romances: Orlov / Ivan Sokolov choir (1774, called semi-legendary), freed 1807, Ilya Sokolov and the Sokolovsky choir, family dynasties (Sokolovs, Shishkins), Leningrad Ethnographic Theatre 1929, Indo-Romen 1931.",
      },
      {
        id: "coe-russia-romani-history",
        kind: "web",
        title: "Factsheets on Romani History: Russian Empire",
        credit: "Council of Europe",
        url: "https://rm.coe.int/russian-empire-factsheets-on-romani-history/16808b1a40",
        used: "Russian Romani romances: Orlov choir at Pushkino (gives 1775), Ivan then Ilya Sokolov, serfs freed, move to Moscow. The founding year differs from Piotrowska, so the page says 1770s.",
      },
      {
        id: "scott-gypsy-choir-2008",
        kind: "article",
        title: "The Nineteenth-Century Russian Gypsy Choir and the Performance of Otherness",
        credit: "Erik R. Scott, ISEEES, UC Berkeley",
        year: "2008",
        url: "https://iseees.berkeley.edu/sites/default/files/2008-08-scott.pdf",
        used: "Russian Romani romances: after 1812 the choirs move from estate and officers’ gatherings to the traktir (tavern).",
      },
      {
        id: "teatr-romen-history",
        kind: "web",
        title: "О театре (About the theatre)",
        credit: "Theatre Romen, Moscow",
        url: "https://teatr-romen.ru/teatr-history/",
        used: "Russian Romani romances: Indo-Romen studio opened 24 January 1931; idea of Georgy and Ivan Lebedev; Life on Wheels; first plays in Romani by Romani playwrights.",
      },
      {
        id: "unesco-ru-romen",
        kind: "web",
        title: "Following the Romani Star",
        credit: "Commission of the Russian Federation for UNESCO",
        url: "https://unesco.ru/en/news/47-romen-theatre/",
        used: "Russian Romani romances: Yar restaurant; Nikolai Shishkin’s troupe; Yanshin from 1937 adds Russian and foreign classics in Russian.",
      },
    ],
  },
  {
    group: "transmission-new",
    items: [
      {
        "id": "kaustinen-gronfors-2026",
        "kind": "web",
        "title": "Band of the Year 2026: Hilja Grönfors",
        "credit": "Kaustinen Folk Music Festival",
        "year": "2026",
        "url": "https://kaustinen.net/en/band-of-the-year/",
        "used": "Grönfors family page: named as the person associated with Finnish Roma music today; master folk singer; collected songs. The page says “hundreds of songs”; the archive uses the Uniarts figure of about 130 recorded."
      },
      {
        "id": "nuska-klenovec-kokava-2015",
        "kind": "article",
        "title": "Intergenerational Transmission of Romani Musical Knowledge and Skills in Klenovec and Kokava",
        "credit": "Petr Nuska",
        "year": "2015",
        "url": "https://etnomuzikologie.eu/wp-content/uploads/2020/02/nuska.pdf",
        "used": "Slovak and Czech chapter: family teaching compared with state music education; the Ševčíková and Gelbart debate on talent. Author confirmed from the PDF (Petr Nuska). A journal title is not printed on the copy used here, so none is given."
      },
      {
        "id": "beckerman-gelbart-uhrovska",
        "kind": "article",
        "title": "Echoes of Roma in the Reception of the Uhrovska Manuscript",
        "credit": "Michael Beckerman and Petra Gelbart, RomArchive",
        "url": "https://www.romarchive.eu/en/music/classical-music/echoes-roma-reception-uhrovska-manuscript/",
        "used": "Slovak and Czech chapter: manuscript from the 1730s; piece 230 marked Czigany; unclear meaning; contested Romani authorship."
      },
      {
        "id": "belisova-rompop-superstar",
        "kind": "article",
        "title": "From Rom-pop to Superstar: Contemporary Forms of Presenting Roma Music in Slovakia",
        "credit": "Jana Belišová",
        "url": "https://www.academia.edu/42019018/From_Rom_pop_to_Superstar_Contemporary_Forms_of_Presenting_Roma_Music_in_Slovakia",
        "used": "Slovak and Czech chapter: neve giľa and rom-pop; mostly eastern Slovakia; pop elements with traditional words; replacing older songs in segregated communities."
      },
      {
        "id": "vyvoj-romskych-hudieb-abstract",
        "kind": "article",
        "title": "Vývoj rómskych hudieb na Slovensku (Development of Romani Bands in Slovakia), habilitation lecture abstract",
        "credit": "Jana Ambrózová, Constantine the Philosopher University in Nitra",
        "year": "2022",
        "url": "https://www.academia.edu/155550509/V%C3%BDvoj_r%C3%B3mskych_hudieb_na_Slovensku_Kult%C3%BArno_spolo%C4%8Densk%C3%A9_faktory_ich_%C5%BE%C3%A1nrovej_a_hudobno_n%C3%A1strojovej_diverzifik%C3%A1cie_Development_of_Romani_Bands_in_Slovakia_Socio_Cultural_Factors_of_Their_Genre_and_Instrumental_Diversification_",
        "used": "Slovak and Czech chapter: Slovak Roma and Hungarian Roma instrumental trade; string and cimbalom bands from the 18th century; research since the 1950s; changes since the 1960s and 1990s. Author and date confirmed from the Academia.edu record (Jana Ambrózová, habilitation lecture, 2022). Only the abstract was read."
      },
      {
        "id": "indianexpress-gulabo-2016",
        "kind": "article",
        "title": "Padma Shri recipient Gulabo: Sapera dance has a beginning but no end, it just goes on and on",
        "credit": "Mahim Pratap Singh, The Indian Express",
        "year": "2016",
        "url": "https://indianexpress.com/article/india/india-news-india/padma-shri-recipient-gulabo-sapera-dance-has-a-beginning-but-no-end-it-just-goes-on-and-on/",
        "used": "Kalbelia chapter: Gulabo’s own account of the name Kalbeliya, the Pushkar fair in 1985, the Padma Shri 2016, the Rakhi album 2002 with Thierry Robin. Personal testimony, attributed to her. Her account of her birth is left out. The US festival date differs from Joncheere, so it is left out."
      },
      {
        "id": "our-migration-story-1530",
        "kind": "web",
        "title": "Romani Gypsies in sixteenth-century Britain",
        "credit": "Our Migration Story (Becky Taylor and others)",
        "url": "https://www.ourmigrationstory.org.uk/oms/romani-gypsies-in-16th-century-britain",
        "used": "Romanichal and Traveller chapter: 1505 Scotland, 1513 or 1514 England; the Egyptians Act 1530 and its repeal in 1840; early welcome and payment for music."
      },
      {
        "id": "iriss-gt-timeline-2017",
        "kind": "web",
        "title": "Gypsy Traveller history in Scotland (timeline)",
        "credit": "Shamus McPhee, IRISS",
        "year": "2017",
        "url": "https://www.iriss.org.uk/wp-content/uploads/2017/06/gt-timeline-A4-web.pdf",
        "used": "Romanichal and Traveller chapter: 1505 payment of £7 to the Egyptians; entertainment or pilgrimage unclear. It dates the first English record 1514, Our Migration Story says 1513 or 1514, so the page says 1513 or 1514."
      },
      {
        "id": "coe-roma-traveller-history",
        "kind": "web",
        "title": "The history of Roma and Traveller communities (historical briefing)",
        "credit": "Council of Europe, CDADI",
        "year": "2024",
        "url": "https://rm.coe.int/cdadi-2024-12-tool-3-historical-briefings-roma-and-travellers-communit/1680b5e81b",
        "used": "Romanichal and Traveller chapter: Romanichals as a Romani subgroup in England; Travellers listed separately; sixteenth-century records and expulsion attempts."
      },
      {
        "id": "udir-romanifolket-tatere",
        "kind": "web",
        "title": "Romanifolk/tatere",
        "credit": "Utdanningsdirektoratet (Norwegian Directorate for Education and Training)",
        "url": "https://www.udir.no/laring-og-trivsel/nasjonale-minoriteter/romanifolktatere/",
        "used": "Reisende history chapter: names; 16th-century arrival; 1536 expulsion orders; travelling economy; music and fiddlers; child welfare law 1896, vagrancy law 1900; Norsk misjon blant hjemløse from 1897; at least 1,500 children; Svanviken until 1989; sterilisation figures; apology February 1998; Latjo Drom; RFL 1995. In Norwegian; paraphrased."
      },
      {
        "id": "nie-apology-2015",
        "kind": "web",
        "title": "State issues new apology to Romani",
        "credit": "Nina Berglund, Norway’s News in English",
        "year": "2015",
        "url": "https://www.newsinenglish.no/2015/06/01/state-issues-new-apology-to-romani/",
        "used": "Reisende history chapter: Vollebæk commission report and quote; 1998 apology called weak; new government apology 1 June 2015."
      },
      {
        "id": "coe-kaale-finland",
        "kind": "web",
        "title": "Kaale in Finland (Factsheets on Romani culture 3.8)",
        "credit": "Henry Hedman and Tuula Åkerlund, Council of Europe",
        "url": "https://rm.coe.int/factsheets-on-romani-culture-3-8-kaale-in-finland/1680aac39c",
        "used": "Kaale history chapter: 16th-century arrival; Kastelholm 1559 deportation record; mainland settlement about twenty years later; competing hypotheses on the route (east via Russia, west via Denmark and Scotland, or both); itinerant until the 1960s."
      },
      {
        "id": "fmq-finnish-romani-2016",
        "kind": "article",
        "title": "Music of the Finnish Romani: roaming and singing",
        "credit": "Finnish Music Quarterly",
        "year": "2016",
        "url": "https://www.fmq.fi/articles/music-of-the-finnish-romani-roaming-and-singing",
        "used": "Kaale history chapter: Blomster on visibility from c. 1900; post-war change; Olavi Virta; Markus Allan and Taisto Tammi name changes; Anneli Sari; Åberg on tango; Hortto Kaalo protest song; Christian music. FMQ calls the protest title the first album, Wikipedia a debut single, so the page says only that it is a protest song."
      },
      {
        "id": "heritage-finnish-roma-singing",
        "kind": "web",
        "title": "Singing tradition of Finnish Roma people",
        "credit": "Elävän perinnön wikiluettelo (Finnish Heritage Agency, living heritage wiki)",
        "url": "https://wiki.aineetonkulttuuriperinto.fi/wiki/Singing_tradition_of_Finnish_Roma_people",
        "used": "Kaale history chapter: oral, family-centred tradition; themes of the songs; Romani-language songs as protected communication; euphemisms; rekilaulu kept longer in the Romani population."
      },
      {
        "id": "uniarts-gronfors",
        "kind": "web",
        "title": "Honorary doctor Hilja Grönfors: A child who sang out her happiness",
        "credit": "Uniarts Helsinki",
        "url": "https://www.uniarts.fi/en/articles/interviews/a-child-who-sang-out-her-happiness/",
        "used": "Kaale history chapter: 1996 course; collecting by car from the 1990s; handwritten words, melodies from memory; about 130 songs recorded, two songbooks; market and might songs. The Kaustinen festival page says she collected hundreds of songs; the page uses the Uniarts figure."
      },
      {
        id: "topic-songs-open-road-1975",
        kind: "record",
        title: "Songs of the Open Road: Gypsies, Travellers & Country Singers (Topic 12T253), sleeve notes",
        credit: "Mike Yates (recordings and notes)",
        year: "1975",
        url: "https://www.topicrecords.co.uk/wp-content/uploads/TSDL253.pdf",
        used: "Romanichal and Traveller song: track list with Jasper, Levi, Phoebe and Wiggy Smith and Mary Ann Haynes; “All Through Mi Rakli” as an Anglo-Romani song kept among English Gypsies. Haynes’s birth year differs between Yates’s 1975 and 1985 notes, so this archive gives none.",
      },
      {
        id: "topic-travellers-1985",
        kind: "record",
        title: "Travellers: Songs, Stories and Tunes from English Gypsies (Topic 12TS395), sleeve notes",
        credit: "Mike Yates (recordings and notes)",
        year: "1985",
        url: "https://www.topicrecords.co.uk/wp-content/uploads/TSDL395.pdf",
        used: "Romanichal and Traveller song: Mary Ann Haynes, horse dealer’s daughter, flower seller in Brighton, close to a hundred songs to Yates, died 1977.",
      },
      {
        id: "eatmt-phoebe-smith",
        kind: "article",
        title: "Phoebe Smith",
        credit: "Mike Yates, East Anglian Traditional Music Trust",
        url: "https://www.eatmt.org.uk/phoebe-smith/",
        used: "Romanichal and Traveller song: born Faversham 1913, Scamp family, fruit picking in Kent, songs from elder sisters and uncle Oliver Scamp, settled near Woodbridge.",
      },
      {
        id: "mainlynorfolk-blacksmith",
        kind: "article",
        title: "The Blacksmith / A Blacksmith Courted Me (Roud 816)",
        credit: "Mainly Norfolk",
        url: "https://www.mainlynorfolk.info/shirley.collins/songs/theblacksmith.html",
        used: "Romanichal and Traveller song: Peter Kennedy recorded Phoebe Smith in Melton, July 1956 (sources differ on 8 or 9 July); Shirley Collins’s 1963 recording learned from her.",
      },
      {
        id: "snl-elias-akselsen",
        kind: "web",
        title: "Elias Akselsen",
        credit: "Store norske leksikon (Kjell Bitustøyl, Jon Vidar Bergan)",
        url: "https://snl.no/Elias_Akselsen",
        used: "Reisende: born Årnes, 27 September 1947; foremost representative of romanifolk music in Norway, public from the late 1990s; NRK folk music prize 2001; state artist grant from 2010.",
      },
      {
        id: "norden-akselsen-2019",
        kind: "web",
        title: "Elias Akselsen — Nordic Council Music Prize 2019 nominee",
        credit: "Nordic Council",
        year: "2019",
        url: "https://www.norden.org/en/nominerade/elias-akselsen",
        used: "Reisende: repertoire of secular and religious songs of Scandinavian and American origin, sung in Norwegian or Swedish; church services, dance-band fairs, folk-music stage.",
      },
      {
        id: "kulturdirektoratet-akselsen-2023",
        kind: "web",
        title: "Elias Akselsen får Kulturrådets ærespris for 2023",
        credit: "Kulturdirektoratet (Arts Council Norway)",
        year: "2023",
        url: "https://www.kulturdirektoratet.no/aktuelt/elias-akselsen-faar-kulturraadets-aerespris-for-2023",
        used: "Reisende: honorary award 2023; Akselsen’s own words (translated): songs “forbidden to perform until 1992”; as a child he remembered his father being fined for singing at a market in Solør. The source does not say who forbade them.",
      },
      {
        id: "nrk-akselsen-2010",
        kind: "web",
        title: "Elias Akselsen fryktet presten mest",
        credit: "Øyvind Bye Skille, NRK",
        year: "2010",
        url: "https://www.nrk.no/kultur/elias-akselsen-fryktet-presten-mest-1.7072034",
        used: "Reisende: went to Sweden at 17; met Cornelis Vreeswijk and Fred Åkerström there.",
      },
      {
        id: "unesco-kalbelia-decision-2010",
        kind: "web",
        title: "Decision 5.COM 6.16 and nomination file 00340: Kalbelia folk songs and dances of Rajasthan",
        credit: "UNESCO Intergovernmental Committee for the Safeguarding of the Intangible Cultural Heritage",
        year: "2010",
        url: "https://ich.unesco.org/en/decisions/5.COM/6.16",
        used: "Kalbelia: inscription 2010; instruments khanjari, poongi, chang / daph; Loor (Holi) and Matku dances; oral transmission with no texts or manuals; origin story of Guru Kanni Pavji; districts Jodhpur, Jaisalmer, Jalore, Barmer, and Jaipur and Pushkar. Filed as the nomination’s own account.",
      },
    ],
  },
  {
    group: "hungary",
    items: [
      {
        "id": "kovalcsik-kalyi-2011-r3",
        "kind": "article",
        "title": "A folklórzenétől a rockoperáig – A Kalyi Jag jelentősége és helye a magyarországi és európai cigány népzenei együttesek között",
        "credit": "Katalin Kovalcsik, cigany-zene.hu",
        "year": "2011",
        "url": "https://cigany-zene.hu/2011/01/kovalcsik-katalin-a-folklorzenetol-a-rockoperaig-a-kalyi-jag-jelentosege-es-helye-a-magyarorszagi-es-europai-cigany-nepzenei-egyuttesek-kozott/",
        "used": "Kalyi Jag family page and the Central Europe chapter: hostels, licence 1980, tour 1981, táncház 1982, line-up, record sales and discography 1987–1993, Magnetenshow 1993; Daróczi–Bársony folklore movement; hostels and guitars; Nagyecsed offshoots. Translated from Hungarian."
      },
      {
        id: "fiddle-channel-2020",
        kind: "video",
        title: "Hungarian Gypsy Music?",
        credit: "The Fiddle Channel",
        year: "2020",
        url: "https://www.youtube.com/watch?v=k9oaSVpE3kM",
        used: "Hungary chapter §05 and Cigányzene. Liszt 1859; 1423; 1681 preacher; 1683 noble’s fiddler; Mihály Barna 1737 (Sárosi doubts); verbunkos scale; Rózsavölgyi / Rosenthal 1835; Gyula–Arad 1892; Monti 1904; Dinicu; Bartók 1904–06; Rajkó 1952; State Folk Ensemble 1951; táncház (Timár, Halmos, Sebő, Martin); Muzsikás 1972; Bogyiszló / Kiss János Ökrös 1983 on Later; Tcha Limberger on Magyar nóta. Auto-captions; names checked against this archive.",
      },
      {
        id: "jimmy-grant-limberger",
        kind: "video",
        title: "An Interview with Tcha Limberger (Les Violons De Bruxelles, Tcha Limberger Trio)",
        credit: "Jimmy Grant",
        url: "https://youtu.be/CSGObB0WIqw",
        used: "Hungarian chapter Limberger testimony (nobility-hire telling, fado, both village and nóta, band chairs). Holland–Hungary: Western “Hungarian” ≠ Budapest book. Gypsy jazz: Django kept separate. Transmission: local repertoire or no money (Transylvania Hungarian and Romanian books). Limberger family. Auto-captions cleaned; names not invented from ASR. Description also points to the Hankó/Boross tape.",
      },
      {
        id: "limberger-hanko-boross-2020",
        kind: "video",
        title: "Hanko Ferenc and Boros Lajos",
        credit: "Tcha Limberger",
        year: "2020",
        url: "https://youtu.be/8Mw2Ay4FBSE",
        used: "Boross family and artist page. Home tape: Hankó Ferenc brács, Boross Lajos violin. Dutch tour, 1960s (“I believe”). Back to back after an argument. Bible for brács players of Magyar nóta. Koen De Cauter’s distorted copy; Edely Pitios; Revox. Upload 9 December 2020. Limberger writes Boros; this archive keeps Boross. Cross-linked from the Limberger family and the Hungarian testimony block.",
      },
      {
        id: "arcanum-bihari",
        kind: "web",
        title: "Bihari János",
        credit: "Magyar életrajzi lexikon / Arcanum",
        url: "https://www.arcanum.com/hu/online-kiadvanyok/Lexikonok-magyar-eletrajzi-lexikon-7428D/b-74700/bihari-janos-74BEB/",
        used: "Nagyabony 21 Oct 1764 — Pest 26 Apr 1827; five-piece band; Liszt 1822; left arm 1824; Rákóczi authorship unproven; Káldy’s Beethoven claim.",
      },
      {
        id: "abony-bihari",
        kind: "web",
        title: "260 éve született Bihari János",
        credit: "Abony város hivatalos honlapja",
        year: "2024",
        url: "https://www.abony.hu/hirek/item/1712-260-eve-szuletett-bihari-janos",
        used: "Second notice of the same birth and death dates as the lexicon.",
      },
      {
        id: "kultura-kalyi-2008",
        kind: "web",
        title: "Harmincéves a Kalyi Jag",
        credit: "kultura.hu / Varga Gusztáv",
        year: "2008",
        url: "https://kultura.hu/harminceves-kalyi-jag/",
        used: "End of August 1978; Nagyecsed–Budapest; Bari Károly name; Népművészet Ifjú Mestere 1979.",
      },
      {
        id: "zenekarokaz-johan",
        kind: "web",
        title: "Johan János prímás és zenekara",
        credit: "Johan János (first person)",
        url: "https://www.zenekarokaz.hu/johan-janos-primas-es-zenekara",
        used: "Own orchestra 2005; 100 Tagú 2012–2025; MNCz from 2026; 2008 competition.",
      },
      {
        id: "jozsefvaros-mncz-2026",
        kind: "web",
        title: "A régi-új Magyar Nemzeti Cigányzenekar 30 éves",
        credit: "Józsefváros Újság / Bányay Géza",
        year: "2026",
        url: "https://jozsefvarosujsag.hu/a-regi-uj-magyar-nemzeti-ciganyzenekar-30-eves/",
        used: "Idea in the 1980s; band from 1994 under ifj. Sánta Ferenc; Johan restart; 1 April, Hagyományok Háza.",
      },
      {
        id: "kultura-johan-2026",
        kind: "web",
        title: "Johan János interview",
        credit: "kultura.hu",
        year: "2026",
        url: "https://kultura.hu/johan-janos-ugy-tunik-ma-az-emberek-inkabb-nezik-es-csak-masodsorban-hallgatjak-a-zenet/",
        used: "January 2026 decision to bring MNCz back; that page says founded 1988 — kept as a conflict with 1994.",
      },
    ],
  },
  {
    group: "lautari",
    items: [
      {
        "id": "bbc-lunca-listeners-2002-r3",
        "kind": "web",
        "title": "Awards for World Music — Listeners Award: Gabi Lunca",
        "credit": "BBC Radio 3",
        "year": "2002",
        "url": "https://www.bbc.co.uk/radio3/world/listenersgabi.shtml",
        "used": "Gabi Luncă family page: nomination for the Listeners Award at BBC Radio 3’s Awards for World Music. The archived page lists her among the nominations; the winner was to be announced on 28 January. AGERPRES dates the nomination to 2002."
      },
      {
        "id": "agerpres-lunca-2021-r3",
        "kind": "web",
        "title": "A murit Gabi Luncă (fişă biografică)",
        "credit": "AGERPRES (Cristian Anghelache)",
        "year": "2021",
        "url": "https://agerpres.ro/documentare/2021/04/03/a-murit-gabi-lunca-fisa-biografica--690251",
        "used": "Gabi Luncă family page: first radio recordings 1955–57, Electrecord album, marriage 1964, ensemble from 1973, tours 1980–1992, Dinamo concert 1991, Sounds From a Bygone Age Vol. 5, Listeners Award nomination 2002. AGERPRES cites folclor-romanesc.ro, bestmusic.ro and starmania.ro for parts of the note. The awarding body is named from the BBC Radio 3 awards page."
      },
      {
        "id": "romarchive-manele-r3",
        "kind": "web",
        "title": "Manele",
        "credit": "Margaret Beissinger, RomArchive",
        "url": "https://www.romarchive.eu/en/music/balkan/manele/",
        "used": "Manele chapter: earlier names, outlawing and underground circulation, scales and rhythm, instruments, names of the 1990s and 2000s, the solo manea dance."
      },
      {
        id: "digi24-lunca",
        kind: "web",
        title: "Cine a fost Gabi Luncă",
        credit: "Digi24",
        year: "2021",
        url: "https://www.digi24.ro/stiri/actualitate/cine-a-fost-gabi-lunca-si-a-inceput-cariera-in-1951-iar-dupa-1993-a-cantat-doar-la-slujbe-penticostale-1482977",
        used: "Birth, father, 1951, 1953 Băicoi, 1993 Pentecostal, death 2 April 2021 COVID.",
      },
      {
        id: "asphalt-lunca",
        kind: "web",
        title: "Gabi Luncă",
        credit: "Asphalt Tango Records",
        url: "https://www.asphalt-tango.de/artists/gabi-lunca",
        used: "Vărbilău; father Dumitru; birth 1938. Sibling count (twelve) conflicts with Romanian notices (six) — Later.",
      },
    ],
  },
  {
    group: "east",
    items: [
      {
        id: "bbc-esma-2016",
        kind: "web",
        title: "Esma Redzepova, Macedonia's 'Romany music queen', dies at 73",
        credit: "BBC News",
        year: "2016",
        url: "https://www.bbc.com/news/world-europe-38283554",
        used: "Death Skopje, 11 December 2016, hospital and family, age 73, Romani-language singer.",
      },
      {
        id: "guardian-esma-2016",
        kind: "web",
        title: "Esma Redžepova obituary",
        credit: "The Guardian",
        year: "2016",
        url: "https://www.theguardian.com/world/2016/dec/14/esma-redzepova-obituary",
        used: "Skopje old town; Ibrahim and Canija; Stevo; marriage 1968; Chandigarh 1976 honorary titles.",
      },
      {
        id: "songlines-fanfare-2021",
        kind: "article",
        title: "Fanfare Ciocărlia | A Beginner's Guide",
        credit: "Garth Cartwright, Songlines",
        year: "2021",
        url: "https://www.songlines.co.uk/content/features/fanfare-ciocarlia-a-beginners-guide",
        used: "Henry Ernst, 1996, Zece Prăjini; fanfare / ciocărlia (lark).",
      },
      {
        id: "romarchive-bila-2018",
        kind: "article",
        title: "Věra Bílá",
        credit: "Inka Jurková / RomArchive",
        year: "2018",
        url: "https://www.romarchive.eu/en/collection/p/vera-bila/",
        used: "Giňa / Giňová; Kale public form 1995; named Rokycany players; Rom-pop; RomPop 1996; Kale Kalore 1998; split 2005.",
      },
      {
        id: "pamet-naroda-miko",
        kind: "web",
        title: "Emil Miko (1961)",
        credit: "Paměť národa",
        url: "https://www.pametnaroda.cz/cs/miko-emil-1961",
        used: "Private/local band from 1986 with cousins and Věra Bílá; first CD year 1995 in Miko’s telling.",
      },
      {
        id: "idnes-bila-2019",
        kind: "web",
        title: "Zemřela zpěvačka Věra Bílá",
        credit: "iDNES",
        year: "2019",
        url: "https://www.idnes.cz/kultura/hudba/vera-bila-zemrela.A190312_104512_hudba_ts",
        used: "Death 12 March 2019; Faculty Hospital Plzeň.",
      },
      {
        id: "radio-prague-bila-2019",
        kind: "web",
        title: "Czech Romany singer Věra Bílá dies at 64",
        credit: "Radio Prague International",
        year: "2019",
        url: "https://english.radio.cz/czech-romany-singer-vera-bila-dies-64-8136383",
        used: "Death notice; heart attack; hospital. Journalists’ Ella Fitzgerald / Queen of Romany lines are not a community crown.",
      },
      {
        id: "loc-eva-stan-2019",
        kind: "video",
        title: "Eva Salina & Peter Stan: Serbian Roma Music Concert",
        credit: "Library of Congress / American Folklife Center Homegrown",
        year: "2019",
        url: "https://www.loc.gov/item/webcast-8757/",
        used: "Balkans chapter and Bajramović family. Peter Stan, Serbian/Romanian Roma accordion. Eva Salina interprets Vida Pavlović and Šaban. Not a new family.",
      },
      {
        id: "loc-esma-2016",
        kind: "video",
        title: "Esma Redžepova & Folk Masters Play Romani (Gypsy) & Macedonian Music",
        credit: "Library of Congress Homegrown",
        year: "2016",
        url: "https://www.youtube.com/watch?v=cwvmxeSKnso",
        used: "Teodosievski family. Library title keeps Gypsy. Esma died later in 2016.",
      },
      {
        id: "rferl-khamoro-2012",
        kind: "video",
        title: "Khamoro Festival Of Roma Music In Prague",
        credit: "Radio Free Europe / Radio Liberty",
        year: "2012",
        url: "https://www.youtube.com/watch?v=jg5S6t28i-E",
        used: "Balkans chapter. Parade through Old Town; performers from Macedonia, France, Turkey.",
      },
      {
        id: "arc-ibro-lolov",
        kind: "record",
        title: "Gypsy Music from Bulgaria / Gypsy Dance from Sofia",
        credit: "Ibro Lolov / ARC / NAXOS",
        year: "1998 / 2014",
        url: "https://www.youtube.com/watch?v=T0eMDGgAy1c",
        used: "Named Bulgarian Romani accordion. Official audio, not the NestleBG mix. No family page yet.",
      },
      {
        id: "fm-transylvania-roma-voices",
        kind: "record",
        title: "Transylvania — Roma Voices",
        credit: "FM Records, The Rom Of Fire, Vol. 3",
        year: "2001",
        url: "https://www.youtube.com/watch?v=bmqobam_kfM",
        used: "Romania / lăutărească. Transylvania on the same map. Unknown Artist on the Topic channel.",
      },
      {
        id: "songlines-ferus-2023",
        kind: "article",
        title: "Obituary: Ferus Mustafov (1950–2023)",
        credit: "Kim Burton, Songlines",
        year: "2023",
        url: "https://www.songlines.co.uk/news/obituary-ferus-mustafov-1950-2023",
        used: "Štip 20 December 1950; Skopje 22 May 2023; father Ilmi Jašarov; mother Zumbrut; Sarajevo; Romani TV; Globe Style.",
      },
      {
        id: "asphalt-mahala",
        kind: "web",
        title: "Mahala Rai Banda",
        credit: "Asphalt Tango Records",
        url: "https://www.asphalt-tango.de/artists/mahala-rai-banda",
        used: "Bucharest band. Ghetto Blasters 2009. Not merged with Clejani.",
      },
      {
        id: "rombase-hungary",
        kind: "article",
        title: "The music of the Roma in Hungary",
        credit: "Katalin Kovalcsik / Rombase, University of Graz",
        url: "https://web.archive.org/web/20200806130554/http://rombase.uni-graz.at/cgi-bin/art.cgi?src=data/music/countries/hungary.en.xml",
        used: "Kalyi Jag 1979/1987; Ternipe traditional Vlach; Ando Drom, Amaro Suno, Rományi Rota new genres; Kanizsa Csillagai Boyash after Frácilor.",
      },
      {
        id: "underground-kanizsa-2005",
        kind: "article",
        title: "Kanizsa Csillagai",
        credit: "Underground Magazin",
        year: "2005",
        url: "http://www.undergroundmagazin.hu/cikk.php?id=14387",
        used: "Nagykanizsa; Beás songs; Horváth Zoltán; first stage 28 February 1993.",
      },
    ],
  },
  {
    group: "agenda",
    items: [
      {
        id: "jerez-2027",
        kind: "web",
        title: "Festival de Jerez 2027",
        credit: "festivaldejerez.es / turismojerez.com",
        year: "2027",
        url: "https://www.festivaldejerez.es/",
        used: "31st edition, 19 February–6 March 2027, Jerez de la Frontera.",
      },
      {
        id: "romane-dyvesa-2026",
        kind: "web",
        title: "XXXVIII Romane Dyvesa 2026",
        credit: "Gazeta Lubuska / abilet.pl",
        year: "2026",
        url: "http://romane-dyvesa.com/",
        used: "38th edition, 21 August 2026, Amfiteatr Gorzowski. Ewa Dębicka: a Romani wedding as the year’s frame. Edward Dębicki / Teatr Terno.",
      },
      {
        id: "npr-gipsy-kings-historia-2026",
        kind: "article",
        title: "Gipsy Kings are back",
        credit: "NPR Alt.Latino",
        year: "2026",
        url: "https://www.npr.org/2026/05/20/nx-s1-5826992/gipsy-kings-are-back-julieta-venegas-nortena-roots-and-more",
        used: "Historia, May 2026. Title track played 20 May 2026. Public name: Gipsy Kings featuring Tonino Baliardo.",
      },
      {
        id: "asphalt-devil-rides-again-2025",
        kind: "record",
        title: "The Devil Rides Again",
        credit: "Asphalt Tango Records — Fanfare Ciocărlia feat. Adrian Raso",
        year: "2025",
        url: "https://www.asphalt-tango.de/shop/the-devil-rides-again",
        used: "Second record with Adrian Raso after Devil’s Tale (2014). Official shop.",
      },
    ],
  },
  {
    group: "digital-rooms",
    items: [
      {
        id: "dokuzentrum-heidelberg",
        kind: "archive",
        title: "Dokumentations- und Kulturzentrum Deutscher Sinti und Roma",
        credit: "Heidelberg",
        url: "https://dokuzentrum.sintiundroma.de/",
        used: "Library of about 15,000 media units: 600 years of German Sinti and Roma history, the Porajmos, civil rights after 1945, literature in Romanes. Host of RomArchive from 24 January 2019.",
      },
      {
        id: "fennesz-heinschink-1999",
        kind: "article",
        title: "Tondokumentationen zur Kultur der Roma",
        credit: "Christiane Fennesz-Juhasz, Phonogrammarchiv / OEAW",
        year: "1999",
        url: "https://www.oeaw.ac.at/fileadmin/Institute/PHA/PDF/fennesz_1999.pdf",
        used: "Heinschink Collection ingest 1990–95. 620 hours, 4325 recordings, about 1100 sessions, more than 30 Roma and Sinti groups. Recorded from 1960. About half speech and tale, half music.",
      },
    ],
  },
  {
    group: "origins",
    items: [
      {
        id: "gelbart-is-there",
        kind: "article",
        title: "Is There Such a Thing as Romani Music?",
        credit: "Petra Gelbart / RomArchive",
        url: "https://www.romarchive.eu/en/music/there-such-thing-romani-music",
        used: "Origins chapter, no-single: the circular definition; no one Gypsy scale or rhythm that covers flamenco, jazz manouche, csárdás and the rest.",
      },
      {
        id: "gelbart-anthem",
        kind: "article",
        title: "The Romani Anthem as a Microcosm of Diversity",
        credit: "Petra Gelbart / RomArchive",
        url: "https://www.romarchive.eu/en/music/romani-anthem-microcosm-diversity/",
        used: "Gelem, gelem / Dželem, dželem institutionalised at the first World Romani Congress, 1971. Folk song in the Balkans before that. Verses three and four more or less new at the congress, with the flag.",
      },
      {
        id: "musiklexikon-roma-sinti",
        kind: "article",
        title: "Roma (Romnja) und Sinti (Sintice)",
        credit: "Österreichisches Musiklexikon online",
        url: "http://epub.oeaw.ac.at/ml/musik_R/Roma.xml",
        used: "Roma and Sinti chapter, rooms: Burgenland Roma — Hungarian gypsy music; Sinti — Sinti-jazz; both ethnic mainstream; Romanes vocal tradition almost gone (Heinschink / Fennesz-Juhasz).",
      },
    ],
  },
  {
    group: "gypsy-jazz",
    items: [
      {
        "id": "swr-die-reinhardts-2009",
        "kind": "web",
        "title": "Die Reinhardts (radio feature script)",
        "credit": "Lutz Neitzert, SWR2",
        "year": "2009",
        "url": "https://dneitzer.home.ktk.de/SWR-Reinhardts.pdf",
        "used": "German Sinti chapter: Lourdes meeting with Siegfried Maeker; the band of fourteen and its only concert at the Gürzenich on 4 May 1967; Reinhardt’s own description of his repertoire; Daweli Reinhardt’s comparison of the quintet’s string line-up, with no drums, to the Quintette du Hot Club de France; Waldeck festival, Pentecost 1967 and again in 1968. In German; translated. His claim there to have coined the word Zigeunerjazz is not used, because Siv B. Lie dates the term to the 1970s."
      },
      {
        "id": "djangostation-musik-deutscher-zigeuner",
        "kind": "web",
        "title": "Schnuckenack Reinhardt Quintett: Musik Deutscher Zigeuner",
        "credit": "Django Station",
        "url": "https://www.djangostation.com/Musik-Deutscher-Zigeuner,179.html",
        "used": "German Sinti chapter: concerts in Heidelberg began in November 1967; first album recorded 23-25 November 1968 at Da Camera, Heidelberg; released February 1969; programme. In French; translated."
      },
      {
        "id": "dlf-reinhardt-100",
        "kind": "web",
        "title": "Zum 100. Geburtstag von Schnuckenack Reinhardt: Ein Wahrzeichen der Sinti-Kultur",
        "credit": "Deutschlandfunk Kultur",
        "year": "2021",
        "url": "https://www.deutschlandfunkkultur.de/zum-100-geburtstag-von-schnuckenack-reinhardt-ein-100.html",
        "used": "German Sinti chapter: credited with part of the reason Sinti culture became known again in Germany (only the introduction was read)."
      },
      {
        id: "lie-romarchive-jazz",
        kind: "article",
        title: "Jazz",
        credit: "Siv B. Lie / RomArchive",
        url: "https://www.romarchive.eu/en/music/jazz/",
        used: "Genre in the 1950s from players who had worked with Reinhardt. The term Gypsy jazz, and equivalents, from the 1970s after Musik Deutscher Zigeuner. Not necessarily representative of all Manouche and Sinti listening. Selmer / Selmer-Maccaferri.",
      },
      {
        id: "loeffler-2013",
        kind: "article",
        title: "Interview with Marcel Loeffler, Manouche accordionist",
        credit: "Siv B. Lie / RomArchive",
        year: "2013",
        url: "https://www.romarchive.eu/en/music/jazz/interview-marcel-loeffler-manouche-accordionist/",
        used: "8 November 2013. Alsace. The word jazz manouche did not exist in Django’s time; Loeffler dates it from the 1990s, as French jazz before that. 1980s tours with Mandino Reinhardt.",
      },
      {
        id: "mdz-vol1-discogs",
        kind: "record",
        title: "Musik Deutscher Zigeuner",
        credit: "Schnuckenack Reinhardt Quintett / Da Camera Song SM 95015",
        year: "1969",
        url: "https://www.discogs.com/master/756998-Schnuckenack-Reinhardt-Quintett-Musik-Deutscher-Zigeuner",
        used: "Volume 1, February 1969. German Sinti song page and the gypsy-jazz after-Django section.",
      },
      {
        id: "mdz-vol4-discogs",
        kind: "record",
        title: "Musik Deutscher Zigeuner 4",
        credit: "Schnuckenack Reinhardt Quintett / Da Camera Song SM 95035",
        year: "1972",
        url: "https://www.discogs.com/release/3983154-Schnuckenack-Reinhardt-Quintett-Musik-Deutscher-Zigeuner-4",
        used: "Volume 4, April 1972. Recorded 29–30 November 1971. Häns’che Weiss on lead guitar.",
      },
    ],
  },
];

export const NEW_LATER: Record<string, LaterItem[]> = {
  conflicts: [
    {
      id: "lunca-siblings",
      title: "Dumitru Luncă — six children, or twelve?",
      what: "Digi24 and Romanian notices: Gabi grew up in a family of six children. Asphalt Tango: one of violinist Dumitru Luncă’s 12 children. Birth year and father match. The sibling count does not.",
      whyLater: "Two counts. This page files the father, not the number.",
      sourceTitle: "Digi24 / Asphalt Tango",
      year: "1938",
    },
    {
      id: "puceanu-birth",
      title: "Romica Puceanu — 1926 or 1927?",
      what: "Discogs and several Romanian notices: 19 January 1927, Bucharest. CNCR’s heading on one pass printed 1926–1996 while the body said 1927. This page files the death, not the birth year.",
      whyLater: "One year apart. Both readings remain listed under Later.",
      sourceTitle: "Discogs / CNCR / Romanian notices",
      year: "1926 / 1927",
    },
    {
      id: "magyari-nori-extras",
      title: "Magyari Imre — Siófok, Radics, Royal Szálló, radio 1925",
      what: "The Magyari family once printed Siófok 1909 in his father’s band, assistant primás to Radics Béla, the Royal Szálló, and Magyar Rádió from 1925, attributed to the NORI grave register. The lexicon does not have those lines. The grave page did not return them this pass.",
      whyLater: "Until the original register lines are in hand, they are not on the family.",
      sourceTitle: "NORI grave page (not recovered this pass) vs Arcanum lexicon",
    },
    {
      id: "mihaly-barna",
      title: "Mihály Barna / Barnabás — 1737 quartet, or a fiction?",
      what: "The Fiddle Channel, 2020: first renowned Gypsy violinist and bandleader Mihály Barnabás, 1737 quartet (second violin, harp, bass); credited with a Rákóczi song; said to have fought and been exiled with Prince Ferenc Rákóczi. The same film notes Sárosi: Panna Czinka’s grandfather Mihály Barna was fictitious, and Rákóczi had no Gypsies in his retinue. The Czinka family already files the Rákóczi March as not hers (lexicon).",
      whyLater: "The film names him and doubts him in the same breath. No family page.",
      sourceTitle: "The Fiddle Channel, Hungarian Gypsy Music?",
      year: "1737 / 2020",
      url: "https://www.youtube.com/watch?v=k9oaSVpE3kM",
    },
    {
      id: "gelem-jovanovic-year",
      title: "Gelem, gelem — Žarko Jovanović’s year",
      what: "Gelbart, RomArchive, files the 1971 World Romani Congress act. Wikipedia and several notices name Žarko Jovanović as writer of the lyrics and print 1949. Some notices print 1969. This archive files the congress from Gelbart. The writer’s year waits.",
      whyLater: "Two years in print. The 1971 act is on the origins chapter. The year of the lyrics is not picked.",
      sourceTitle: "Gelbart / Wikipedia / notices",
      year: "1949 / 1969",
    },
    {
      id: "mdz-quintet-1972",
      title: "Schnuckenack Reinhardt Quintett — May or September 1972?",
      what: "German Wikipedia, citing Da Camera Song in Heidelberg: the old quintet dissolved in May 1972. English Wikipedia on Häns’che Weiss: he left in September 1972 and founded his own quintet. Discogs: Musik Deutscher Zigeuner 4 released April 1972. Both months stay on the gypsy-jazz page.",
      whyLater: "Two months for the split. The LP year is sourced. The chairs are not merged.",
      sourceTitle: "Wikipedia (de / en) / Discogs",
      year: "1972",
    },
  ],
  "needs-second": [
    {
      id: "bogyiszlo-okros",
      title: "Bogyiszló Orchestra / Kiss János Ökrös",
      what: "The Fiddle Channel, 2020: Romani source band from Bogyiszló on the Danube; primás Kiss János Ökrös; Sebő recorded them for Hungaroton in 1983; ugrós and other tunes that predate verbunkos. ASR also wrote “Bogiszló.”",
      whyLater: "A named village band in one film. No family page until origin and sources are recorded.",
      sourceTitle: "The Fiddle Channel, Hungarian Gypsy Music?",
      year: "1983 / 2020",
      url: "https://www.youtube.com/watch?v=k9oaSVpE3kM",
    },
    {
      id: "rozsavolgyi-1835",
      title: "Márk Rózsavölgyi — first csárdás, 1835?",
      what: "The Fiddle Channel, 2020: Rózsavölgyi composed the first csárdás in 1835; born Mordecai Rosenthal; he and his ensemble were Jewish, not Romani. Sárosi, in the same film’s telling, later called many csárdás pieces made to pattern. This is repertoire history, not a Romani family register.",
      whyLater: "One film’s first-csárdás date. Filed on the Hungary chapter as the film’s claim. No family page — he is not Roma.",
      sourceTitle: "The Fiddle Channel, Hungarian Gypsy Music?",
      year: "1835 / 2020",
      url: "https://www.youtube.com/watch?v=k9oaSVpE3kM",
    },
    {
      id: "ibro-lolov",
      title: "Ibro Lolov — Bulgarian accordion family?",
      what: "Named Romani accordionist from Bulgaria. ARC album Gypsy Music from Bulgaria (1998); NAXOS audio 2014. A NestleBG YouTube mix is not the source. Neighbour to Papazov’s clarinet.",
      whyLater: "A named player and a label. No family page until origin and sources are recorded.",
      sourceTitle: "ARC / NAXOS — Gypsy Music from Bulgaria",
      year: "1998 / 2014",
      url: "https://www.youtube.com/watch?v=T0eMDGgAy1c",
    },
    {
      id: "selime-bajrami",
      title: "Selime Bajrami — Kosovo Roma song, Jugoton 1969",
      what: "Selime Bajrami & Ansambl Rasima Saliha, Gilava Amare Romenge, Jugoton EPY-4085, 1969. Liner notes for Stand Up, People. Fan YouTube uploads exist. Not Selma Bajrami the pop singer.",
      whyLater: "A named Kosovo voice. No family page until origin and sources are recorded. Fan clips are not used here.",
      sourceTitle: "Jugoton EPY-4085 / Stand Up, People liner notes",
      year: "1969",
    },
    {
      id: "greek-romani-compilation",
      title: "Songs of Greece’s Gypsies — 1996 FM Records",
      what: "Compilation. To Tragoudi Ton Gyfton sung by Eleni Vitali. Official FM Records audio exists. Greece is already a country on Balkan brass. The compilation is not a Romani family register.",
      whyLater: "No Greek Romani family page until origin and sources are recorded. A title is not enough to file Eleni Vitali as Roma.",
      sourceTitle: "FM Records — Songs of Greece’s Gypsies",
      year: "1996",
      url: "https://www.youtube.com/watch?v=T_Brds73aLc",
    },
    {
      id: "transylvania-dancing-clip",
      title: "Dancing Gypsies in Transylvania — guesthouse clip",
      what: "CasaNoah Guesthouses, 2009. Title uses Gypsy. A tourist dance video, not a lăutar family.",
      whyLater: "Not filed. Transylvania is already on the Romania chapter via Bartók and the FM Records track.",
      sourceTitle: "CasaNoah Guesthouses",
      year: "2009",
      url: "https://www.youtube.com/watch?v=2UJu9kqk5QE",
    },
    {
      id: "playlist-fusion-not-families",
      title: "Gypsy Hill, Balkan Beat Box, Goran Bregović — not families",
      what: "Milenka BobicT’s playlist gypsy balkan music mixes Fanfare Ciocărlia with Gypsy Hill (Batov), Balkan Beat Box, Besh o droM, Shantel remixes, and Goran Bregović. Those are festival/fusion bills. Bregović is not Roma. A playlist is not a family register.",
      whyLater: "Fusion acts wait until a Romani family line is sourced.",
      sourceTitle: "YouTube playlist — Milenka BobicT",
      year: "playlist",
    },
    {
      id: "milan-zavkov",
      title: "Milan Zavkov — Macedonian clarinet",
      what: "Named on the same playlist: Macedonian narodna / čoček clarinet. No second source filed this pass.",
      whyLater: "A named player. No family page until origin and sources are recorded.",
      sourceTitle: "Playlist credit only",
    },
    {
      id: "mahala-clejani-kin",
      title: "Aurel Ioniță — Clejani kinship?",
      what: "Wikipedia and World Music Central: Mahala Rai Banda’s Aurel Ioniță from a Clejani lăutari family, related to Taraf de Haïdouks. This page files the band, not the cousin-chart.",
      whyLater: "A merge with Clejani waits until a family page records the chairs.",
      sourceTitle: "Asphalt Tango / Wikipedia (thin)",
    },
    {
      id: "amaro-suno",
      title: "Amaro Suno — Our Dream",
      what: "Rombase lists Amaro Suno with Ando Drom and Rományi Rota among groups trying new genres of Hungarian inward song. No family page this pass.",
      whyLater: "Named in Kovalcsik. No family page until origin and sources are recorded.",
      sourceTitle: "Rombase — The music of the Roma in Hungary",
    },
    {
      id: "kanizsa-extra-chairs",
      title: "Kanizsa Csillagai — Ibi, Sándor, Havasi, Orsós",
      what: "Underground Magazin 2005 names wife Ibi (voice), brother Sándor (guitar, mandolin), brother-in-law Havasi Attila (kanna), cousin Orsós Vendel. This page files Horváth Zoltán as leader. Extra chairs wait.",
      whyLater: "One magazine notice. The whole kinship chart waits until it is sourced.",
      sourceTitle: "Underground Magazin, 11 February 2005",
      year: "2005",
    },
    {
      id: "loeffler-lagrene-cousin",
      title: "Marcel Loeffler — cousin of Biréli Lagrène?",
      what: "Loeffler, interviewed by Siv B. Lie on 8 November 2013, called guitarist Biréli Lagrène “my cousin.” First-person. No second family register opened this pass.",
      whyLater: "A spoken kinship. Not filed onto the Reinhardt or Lagrène family pages until a second original is in hand.",
      sourceTitle: "RomArchive — Interview with Marcel Loeffler",
      year: "2013",
      url: "https://www.romarchive.eu/en/music/jazz/interview-marcel-loeffler-manouche-accordionist/",
    },
  ],
};
