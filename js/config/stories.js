/* Writing and film cards.
   cover: card image (4:5).  wide: optional 16:9 image for the reading page.
   gallery: [{src:'images/stories/x.jpg',alt:'',caption:''}] shows artwork on the reading page. */
const stories=[
 {id:'story-broken',cover:'images/stories/Broken.png',wide:'images/stories/Broken.png',gallery:[{src:'images/stories/Broken.png',alt:'',caption:''}],t:'Broken',cat:'Short film',date:'2018',min:6,g:'linear-gradient(160deg,#2b2b2b,#8a8173)',ex:'A winning story from Maisha Film Lab, written and directed by Safina. A quiet look at what stays after something gives way.',body:['Sample page: replace this text with the synopsis, script excerpt or director’s note for BROKEN.','The film won at Maisha Film Lab in 2016 and was released in 2018. Safina both wrote and directed it.','Link the full film here: https://www.youtube.com/watch?v=HbLWL3VlcAE']},
  {id:'story-love-zawadi',cover:'images/stories/lovezawadi.png',wide:'images/stories/lovezawadi.png',gallery:[],t:'Love, Zawadi',cat:'Short film',date:'2020',min:3,g:'linear-gradient(160deg,#2a1230,#7a3a2a)',ex:'A short film directed by Wambui Gathee and nominated at the 2020 Kisima Music & Film Awards. Safina was a contributing writer.',body:['Directed by Wambui Gathee and produced by Karen Rollier, with Tracy Amadi and Grahame Kimani in the leading roles.','Safina Iqbal contributed to the writing of the film.','Nominated at the 2020 Kisima Music & Film Awards for Africa Best Short Film, Best Director and Best Lead Actress, and selected for the African Women in the Time of COVID-19 short film competition.']},
 {id:'story-frontliner',cover:'images/stories/Frontliner.jpg',wide:'images/stories/Frontliner.jpg',gallery:[{src:'images/stories/Frontliner.jpg',alt:'',caption:''}],t:'Frontliner',cat:'Short film',date:'2020',min:7,g:'linear-gradient(160deg,#e9e3d6,#4a5b61)',ex:'Written and directed during the pandemic by a nurse who was working it. A finalist in the Kenya Film Commission Mobile Phone Film Competition.',body:['Sample page: replace this with a note on how FRONTLINER was made on a phone while Safina worked in critical care.','It was a finalist in the Kenya Film Commission Mobile Phone Film Competition, 2020.','Watch it here: https://www.youtube.com/watch?v=e8j4MpXuUIw']},
 {id:'story-blurred',cover:'images/stories/Blurred.png',wide:'',gallery:[],t:'Blurred',cat:'Short film',date:'2020',min:8,g:'linear-gradient(200deg,#cfc7b8,#1b1b1b)',ex:'A script that earned a Kisima Awards nomination for best short film and a Women in Film Awards nomination for best scriptwriter.',body:['Sample page: add the logline, a scene excerpt and what inspired BLURRED.','Nominated for Best Short Film at the 2021 Kisima Awards.']},
 {id:'story-disconnect',cover:'images/stories/Disconnect.png',wide:'images/stories/Disconnect.png',gallery:[],t:'Disconnect',cat:'Feature film',date:'2018',min:5,g:'linear-gradient(140deg,#10151a,#9aa7ad)',ex:'It began as a synopsis for Romantic Comedy KE, won the competition, and grew into the Netflix feature Disconnect.',body:['Sample page: tell the story of how a winning synopsis became a Netflix film.','Original story credit, Disconnect (Netflix), 2018.']},
 {
  id: 'mood-board-yoyo',
  cover: 'images/stories/yoyo.jpeg',
  wide: 'images/stories/yoyo.jpeg',
  gallery: [],
  pdf: {
  src: 'images/avatars/yoyo-moodboard.pdf',
  title: 'YO-YO: Visual Moodboard'
},
  t: 'YO-YO',
  cat: 'Psychological Thriller',
  date: 'In Development',
  min: 5,
  g: 'linear-gradient(140deg,#1a1f24,#c9a227)',

  ex: 'With 48 hours to settle a debt and save his younger sister from a child trafficking ring, a desperate mechanic turns to theft. But stealing from a mysterious old man traps him in an inescapable time loop, forcing him towards an ultimate sacrifice.',

  body: [
    'LOGLINE: With just 48 hours to settle a debt and save his 12-year-old sister from a child trafficking ring, Mwas, a desperate young mechanic, decides to steal from an old man. The decision plunges him into an inescapable time loop, where he must relive the same day until he makes an ultimate sacrifice that could resolve both crises.',

    'GENRE: Psychological Thriller | Supernatural Drama | Nairobi Thriller.',

    'CREATORS: Sheila Kimathi & Safina Iqbal.',

    'THE WORLD & CHARACTERS: Set in Ungwaro, Nairobi, YO-YO follows Mwas (27), a struggling mechanic trying to provide for his younger sister, Nimo (12), a budding pianist. Burdened by financial pressure and a gambling habit, Mwas finds himself increasingly desperate. When he steals from Sigei, a lonely old man harbouring a dark secret, he unknowingly triggers a supernatural time loop that forces him to relive the same day. Trapped in a cycle of desperation, consequence and impossible choices, Mwas must confront the cost of breaking free.'
  ]
},
 {
  id: 'story-biggirl-smallworld',
  cover: 'images/stories/Biggirl.png',
  wide: 'images/stories/Biggirl.png',
  gallery: [],
  t: 'Big Girl Small World',
  cat: 'TV series',
  date: '2024',
  min: 5,
  g: 'linear-gradient(140deg,#21151d,#c68b9c)',
  ex: 'A bold Kenyan comedy-drama about a plus-size radio personality navigating a public scandal, relationships, and the journey to self-discovery.',
  body: [
    'Big Girl Small World is a 13-part Showmax Original comedy-drama following Ciku, a successful radio personality whose life takes an unexpected turn after a humiliating scandal.',
    'Written by an all-female team led by Angela Ruhinda, the series explores self-worth, relationships, and what it means to live unapologetically in a world determined to shrink you.',
    'Writing credit: Safina Iqbal. Big Girl Small World, Showmax, 2024.'
  ]
},
 {id:'story-chamaa',cover:'images/stories/chamaa.jpeg',wide:'images/stories/chamaa.jpeg',gallery:[],t:'Chamaa',cat:'Television',date:'2026',min:4,g:'linear-gradient(180deg,#f0eadc,#7d7261)',ex:'A television series currently in writing. Safina is part of the writers’ room.',body:['Sample page: add what you can share about Chamaa once it is public.']},
 {id:'story-monologues',cover:'images/stories/theatrethursday.png',wide:'images/stories/theatrethursday.png',gallery:[],t:'theatrethursdayke',cat:'Stage',date:'2020–21',min:5,g:'linear-gradient(160deg,#0d0d0d,#6a6257)',ex:'Online monologues co-founded and written by Safina, plus years of live storytelling at Urban Nite, Story Moja and Tales and Stories.',body:['Sample page: add a monologue or a performance note here.']}
];
const cats=['All',...Array.from(new Set(stories.map(s=>s.cat)))];
