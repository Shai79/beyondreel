(function () {
  "use strict";

  var header = document.getElementById("site-header");
  var nav = document.getElementById("site-nav");
  var toggle = document.querySelector(".nav-toggle");
  var hero = document.querySelector(".hero");
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var book = document.getElementById("book-portfolio");
  var stage = document.getElementById("book-stage");
  var indexView = document.getElementById("book-index");
  var flipView = document.getElementById("book-flip");
  var indexList = document.getElementById("book-index-list");
  var bookPlayer = document.getElementById("book-player");
  var underPlayer = document.getElementById("book-under-player");
  var flipLeaf = document.getElementById("flip-leaf");
  var flipViewport = document.getElementById("flip-viewport");
  var bookControls = document.getElementById("book-controls");
  var bookVolume = document.getElementById("book-volume");
  var tvView = document.getElementById("tv-view");
  var tvPlayer = document.getElementById("tv-player");
  var tvScreen = document.getElementById("tv-screen");
  var tvGuide = document.getElementById("tv-guide");
  var tvGuideGrid = document.getElementById("tv-guide-grid");
  var tvBug = document.getElementById("tv-bug");
  var tvTimer = null;
  var aiView = document.getElementById("ai-view");
  var aiPlayer = document.getElementById("ai-player");
  var aiTabs = document.getElementById("ai-tabs");
  var activeCatalog = "blink";
  var bookIndex = 0;
  var lastFocus = null;
  var pages = [];
  var flipping = false;
  var drag = null;
  var flipTimer = null;

  
  var TV_CARDS = [
  "assets/tv-cards/01-wheeler-dealers-world-tour.png?v=books81",
  "assets/tv-cards/02-dogs-behaving-very-badly.png?v=books81",
  "assets/tv-cards/03-the-accused.png?v=books81",
  "assets/tv-cards/04-ten-steps-to-disaster.png?v=books81",
  "assets/tv-cards/05-escape-to-the-ch-teau.png?v=books81",
  "assets/tv-cards/06-the-dog-hospital-with-graeme-hall.png?v=books81",
  "assets/tv-cards/07-million-pound-motorhomes.png?v=books81",
  "assets/tv-cards/08-dirty-house-rescue-queens-of-clean.png?v=books81",
  "assets/tv-cards/09-the-real-marigold-hotel.png?v=books81",
  "assets/tv-cards/10-the-great-hotel-escape.png?v=books81",
  "assets/tv-cards/11-eating-with-my-ex.png?v=books81",
  "assets/tv-cards/12-sarah-beeny-s-renovate-don-t-relocate.png?v=books81",
  "assets/tv-cards/13-john-torode-s-middle-east.png?v=books81",
  "assets/tv-cards/14-coast-vs-country.png?v=books81",
  "assets/tv-cards/15-a-place-in-the-sun.png?v=books81",
  "assets/tv-cards/16-escape-to-the-country.png?v=books81",
  "assets/tv-cards/17-my-big-fat-gypsy-wedding.png?v=books81",
  "assets/tv-cards/18-walking-wartime-britain.png?v=books81",
  "assets/tv-cards/19-unearthed.png?v=books81",
  "assets/tv-cards/20-how-britain-won-ww2.png?v=books81",
  "assets/tv-cards/21-dambusters.png?v=books81",
  "assets/tv-cards/22-10-ways-the-victorians-changed-britain.png?v=books81",
  "assets/tv-cards/23-the-secret-life-of-lighthouses.png?v=books81",
  "assets/tv-cards/24-around-the-world-by-train-with-sir-tony-robinson.png?v=books81",
  "assets/tv-cards/25-rich-house-poor-house.png?v=books81",
  "assets/tv-cards/26-the-unshockable-dr-ronx.png?v=books81",
  "assets/tv-cards/27-british-planes-that-won-the-war.png?v=books81",
  "assets/tv-cards/28-vegas-24-7.png?v=books81",
  "assets/tv-cards/29-20-kids-and-counting.png?v=books81",
  "assets/tv-cards/30-impossible-railways.png?v=books81",
  "assets/tv-cards/31-walking-britain-s-lost-railways.png?v=books81",
  "assets/tv-cards/32-building-britain-s-canals.png?v=books81",
  "assets/tv-cards/33-great-american-railroad-journeys.png?v=books81",
  "assets/tv-cards/34-great-british-railway-journeys.png?v=books81",
  "assets/tv-cards/35-heathrow-13.png?v=books81",
  "assets/tv-cards/36-from-bronx-to-yale.png?v=books81",
  "assets/tv-cards/37-this-changes-everything.png?v=books81",
  "assets/tv-cards/38-oklahoma-s-deadliest-tornadoes.png?v=books81",
  "assets/tv-cards/39-don-t-get-done-get-dom.png?v=books81",
  "assets/tv-cards/40-heir-hunters.png?v=books81",
  "assets/tv-cards/41-z-tra-tomorrow.png?v=books81",
  "assets/tv-cards/42-silence.png?v=books81",
  "assets/tv-cards/43-pinhas.png?v=books81",
  "assets/tv-cards/44-the-equestrian.png?v=books81",
  "assets/tv-cards/45-fifty-five-shorts.png?v=books81"
];

  var catalogs = {
    cutting: {
      kicker: "Film book",
      title: "The Cutting Edge",
      sub: "Film & television editing credits",
      logo: "assets/beyond-full-logo.png",
      chapters: [
        {
          label: "Factual television",
          items: [
            {
              title: "Wheeler Dealers World Tour",
              synopsis: "Mike and Elvis go global — higher stakes, tighter deadlines, and motor transformations more jaw-dropping than ever.",
              company: "North One",
              channel: "Discovery",
              year: "2026",
              credit: "Exec Producer: John Widdup",
              meta: "North One · Discovery · 2026",
              image: "assets/thumbs/wheeler.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "16 / 9"
            },
            {
              title: "Dogs Behaving (Very) Badly",
              synopsis: "Master dog trainer Graeme Hall helps bewildered owners live with four-legged friends whose behaviour has gone very badly wrong.",
              company: "Avalon Media",
              channel: "Channel 5",
              year: "2021–26",
              credit: "Exec Producers: Tim Quicke, Will Stanford",
              meta: "Avalon Media · Channel 5 · 2021–26",
              image: "assets/thumbs/dogs-tv.jpg",
              captionBelow: true,
              imageAspect: "3 / 2"
            },
            {
              title: "The Accused",
              synopsis: "People charged with serious crimes tell their stories from the dock — with families, lawyers and trials.",
              company: "Brinkworth",
              channel: "A&E / Paramount",
              year: "2022–23",
              credit: "Exec Producers: Mark Dolan, James Buchanan, Eamon Hardy",
              meta: "Brinkworth · A&E / Paramount · 2022–23",
              image: "assets/thumbs/the-accused.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "720 / 405"
            },
            {
              title: "Ten Steps To Disaster",
              synopsis: "Four famous twentieth-century disasters through the ten mistakes that made catastrophe inevitable.",
              company: "Blink Films",
              channel: "Smithsonian",
              year: "2022",
              credit: "Exec Producers: Alex Revil, Andra Heritage",
              meta: "Blink Films · Smithsonian · 2022",
              image: "assets/thumbs/ten-steps-to-disaster.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "2560 / 1440"
            },
            {
              title: "Escape to the Château",
              synopsis: "A British couple leave home for an abandoned French château and rebuild its glory through hard work and invention.",
              company: "Spark Media",
              channel: "Channel 4",
              year: "2024",
              credit: "Exec Producer: Richard Park",
              meta: "Spark Media · Channel 4 · 2024",
              image: "assets/thumbs/chateau-real.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 576"
            },
            {
              title: "The Dog Hospital with Graeme Hall",
              synopsis: "Graeme meets worried owners and their dogs at Willows Hospital in Solihull — a different journey through the canine world.",
              company: "Avalon Media",
              channel: "Channel 5",
              year: "2023",
              credit: "Exec Producer: Tim Quicke",
              meta: "Avalon Media · Channel 5 · 2023",
              image: "assets/thumbs/the-dog-hospital-with-graeme-hall.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 576"
            },
            {
              title: "Million Pound Motorhomes",
              synopsis: "A look inside unusual and impressive living spaces on land and water.",
              company: "RDF",
              channel: "Channel 5",
              year: "2022",
              credit: "Exec Producers: Kate Drysdale, Will Stanford",
              meta: "RDF · Channel 5 · 2022",
              image: "assets/thumbs/million-pound-motorhomes.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "908 / 601",
              position: "center 72%"
            },
            {
              title: "Dirty House Rescue: Queens of Clean",
              synopsis: "Professional organisers and cleaners share tips, tricks and hacks for ditching dirt and clearing clutter.",
              company: "Avalon Media",
              channel: "Channel 4",
              year: "2022",
              credit: "Exec Producers: Tim Quicke, Roger Oldham",
              meta: "Avalon Media · Channel 4 · 2022",
              image: "assets/thumbs/dirty-house-rescue-queens-of-clean.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1000 / 563"
            },
            {
              title: "The Real Marigold Hotel",
              synopsis: "Celebrities travel to India to ask whether retirement there could be more rewarding than in the UK. Additional editor.",
              company: "TwoFour Group",
              channel: "BBC",
              year: "2019",
              credit: "Producer / Director: Naomi Templeton",
              meta: "TwoFour Group · BBC · 2019",
              image: "assets/thumbs/the-real-marigold-hotel.jpg",
              captionBelow: true,
              imageAspect: "1920 / 1080"
            },
            {
              title: "The Great Hotel Escape",
              synopsis: "Steph and Dom meet families opening or running historic hotels in some of Britain’s most beautiful locations.",
              company: "Freeform Productions",
              channel: "Channel 4",
              year: "2018–19",
              credit: "Producer / Director: Michelle Heeley, Tom Dearden",
              meta: "Freeform Productions · Channel 4 · 2018–19",
              image: "assets/thumbs/hotel-escape-real.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1200 / 675"
            },
            {
              title: "Eating With My Ex",
              synopsis: "Ex-couples reunite over dinner for awkward questions, apologies, closure — and maybe a second chance.",
              company: "Thames TV",
              channel: "BBC Three",
              year: "2018",
              credit: "Producer / Director: Steven Wrigley",
              meta: "Thames TV · BBC Three · 2018",
              image: "assets/thumbs/eating-with-my-ex.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "700 / 394"
            },
            {
              title: "Sarah Beeny's Renovate Don't Relocate",
              synopsis: "Sarah Beeny uses cameras and life-size floor plans to redesign homes so families can renovate instead of move.",
              company: "Outline Productions",
              channel: "UKTV",
              year: "2019",
              credit: "Producer / Director: Louise Young",
              meta: "Outline Productions · UKTV · 2019",
              image: "assets/thumbs/sarah-beeny-s-renovate-don-t-relocate.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 576",
              position: "center 70%"
            },
            {
              title: "John Torode's Middle East",
              synopsis: "Chef John Torode tracks down the best food across the Middle East.",
              company: "Blink Films",
              channel: "UKTV",
              year: "2018",
              credit: "Producer / Director: Simon Grover",
              meta: "Blink Films · UKTV · 2018",
              image: "assets/thumbs/john-torode-s-middle-east.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 768"
            },
            {
              title: "Coast vs Country",
              synopsis: "Sara Damergi and Kerr Drummond compete to help buyers choose the perfect home — coast or country.",
              company: "Freeform Productions",
              channel: "Channel 4",
              year: "2016–17",
              credit: "Producer / Director: Amy Gelber, Lizzie Gill",
              meta: "Freeform Productions · Channel 4 · 2016–17",
              image: "assets/thumbs/coast-vs-country.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 537"
            },
            {
              title: "A Place in the Sun",
              synopsis: "British couples swap grey skies for sun, sea and sand abroad.",
              company: "Freeform Productions",
              channel: "Channel 4",
              year: "2000–",
              credit: "Producer / Director: Amy Gelber",
              meta: "Freeform Productions · Channel 4 · 2000–",
              image: "assets/thumbs/a-place-in-the-sun.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "500 / 281"
            },
            {
              title: "Escape to the Country",
              synopsis: "Helping prospective buyers find their dream home in the country.",
              company: "Fremantle Media",
              channel: "BBC One / BBC Two",
              year: "2002–",
              credit: "Producer / Director: Emma Smith",
              meta: "Fremantle Media · BBC One / BBC Two · 2002–",
              image: "assets/thumbs/escape-to-the-country.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "960 / 540"
            },
            {
              title: "My Big Fat Gypsy Wedding",
              synopsis: "A window into the secretive, extravagant world of gypsies and travellers in Britain today. Additional editor.",
              company: "Firecracker",
              channel: "Channel 4",
              year: "2010–15",
              credit: "Producer / Director: Cara Francome",
              meta: "Firecracker · Channel 4 · 2010–15",
              image: "assets/thumbs/my-big-fat-gypsy-wedding.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "16 / 9"
            },
          ]
        },
        {
          label: "Documentary",
          items: [
            {
              title: "Walking Wartime Britain",
              synopsis: "Arthur Williams walks Britain to find the people and places that changed the course of World War Two.",
              company: "Rumpus Media",
              channel: "5 Select",
              year: "2021",
              credit: "Exec Producer: Stephen Warburton",
              meta: "Rumpus Media · 5 Select · 2021",
              image: "assets/thumbs/walking-wartime-britain.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1920 / 1080"
            },
            {
              title: "Unearthed",
              synopsis: "History’s greatest mysteries decoded — ancient wonders revealed in a way you’ve never seen before.",
              company: "Windfall Films",
              channel: "Discovery / Science Channel",
              year: "2021",
              credit: "Exec Producer: Sam Mortimore",
              meta: "Windfall Films · Discovery / Science Channel · 2021",
              image: "assets/thumbs/unearthed.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1280 / 720"
            },
            {
              title: "How Britain Won WW2",
              synopsis: "Michael Buerk and Arthur Williams uncover hidden stories that altered the course of the Second World War.",
              company: "October Films",
              channel: "Channel 5",
              year: "2020",
              credit: "Exec Producers: Bob Marsdan, Phil Stein",
              meta: "October Films · Channel 5 · 2020",
              image: "assets/thumbs/how-britain-won-ww2.jpg",
              captionBelow: true,
              imageAspect: "1920 / 1080"
            },
            {
              title: "Dambusters",
              synopsis: "History archive series on the Dambusters raid, presented by Dan Snow.",
              company: "October Films",
              channel: "Channel 5",
              year: "2020",
              credit: "Producer / Director: Mark Dolan",
              meta: "October Films · Channel 5 · 2020",
              image: "assets/thumbs/dambusters.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 768"
            },
            {
              title: "10 Ways The Victorians Changed Britain",
              synopsis: "Michael Buerk on ten ways the Victorians transformed Britain.",
              company: "October Films",
              channel: "Channel 5",
              year: "2020",
              credit: "Producer / Director: Neil Breakwell, Charlie Clayton",
              meta: "October Films · Channel 5 · 2020",
              image: "assets/thumbs/10-ways-the-victorians-changed-britain.jpg",
              captionBelow: true,
              imageAspect: "1280 / 720"
            },
            {
              title: "The Secret Life of Lighthouses",
              synopsis: "Engineer Rob Bell explores the feats of engineering and bravery behind Britain’s iconic rock lighthouses.",
              company: "October Films",
              channel: "Channel 5",
              year: "2020",
              credit: "Producer / Director: Bob Marsdan, Luke Williams",
              meta: "October Films · Channel 5 · 2020",
              image: "assets/thumbs/the-secret-life-of-lighthouses-clean.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1216 / 656"
            },
            {
              title: "Around the World by Train with Sir Tony Robinson",
              synopsis: "Sir Tony Robinson jumps on and off trains around the globe for history, culture and adventure.",
              company: "Rumpus Media",
              channel: "Channel 5",
              year: "2019–20",
              credit: "Producer / Director: Fintan Maguire",
              meta: "Rumpus Media · Channel 5 · 2019–20",
              image: "assets/thumbs/around-the-world-by-train-with-sir-tony-robinson.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 576"
            },
            {
              title: "Rich House Poor House",
              synopsis: "Families from opposite ends of Britain’s wealth divide swap lives for seven days.",
              company: "Emporium Productions",
              channel: "Channel 5",
              year: "2019",
              credit: "Producer / Director: Simon Greenwood",
              meta: "Emporium Productions · Channel 5 · 2019",
              image: "assets/thumbs/rich-house-poor-house.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "500 / 281"
            },
            {
              title: "The Unshockable Dr Ronx",
              synopsis: "An A&E medic takes the doctor to the streets — for people reluctant to walk into a clinic. Documentary pilot.",
              company: "The Garden Productions",
              channel: "BBC Three",
              year: "2020",
              credit: "Producer / Director: Jon Cahn",
              meta: "The Garden Productions · BBC Three · 2020",
              image: "assets/thumbs/the-unshockable-dr-ronx.jpg",
              captionBelow: true,
              imageAspect: "1024 / 576"
            },
            {
              title: "British Planes That Won the War",
              synopsis: "Prime-time history series on the aircraft that shaped Britain.",
              company: "October Films",
              channel: "Channel 5",
              year: "2019",
              credit: "Producer / Director: Mark Dolan, Luke Williams",
              meta: "October Films · Channel 5 · 2019",
              image: "assets/thumbs/the-planes-that-built-britain.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "596 / 335"
            },
            {
              title: "Vegas 24/7",
              synopsis: "What draws forty-two million tourists a year to Sin City.",
              company: "Elephant House Studios",
              channel: "Channel 5",
              year: "2019",
              credit: "Producer / Director: John Bonney",
              meta: "Elephant House Studios · Channel 5 · 2019",
              image: "assets/thumbs/vegas-24-7.jpg",
              captionBelow: true,
              imageAspect: "768 / 432"
            },
            {
              title: "20 Kids and Counting",
              synopsis: "Britain’s biggest family gets bigger still — the Radfords head for a holiday before their next baby girl.",
              company: "Lion TV",
              channel: "Channel 4",
              year: "2017–18",
              credit: "Producer / Director: Liz Friend",
              meta: "Lion TV · Channel 4 · 2017–18",
              image: "assets/thumbs/20-kids-and-counting.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 535"
            },
            {
              title: "Impossible Railways",
              synopsis: "Design breakthroughs and pioneers who built remarkable railways against nature and physics.",
              company: "TwoFour Productions",
              channel: "UKTV",
              year: "2017",
              credit: "Producer / Director: Neil Edwards, Gill Hennessey",
              meta: "TwoFour Productions · UKTV · 2017",
              image: "assets/thumbs/impossible-railways.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1280 / 720"
            },
            {
              title: "Walking Britain's Lost Railways",
              synopsis: "Rob Bell follows lines closed in the 1960s and the communities that grew up alongside them.",
              company: "Rumpus Media",
              channel: "Channel 5",
              year: "2018",
              credit: "Producer / Director: Fintan Maguire",
              meta: "Rumpus Media · Channel 5 · 2018",
              image: "assets/thumbs/walking-britain-s-lost-railway-lines.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 576"
            },
            {
              title: "Building Britain's Canals",
              synopsis: "Dan Jones on the unique stories behind three of Britain’s most iconic canals.",
              company: "Elephant House Studios",
              channel: "Channel 5",
              year: "2018",
              credit: "Producer / Director: Tom Cunningham",
              meta: "Elephant House Studios · Channel 5 · 2018",
              image: "assets/thumbs/building-britain-s-canals.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 576"
            },
            {
              title: "Great American Railroad Journeys",
              synopsis: "Michael Portillo crosses the United States by train with an 1879 Appleton guidebook.",
              company: "Boundless Productions",
              channel: "BBC Two",
              year: "2017",
              credit: "Producer / Director: Alison Kreps, John Comerford",
              meta: "Boundless Productions · BBC Two · 2017",
              image: "assets/thumbs/great-american-railway-journeys.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 535"
            },
            {
              title: "Great British Railway Journeys",
              synopsis: "Michael Portillo travels Britain’s railways with an 1840s Bradshaw’s Guide.",
              company: "Boundless Productions",
              channel: "BBC Two",
              year: "2010–",
              credit: "Producer / Director: Alison Kreps, John Comerford",
              meta: "Boundless Productions · BBC Two · 2010–",
              image: "assets/thumbs/great-british-railway-journeys.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 576"
            },
            {
              title: "Heathrow 13",
              synopsis: "Thirteen activists who staged a peaceful Heathrow runway protest — and faced jail as climate protesters.",
              company: "The Guardian",
              channel: "Guardian Docs",
              year: "2016",
              credit: "Producer / Director: Juliete Riddle",
              meta: "The Guardian · Guardian Docs · 2016",
              image: "assets/thumbs/heathrow-13.jpg",
              captionBelow: true,
              imageAspect: "1024 / 683",
              guardian: true
            },
            {
              title: "From Bronx to Yale",
              synopsis: "Democracy Prep students from the South Bronx compete in a Yale speech contest against young people across the US.",
              company: "The Guardian",
              channel: "Guardian Docs",
              year: "2015",
              credit: "Producer / Director: Charlie Phillips",
              meta: "The Guardian · Guardian Docs · 2015",
              image: "assets/thumbs/from-bronx-to-yale-clean.jpg",
              captionBelow: true,
              imageAspect: "1228 / 668",
              guardian: true
            },
            {
              title: "This Changes Everything",
              synopsis: "Naomi Klein on the link between climate destruction and inequality — and why everything changed.",
              company: "The Guardian",
              channel: "Guardian Docs",
              year: "2015",
              credit: "Producer / Director: Avi Lewis",
              meta: "The Guardian · Guardian Docs · 2015",
              image: "assets/thumbs/this-changes-everything.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1280 / 720",
              guardian: true
            },
            {
              title: "Oklahoma's Deadliest Tornadoes",
              synopsis: "Scientists and survivors on extreme weather — and how communities can protect themselves. Fast turnaround.",
              company: "Pioneer Productions",
              channel: "Nova",
              year: "2013",
              credit: "Producer / Director: Lindsey Trueman",
              meta: "Pioneer Productions · Nova · 2013",
              image: "assets/thumbs/oklahoma-s-deadliest-tornado.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "16 / 9"
            },
            {
              title: "Don't Get Done Get Dom",
              synopsis: "Consumer-rights series with Dominic Littlewood fighting for viewers who have been done wrong.",
              company: "Flame TV",
              channel: "BBC One",
              year: "2006–15",
              credit: "Producer / Director: Adam Orr-Ewing",
              meta: "Flame TV · BBC One · 2006–15",
              image: "assets/thumbs/don-t-get-done-get-dom.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "780 / 439"
            },
            {
              title: "Heir Hunters",
              synopsis: "Tracing missing or unknown heirs entitled to estates before the Treasury collects the money.",
              company: "Flame TV",
              channel: "BBC One",
              year: "2007–18",
              credit: "Producer / Director: Sarah Rest",
              meta: "Flame TV · BBC One · 2007–18",
              image: "assets/thumbs/heir-hunters.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "624 / 351"
            },
          ]
        },
        {
          label: "Festivals & narrative",
          items: [
            {
              title: "Zítra (Tomorrow)",
              synopsis: "Documentary on truth and reconciliation — co-written and edited with Judd Ne'eman.",
              company: "Judd Ne'eman",
              channel: "Festivals",
              year: "2008",
              credit: "A film by Judd Ne'eman · Editor and scriptwriter",
              meta: "Judd Ne'eman · Festivals · 2008",
              image: "assets/thumbs/z-tra-tomorrow.jpg",
              captionBelow: true,
              imageAspect: "1600 / 813"
            },
            {
              title: "Silence",
              synopsis: "Short selected for the Cannes Cinéfondation.",
              company: "Tel Aviv University",
              channel: "Cinéfondation, Cannes",
              year: "2008",
              credit: "A film by Hadar Morag · Official selection, Cinéfondation, Festival de Cannes",
              meta: "Film school · Cinéfondation, Cannes · 2008",
              image: "assets/thumbs/silence.jpg",
              captionBelow: true,
              imageAspect: "1600 / 900",
              keepGenre: true
            },
            {
              title: "Pinhas",
              synopsis: "Student Academy Awards finalist short.",
              company: "Tel Aviv University",
              channel: "Student Academy Awards",
              year: "2008",
              credit: "A film by Pini Tavger · Finalist, Student Academy Awards",
              meta: "Film school · Student Academy Awards · 2008",
              image: "assets/thumbs/pinhas.jpg",
              captionBelow: true,
              imageAspect: "1600 / 900",
              keepGenre: true
            },
            {
              title: "The Equestrian",
              synopsis: "Feature edit shared with Academy Award–winning editor Jon Gregory.",
              company: "Feature",
              channel: "Festivals",
              year: "2012",
              credit: "Editor · shared credit with Jon Gregory",
              meta: "Feature · Festivals · 2012",
              image: "assets/thumbs/the-equestrian.jpg",
              titleInImage: true,
              captionBelow: true,
              imageAspect: "1024 / 682",
              keepGenre: true
            },
            {
              title: "Fifty-five shorts",
              synopsis: "Over fifty short films and a thousand-plus festival screenings worldwide.",
              company: "Various",
              channel: "Venice, Tribeca, Toronto +",
              year: "2000–10",
              credit: "Editor",
              meta: "Various · Venice, Tribeca, Toronto + · 2000–10",
              image: "assets/thumbs/fifty-five-shorts.jpg",
              captionBelow: true,
              imageAspect: "1400 / 933"
            },
          ]
        }
      ]
    },
    blink: {
      kicker: "AI book",
      title: "In the Blink of AI",
      sub: "AI film and automation · a nod to Walter Murch",
      logo: "assets/beyond-full-logo.png",
      chapters: [
        {
          label: "AI film",
          items: [
            {
              title: "Showreel",
              synopsis: "Selected AI film and advertising cuts — tone, pace, and picture built for social and brand.",
              company: "Beyond",
              channel: "Various",
              year: "2024–",
              credit: "Editor / Director",
              meta: "Beyond Reel · AI film · 2024–",
              image: "assets/thumbs/showreel.jpg",
              video: "https://res.cloudinary.com/dwibe3rjs/video/upload/Reel_Cut_01_rgqob6.mp4"
            },
            {
              title: "Base360",
              synopsis: "Product ad cut with AI-assisted picture finishing for a clean, kinetic brand beat.",
              company: "Beyond",
              channel: "Brand",
              year: "2024",
              credit: "Editor",
              meta: "Beyond Reel · AI film · 2024",
              image: "assets/thumbs/base360.jpg",
              video: "https://res.cloudinary.com/dwibe3rjs/video/upload/base360_commercial_dzjany.mp4"
            },
            {
              title: "Crypto Banter",
              synopsis: "CEO intro package — talking-head energy shaped for a crypto audience.",
              company: "Beyond",
              channel: "YouTube",
              year: "2024",
              credit: "Editor",
              meta: "Beyond Reel · AI film · 2024",
              image: "assets/thumbs/crypto-banter.jpg",
              video: "https://res.cloudinary.com/dwibe3rjs/video/upload/shai_ceo_intro_xbvf9b.mp4"
            },
            {
              title: "Leib Hauptmann",
              synopsis: "AI narrative feature in production — trailer due December 2026.",
              company: "Beyond",
              channel: "Festivals",
              year: "2026",
              credit: "Director / Editor",
              meta: "Beyond Reel · AI film · 2026",
              image: "assets/blink-face.jpg"
            }
          ]
        },
        {
          label: "Automation",
          items: [
            {
              title: "Beyond Automation",
              synopsis: "London AI and automation studio for producers, editors, and ops teams.",
              company: "Beyond",
              channel: "Studio",
              year: "2024–",
              credit: "Founder",
              meta: "Beyond · Automation · 2024–",
              image: "assets/thumbs/beyond-auto.png",
              site: "https://beyond-automation.co.uk/"
            },
            {
              title: "One tool a day",
              synopsis: "Beyond Desk — fifty agents published as a social series. Here's day one: Invoice Chaser.",
              company: "Beyond",
              channel: "Social",
              year: "2024",
              credit: "Creator",
              meta: "Beyond · Automation · 2024",
              image: "assets/thumbs/invoice-chaser.jpg",
              video: "assets/tools/invoice-chaser-explainer.mp4"
            },
            {
              title: "Reception",
              synopsis: "Front desk across chat, WhatsApp and phone — routing that feels human.",
              company: "Beyond",
              channel: "Product",
              year: "2025",
              credit: "Creator",
              meta: "Beyond · Automation · 2025",
              image: "assets/beyond-chip.png",
              site: "https://beyond-automation.co.uk/"
            },
            {
              title: "The bench",
              synopsis: "Tools built for the cut and the desk — practical agents for post and production.",
              company: "Beyond",
              channel: "Product",
              year: "2025",
              credit: "Creator",
              meta: "Beyond · Automation · 2025",
              image: "assets/beyond-reel-logo.png",
              site: "https://beyond-automation.co.uk/"
            }
          ]
        },
      ]
    }
  };


  function flatten(catalog) {
    var list = [];
    catalog.chapters.forEach(function (chapter) {
      chapter.items.forEach(function (item) {
        var type = "image";
        if (item.video) type = "video";
        else if (item.site || item.embed) type = "site";
        list.push({
          chapter: chapter.label,
          title: item.title,
          synopsis: item.synopsis || "",
          company: item.company || "",
          channel: item.channel || "",
          year: item.year || "",
          credit: item.credit || "",
          meta: item.meta || "",
          divider: !!item.divider,
          type: type,
          image: item.image || "",
          video: item.video || "",
          site: item.site || "",
          embed: item.embed || "",
          position: item.position || "",
          titleInImage: !!item.titleInImage,
          captionBelow: !!item.captionBelow,
          imageAspect: item.imageAspect || "",
          keepGenre: !!item.keepGenre,
          guardian: !!item.guardian,
          screenFit: item.screenFit || ""
        });
      });
    });
    return list;
  }

  function onScroll() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (hero) {
    requestAnimationFrame(function () {
      hero.classList.add("is-ready");
    });
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = !nav.classList.contains("is-open");
      nav.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });

    nav.querySelectorAll("a, button").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  function buildIndex(catalog) {
    if (!indexList) return;
    indexList.innerHTML = "";
    var offset = 0;
    catalog.chapters.forEach(function (chapter) {
      var heading = document.createElement("li");
      heading.className = "book-index-chapter";
      heading.textContent = chapter.label;
      indexList.appendChild(heading);
      chapter.items.forEach(function (item, i) {
        if (item.divider) {
          var dHead = document.createElement("li");
          dHead.className = "book-index-chapter book-index-divider";
          var dBtn = document.createElement("button");
          dBtn.type = "button";
          dBtn.className = "book-index-divider-btn";
          dBtn.textContent = item.title;
          dBtn.setAttribute("data-book-index", String(offset + i));
          dBtn.addEventListener("click", function () {
            enterFlip(Number(dBtn.getAttribute("data-book-index")));
          });
          dHead.appendChild(dBtn);
          indexList.appendChild(dHead);
          return;
        }
        var li = document.createElement("li");
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "book-index-link";
        btn.setAttribute("data-book-index", String(offset + i));
        btn.innerHTML =
          '<span class="book-index-title">' +
          item.title +
          '</span><span class="book-index-dots" aria-hidden="true"></span><span class="book-index-num">' +
          String(offset + i + 1).padStart(2, "0") +
          "</span>";
        btn.addEventListener("click", function () {
          enterFlip(Number(btn.getAttribute("data-book-index")));
        });
        li.appendChild(btn);
        indexList.appendChild(li);
      });
      offset += chapter.items.length;
    });
  }

  function stopMedia(root) {
    if (!root) return;
    root.querySelectorAll("video").forEach(function (v) {
      try {
        v.pause();
        v.removeAttribute("src");
        v.load();
      } catch (err) {}
    });
    root.querySelectorAll("iframe").forEach(function (frame) {
      frame.src = "about:blank";
    });
  }

  function renderMedia(page) {
    var wrap = document.createElement("div");
    if (page && page.video) {
      wrap.className = "book-still book-still--video";
      var video = document.createElement("video");
      video.src = page.video;
      video.controls = true;
      video.playsInline = true;
      video.preload = "metadata";
      video.setAttribute("controlslist", "nodownload");
      if (page.image) video.poster = page.image;
      video.setAttribute("aria-label", page.title || "Video");
      wrap.appendChild(video);
      return wrap;
    }
    if (page && (page.site || page.embed)) {
      wrap.className = "book-still book-still--site";
      if (page.image) {
        var fallback = document.createElement("img");
        fallback.className = "book-still-fallback";
        fallback.src = page.image;
        fallback.alt = page.title || "";
        wrap.appendChild(fallback);
      }
      var frame = document.createElement("iframe");
      frame.title = page.title || "Live site";
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer-when-downgrade";
      frame.allow = "autoplay; fullscreen; encrypted-media; picture-in-picture";
      frame.setAttribute("allowfullscreen", "");
      frame.src = page.embed || page.site;
      frame.addEventListener("load", function () {
        wrap.classList.add("is-loaded");
      });
      wrap.appendChild(frame);
      if (page.site) {
        var open = document.createElement("a");
        open.className = "book-still-open";
        open.href = page.site;
        open.target = "_blank";
        open.rel = "noopener noreferrer";
        open.textContent = "Open site";
        wrap.appendChild(open);
      }
      return wrap;
    }
    wrap.className = page && page.divider ? "book-still book-still--divider" : "book-still";
    var img = document.createElement("img");
    img.src = page && page.image ? page.image : "";
    img.alt = page && page.title ? page.title : "";
    img.loading = "eager";
    if (page && page.position) {
      img.style.objectPosition = page.position;
    }
    wrap.appendChild(img);
    if (page && page.image) {
      wrap.style.setProperty("--still-bg", 'url("' + new URL(page.image, document.baseURI).href + '")');
    }
    return wrap;
  }

  function pageMetaText(page) {
    var bits = [page.company, page.channel, page.year].filter(Boolean);
    return bits.length ? bits.join(" · ") : page.meta || "";
  }

  function fillSlot(prefix, page, folio) {
    var player = document.getElementById(prefix === "book-page" ? "book-player" : "book-under-player");
    if (player) {
      stopMedia(player);
      player.innerHTML = "";
      if (page) player.appendChild(renderMedia(page));
    }
    var map = {
      kicker: page ? page.chapter : "",
      title: page ? page.title : "",
      synopsis: page ? page.synopsis || "" : "",
      meta: page ? pageMetaText(page) : "",
      credit: page ? page.credit || "" : ""
    };
    var kicker = document.getElementById(prefix + "-kicker");
    var title = document.getElementById(prefix + "-title");
    var synopsis = document.getElementById(prefix + "-synopsis");
    var meta = document.getElementById(prefix + "-meta");
    var credit = document.getElementById(prefix + "-credit");
    if (kicker) kicker.textContent = map.kicker;
    if (title) title.textContent = map.title;
    if (synopsis) synopsis.textContent = map.synopsis;
    if (meta) meta.textContent = map.meta;
    if (credit) credit.textContent = map.credit;
    if (prefix === "book-page") {
      var count = document.getElementById("book-page-count");
      if (count) count.textContent = folio != null ? String(folio) : "";
    }
  }

  function fillPage(page) {
    fillSlot("book-page", page, bookIndex + 1);
  }

  function fillUnder(page) {
    fillSlot("book-under", page);
  }

  function setFlipAmount(p) {
    var value = String(Math.max(0, Math.min(1, p)));
    if (flipLeaf) flipLeaf.style.setProperty("--flip-p", value);
    if (bookVolume) bookVolume.style.setProperty("--flip-p", value);
  }

  function setLeafProgress(progress, direction) {
    if (!flipLeaf) return;
    var p = Math.max(0, Math.min(1, progress));
    var deg = direction === "prev" ? p * 180 : p * -180;
    flipLeaf.style.transition = "none";
    flipLeaf.style.transform = "rotateY(" + deg + "deg)";
    setFlipAmount(p);
    if (bookVolume) {
      bookVolume.classList.toggle("is-dragging", p > 0.01);
      bookVolume.classList.toggle("is-turning-prev", direction === "prev");
      bookVolume.classList.toggle("is-turning-next", direction === "next");
    }
  }

  function clearLeafTurn(animate) {
    if (!flipLeaf) return;
    flipLeaf.style.transition = animate
      ? "transform 0.55s cubic-bezier(0.18, 0.82, 0.22, 1)"
      : "none";
    flipLeaf.style.transform = "rotateY(0deg)";
    setFlipAmount(0);
    if (bookVolume) {
      bookVolume.classList.remove("is-dragging", "is-turning-prev", "is-turning-next");
    }
  }

  function showIndex() {
    if (!stage) return;
    drag = null;
    if (flipTimer) {
      window.clearTimeout(flipTimer);
      flipTimer = null;
    }
    flipping = false;
    clearLeafTurn(false);
    stage.setAttribute("data-view", "index");
    if (indexView) indexView.hidden = false;
    if (flipView) flipView.hidden = true;
    if (tvView) tvView.hidden = true;
    if (aiView) aiView.hidden = true;
    if (bookControls) bookControls.hidden = true;
    if (bookVolume) bookVolume.classList.remove("is-flipping", "is-open-cover");
  }

  var knobAngles = {};

  function turnKnob(name, degrees) {
    var face = document.querySelector(".tv-knob--" + name + " .tv-knob-face");
    if (!face) return;
    knobAngles[name] = (knobAngles[name] || 0) + degrees;
    face.style.setProperty("--knob-turn", knobAngles[name] + "deg");
  }

  function channelLabel(index) {
    return "CH " + String(index + 1).padStart(2, "0");
  }

  function buildTvGuide() {
    if (!tvGuideGrid) return;
    tvGuideGrid.innerHTML = "";
    pages.forEach(function (page, i) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "tv-guide-item";
      btn.setAttribute("data-channel", String(i));
      btn.setAttribute("aria-label", channelLabel(i) + ": " + page.title);
      var img = document.createElement("img");
      img.src = page.image;
      img.alt = "";
      img.loading = "eager";
      var num = document.createElement("span");
      num.className = "tv-guide-num";
      num.textContent = channelLabel(i);
      var name = document.createElement("span");
      name.className = "tv-guide-name";
      name.textContent = page.title;
      btn.appendChild(img);
      btn.appendChild(num);
      btn.appendChild(name);
      btn.addEventListener("click", function () {
        if (tvGuide) tvGuide.hidden = true;
        switchChannelTo(i);
      });
      tvGuideGrid.appendChild(btn);
    });
  }

  function setChannel(index) {
    if (!pages.length) return;
    bookIndex = ((index % pages.length) + pages.length) % pages.length;
    var page = pages[bookIndex];
    var tvCard = document.getElementById("tv-card");
    if (tvCard && typeof TV_CARDS !== "undefined" && TV_CARDS[bookIndex]) {
      tvCard.src = TV_CARDS[bookIndex];
      tvCard.alt = page.title || "";
    }
    if (tvPlayer) {
      stopMedia(tvPlayer);
    stopMedia(aiPlayer);
      tvPlayer.innerHTML = "";
      tvPlayer.appendChild(renderMedia(page));
    }
    applyFraming();
    var setText = function (id, value) {
      var el = document.getElementById(id);
      if (el) el.textContent = value || "";
    };
    var tvKicker = document.getElementById("tv-kicker");
    if (tvKicker) {
      tvKicker.textContent = page.keepGenre ? page.chapter : "";
      tvKicker.hidden = !page.keepGenre;
    }
    setText("tv-title", page.title);
    setText("tv-synopsis", page.synopsis);
    setText("tv-meta", pageMetaText(page));
    setText("tv-credit", page.credit);
    setText("tv-now", page.title);
    var tvCaption = document.getElementById("tv-caption");
    if (tvCaption) {
      tvCaption.hidden = !!page.divider;
      tvCaption.classList.toggle("is-title-in-art", !!page.titleInImage);
      tvCaption.classList.toggle("has-guardian", !!page.guardian);
    }
    var guardianLogo = document.getElementById("tv-guardian-logo");
    if (guardianLogo) guardianLogo.hidden = !page.guardian;
    if (tvScreen) {
      var posterFit = page.captionBelow && page.screenFit === "poster";
      tvScreen.classList.toggle("is-poster", posterFit);
      tvScreen.classList.toggle("is-filled", page.captionBelow && !posterFit);
      tvScreen.classList.toggle("is-cover", page.screenFit === "fill");
      tvScreen.style.setProperty("--tv-media-aspect", page.imageAspect);
    }
    applyFraming();
    var now = document.getElementById("tv-now");
    if (now) now.hidden = !!page.titleInImage;
    var num = document.getElementById("tv-ch-num");
    if (num) num.textContent = String(bookIndex + 1).padStart(2, "0");
    if (tvBug) tvBug.textContent = channelLabel(bookIndex);
    if (tvGuideGrid) {
      tvGuideGrid.querySelectorAll(".tv-guide-item").forEach(function (item, i) {
        item.classList.toggle("is-active", i === bookIndex);
      });
    }
  }

  function switchChannelTo(index) {
    if (!pages.length) return;
    var target = ((index % pages.length) + pages.length) % pages.length;
    if (target === bookIndex && tvPlayer && tvPlayer.innerHTML) return;
    var delta = target - bookIndex;
    if (delta > pages.length / 2) delta -= pages.length;
    if (delta < -pages.length / 2) delta += pages.length;
    var turn = Math.max(-84, Math.min(84, delta * 28));
    if (turn > 0) turnKnob("next", turn);
    if (turn < 0) turnKnob("prev", turn);
    if (reduceMotion || !tvScreen) {
      setChannel(target);
      return;
    }
    if (tvTimer) window.clearTimeout(tvTimer);
    tvScreen.classList.add("is-switching");
    if (tvBug) {
      tvBug.textContent = channelLabel(target);
      tvScreen.classList.add("is-bug-flash");
    }
    tvTimer = window.setTimeout(function () {
      setChannel(target);
      window.setTimeout(function () {
        tvScreen.classList.remove("is-switching", "is-bug-flash");
      }, 140);
      tvTimer = null;
    }, 180);
  }

  /* Hero TV: surf channels on the homepage set; screen opens the full TV */
  var heroTvImg = document.getElementById("hero-tv-img");
  var heroTvBug = document.getElementById("hero-tv-bug");
  var heroTvTitle = document.getElementById("hero-tv-title");
  var heroTvPages = flatten(catalogs.cutting);
  var heroIndex = 0;
  var heroTimer = null;

  function setHeroChannel(index) {
    if (!heroTvPages.length) return;
    heroIndex = ((index % heroTvPages.length) + heroTvPages.length) % heroTvPages.length;
    var page = heroTvPages[heroIndex];
    if (heroTvImg) heroTvImg.src = page.image;
    if (heroTvBug) heroTvBug.textContent = channelLabel(heroIndex);
    if (heroTvTitle) heroTvTitle.textContent = page.title;
  }

  function stopHeroAuto() {
    if (heroTimer) {
      window.clearInterval(heroTimer);
      heroTimer = null;
    }
  }

  document.querySelectorAll("[data-hero-ch]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      stopHeroAuto();
      setHeroChannel(heroIndex + Number(btn.getAttribute("data-hero-ch") || 1));
    });
  });

  document.querySelectorAll("[data-hero-tv-open]").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      stopHeroAuto();
      openBook("cutting", heroIndex);
    });
  });

  if (heroTvImg && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroTimer = window.setInterval(function () {
      if (document.body.classList.contains("book-open")) return;
      setHeroChannel(heroIndex + 1);
    }, 4500);
    var heroTvEl = document.getElementById("hero-tv");
    if (heroTvEl) heroTvEl.addEventListener("pointerenter", stopHeroAuto);
  }

  /* Hero AI screen: cycle the AI work; screen opens the AI portfolio there */
  var heroAiImg = document.getElementById("hero-ai-img");
  var heroAiBug = document.getElementById("hero-ai-bug");
  var heroAiTitle = document.getElementById("hero-ai-title");
  var heroAiPages = flatten(catalogs.blink);
  var heroAiIndex = 0;
  var heroAiTimer = null;

  function setHeroAi(index) {
    if (!heroAiPages.length) return;
    heroAiIndex = ((index % heroAiPages.length) + heroAiPages.length) % heroAiPages.length;
    var page = heroAiPages[heroAiIndex];
    if (heroAiImg) heroAiImg.src = page.image;
    if (heroAiBug) heroAiBug.textContent = "AI · " + String(heroAiIndex + 1).padStart(2, "0");
    if (heroAiTitle) heroAiTitle.textContent = page.title;
  }

  function stopHeroAiAuto() {
    if (heroAiTimer) {
      window.clearInterval(heroAiTimer);
      heroAiTimer = null;
    }
  }

  document.querySelectorAll("[data-hero-ai-ch]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      stopHeroAiAuto();
      setHeroAi(heroAiIndex + Number(btn.getAttribute("data-hero-ai-ch") || 1));
    });
  });

  document.querySelectorAll("[data-hero-ai-open]").forEach(function (btn) {
    btn.addEventListener("click", function (event) {
      event.preventDefault();
      stopHeroAiAuto();
      openBook("blink", heroAiIndex);
    });
  });

  if (heroAiImg && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    heroAiTimer = window.setInterval(function () {
      if (document.body.classList.contains("book-open")) return;
      setHeroAi(heroAiIndex + 1);
    }, 5200);
    var heroAiEl = document.getElementById("hero-ai");
    if (heroAiEl) heroAiEl.addEventListener("pointerenter", stopHeroAiAuto);
  }

  function nextChannel() {
    switchChannelTo(bookIndex + 1);
  }

  function prevChannel() {
    switchChannelTo(bookIndex - 1);
  }

  /* AI portfolio: the futuristic screen (no book) */
  function buildAiTabs() {
    if (!aiTabs) return;
    aiTabs.innerHTML = "";
    pages.forEach(function (page, i) {
      var tab = document.createElement("button");
      tab.type = "button";
      tab.className = "ai-tab" + (i === bookIndex ? " is-active" : "");
      tab.textContent = page.title;
      tab.addEventListener("click", function () {
        setAiPage(i);
      });
      aiTabs.appendChild(tab);
    });
  }

  function setAiPage(index) {
    if (!pages.length) return;
    bookIndex = ((index % pages.length) + pages.length) % pages.length;
    var page = pages[bookIndex];
    if (tvPlayer) stopMedia(tvPlayer);
    if (bookPlayer) stopMedia(bookPlayer);
    if (aiPlayer) {
      stopMedia(aiPlayer);
      aiPlayer.innerHTML = "";
      aiPlayer.appendChild(renderMedia(page));
    }
    var setText = function (id, value) {
      var el = document.getElementById(id);
      if (el) el.textContent = value || "";
    };
    setText("ai-kicker", page.chapter);
    setText("ai-title", page.title);
    setText("ai-synopsis", page.synopsis);
    setText("ai-meta", pageMetaText(page));
    setText("ai-credit", page.credit);
    setText("ai-count", String(bookIndex + 1).padStart(2, "0") + " / " + String(pages.length).padStart(2, "0"));
    if (aiTabs) {
      aiTabs.querySelectorAll(".ai-tab").forEach(function (tab, i) {
        tab.classList.toggle("is-active", i === bookIndex);
      });
    }
  }

  function enterAI(index) {
    if (!pages.length) return;
    if (stage) stage.setAttribute("data-view", "ai");
    if (indexView) indexView.hidden = true;
    if (flipView) flipView.hidden = true;
    if (tvView) tvView.hidden = true;
    if (bookControls) bookControls.hidden = true;
    if (aiView) aiView.hidden = false;
    if (bookVolume) bookVolume.classList.remove("is-flipping", "is-open-cover");
    buildAiTabs();
    setAiPage(typeof index === "number" && !isNaN(index) ? index : 0);
    fitAiScreen();
  }

  /* AI screen: warp the media layer onto the holographic panel (measured quad) */
  var aiDeviceEl = document.querySelector(".ai-device");
  var aiScreenEl = document.getElementById("ai-screen");
  var AI_QUAD = [
    [0.15, 0.092],
    [0.848, 0.152],
    [0.8, 0.64],
    [0.108, 0.642]
  ];

  function solveHomography(src, dst) {
    var A = [];
    var b = [];
    for (var i = 0; i < 4; i++) {
      var x = src[i][0];
      var y = src[i][1];
      var X = dst[i][0];
      var Y = dst[i][1];
      A.push([x, y, 1, 0, 0, 0, -X * x, -X * y]);
      b.push(X);
      A.push([0, 0, 0, x, y, 1, -Y * x, -Y * y]);
      b.push(Y);
    }
    for (var c = 0; c < 8; c++) {
      var piv = c;
      for (var r = c + 1; r < 8; r++) {
        if (Math.abs(A[r][c]) > Math.abs(A[piv][c])) piv = r;
      }
      var tmpA = A[c];
      A[c] = A[piv];
      A[piv] = tmpA;
      var tmpB = b[c];
      b[c] = b[piv];
      b[piv] = tmpB;
      for (var r2 = 0; r2 < 8; r2++) {
        if (r2 === c) continue;
        var f = A[r2][c] / A[c][c];
        for (var k = c; k < 8; k++) A[r2][k] -= f * A[c][k];
        b[r2] -= f * b[c];
      }
    }
    var h = b.map(function (v, i) {
      return v / A[i][i];
    });
    return [h[0], h[1], h[2], h[3], h[4], h[5], h[6], h[7], 1];
  }

  function fitAiScreen() {
    if (!aiDeviceEl || !aiScreenEl) return;
    var W = aiDeviceEl.clientWidth;
    var H = aiDeviceEl.clientHeight;
    if (!W || !H) return;
    var src = [
      [0, 0],
      [W, 0],
      [W, H],
      [0, H]
    ];
    var dst = AI_QUAD.map(function (q) {
      return [q[0] * W, q[1] * H];
    });
    var m = solveHomography(src, dst);
    aiScreenEl.style.transform =
      "matrix3d(" +
      [m[0], m[3], 0, m[6], m[1], m[4], 0, m[7], 0, 0, 1, 0, m[2], m[5], 0, m[8]].join(",") +
      ")";
  }

  window.addEventListener("resize", fitAiScreen);

  function nextAi() {
    setAiPage(bookIndex + 1);
  }

  function prevAi() {
    setAiPage(bookIndex - 1);
  }

  function enterTV(index) {
    if (!pages.length) return;
    drag = null;
    flipping = false;
    clearLeafTurn(false);
    if (stage) stage.setAttribute("data-view", "tv");
    if (indexView) indexView.hidden = true;
    if (flipView) flipView.hidden = true;
    if (aiView) aiView.hidden = true;
    if (aiPlayer) stopMedia(aiPlayer);
    if (bookControls) bookControls.hidden = true;
    if (tvView) tvView.hidden = false;
    if (tvGuide) tvGuide.hidden = true;
    if (bookVolume) bookVolume.classList.remove("is-flipping", "is-open-cover");
    buildTvGuide();
    setChannel(typeof index === "number" && !isNaN(index) ? index : 0);
  }

  function enterFlip(index) {
    if (!pages.length) return;
    drag = null;
    if (flipTimer) {
      window.clearTimeout(flipTimer);
      flipTimer = null;
    }
    flipping = false;
    clearLeafTurn(false);
    bookIndex = (index + pages.length) % pages.length;
    if (stage) stage.setAttribute("data-view", "flip");
    if (indexView) indexView.hidden = true;
    if (tvView) tvView.hidden = true;
    if (aiView) aiView.hidden = true;
    if (flipView) flipView.hidden = false;
    if (bookControls) bookControls.hidden = false;
    if (bookVolume) {
      bookVolume.classList.add("is-flipping");
      bookVolume.classList.remove("is-open-cover");
      window.requestAnimationFrame(function () {
        bookVolume.classList.add("is-open-cover");
      });
    }
    if (flipLeaf) flipLeaf.classList.remove("is-turn-next", "is-turn-prev");
    fillPage(pages[bookIndex]);
    fillUnder(pages[(bookIndex + 1) % pages.length]);
  }

  function finishFlip(target) {
    bookIndex = target;
    fillPage(pages[bookIndex]);
    fillUnder(pages[(bookIndex + 1) % pages.length]);
    clearLeafTurn(false);
    if (flipLeaf) {
      flipLeaf.style.transformOrigin = "left center";
    }
    flipping = false;
    flipTimer = null;
  }

  function flipTo(nextIndex, direction) {
    if (flipping || !pages.length) return;
    var target = (nextIndex + pages.length) % pages.length;
    if (target === bookIndex) return;

    if (reduceMotion || !flipLeaf) {
      bookIndex = target;
      fillPage(pages[bookIndex]);
      fillUnder(pages[(bookIndex + 1) % pages.length]);
      return;
    }

    flipping = true;
    if (direction === "prev") {
      fillUnder(pages[bookIndex]);
      fillPage(pages[target]);
      flipLeaf.style.transformOrigin = "left center";
      flipLeaf.style.transition = "none";
      flipLeaf.style.transform = "rotateY(-180deg)";
      setFlipAmount(1);
      if (bookVolume) {
        bookVolume.classList.add("is-turning-prev");
        bookVolume.classList.remove("is-turning-next");
      }
      window.requestAnimationFrame(function () {
        window.requestAnimationFrame(function () {
          flipLeaf.style.transition =
            "transform 0.78s cubic-bezier(0.14, 0.82, 0.16, 1)";
          flipLeaf.style.transform = "rotateY(0deg)";
          setFlipAmount(0);
        });
      });
      flipTimer = window.setTimeout(function () {
        finishFlip(target);
      }, 800);
      return;
    }

    fillUnder(pages[target]);
    flipLeaf.style.transformOrigin = "left center";
    flipLeaf.style.transition =
      "transform 0.78s cubic-bezier(0.14, 0.82, 0.16, 1)";
    flipLeaf.style.transform = "rotateY(-180deg)";
    setFlipAmount(1);
    if (bookVolume) {
      bookVolume.classList.add("is-turning-next");
      bookVolume.classList.remove("is-turning-prev");
    }

    flipTimer = window.setTimeout(function () {
      finishFlip(target);
    }, 800);
  }

  function nextPage() {
    if (bookIndex >= pages.length - 1) return;
    flipTo(bookIndex + 1, "next");
  }

  function prevPage() {
    if (bookIndex <= 0) return;
    flipTo(bookIndex - 1, "prev");
  }

  function setCatalog(name) {
    activeCatalog = catalogs[name] ? name : "blink";
    var catalog = catalogs[activeCatalog];
    pages = flatten(catalog);
    var kicker = document.getElementById("book-kicker");
    var title = document.getElementById("book-title");
    var sub = document.getElementById("book-sub");
    if (kicker) kicker.textContent = catalog.kicker;
    if (title) title.textContent = catalog.title;
    if (sub) sub.textContent = catalog.sub;
    book.setAttribute("data-catalog", activeCatalog);
    buildIndex(catalog);
  }

  function openBook(catalogName, index) {
    if (!book) return;
    lastFocus = document.activeElement;
    setCatalog(catalogName || "blink");
    book.hidden = false;
    document.body.classList.add("book-open");
    var startIndex = typeof index === "number" && !isNaN(index) ? index : 0;
    if (activeCatalog === "cutting") enterTV(startIndex);
    else enterAI(startIndex);
    var closeBtn = book.querySelector(".book-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeBook() {
    if (!book) return;
    stopMedia(bookPlayer);
    stopMedia(underPlayer);
    stopMedia(tvPlayer);
    if (tvTimer) {
      window.clearTimeout(tvTimer);
      tvTimer = null;
    }
    if (tvGuide) tvGuide.hidden = true;
    book.hidden = true;
    document.body.classList.remove("book-open");
    if (bookPlayer) bookPlayer.innerHTML = "";
    if (underPlayer) underPlayer.innerHTML = "";
    if (tvPlayer) tvPlayer.innerHTML = "";
    if (aiPlayer) aiPlayer.innerHTML = "";
    showIndex();
    if (lastFocus && typeof lastFocus.focus === "function") lastFocus.focus();
  }

  document.querySelectorAll("[data-open-book]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      var catalogName = el.getAttribute("data-open-book") || "blink";
      if (catalogName === "" || catalogName === "true") catalogName = "blink";
      var raw = el.getAttribute("data-book-index");
      openBook(catalogName, raw == null ? undefined : Number(raw));
    });
  });

  document.querySelectorAll("[data-close-book]").forEach(function (el) {
    el.addEventListener("click", closeBook);
  });

  document.querySelectorAll("[data-book-start]").forEach(function (el) {
    el.addEventListener("click", function () {
      enterFlip(0);
    });
  });

  document.querySelectorAll("[data-book-index-view]").forEach(function (el) {
    el.addEventListener("click", showIndex);
  });

  document.querySelectorAll("[data-book-view]").forEach(function (el) {
    el.addEventListener("click", function () {
      enterFlip(bookIndex);
    });
  });

  document.querySelectorAll("[data-screen-view]").forEach(function (el) {
    el.addEventListener("click", function () {
      if (activeCatalog === "cutting") enterTV(bookIndex);
      else enterAI(bookIndex);
    });
  });

  document.querySelectorAll("[data-ai-next]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      nextAi();
    });
  });

  document.querySelectorAll("[data-ai-prev]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      prevAi();
    });
  });


  var tvCardEl = document.getElementById("tv-card");
  if (tvCardEl) {
    tvCardEl.style.cursor = "pointer";
    tvCardEl.addEventListener("click", function () {
      if (activeCatalog === "cutting") nextChannel();
    }); // tv-card-click
  }

  /* ---- Per-channel picture framing: he can play with size/position himself ---- */
  var FRAME_KEY = "br-tv-framing-v1";
  var frameStore = {};
  try {
    frameStore = JSON.parse(localStorage.getItem(FRAME_KEY) || "{}") || {};
  } catch (e) {
    frameStore = {};
  }
  var adjusting = false;

  function saveFrameStore() {
    try {
      localStorage.setItem(FRAME_KEY, JSON.stringify(frameStore));
    } catch (e) {}
  }

  function frameFor(index) {
    if (!frameStore[index]) frameStore[index] = {};
    return frameStore[index];
  }

  function effectiveFit() {
    var f = frameStore[bookIndex] || {};
    if (f.fit) return f.fit;
    return tvScreen && tvScreen.classList.contains("is-cover") ? "cover" : "contain";
  }

  function applyFraming() {
    if (!tvPlayer) return;
    var img = tvPlayer.querySelector("img");
    if (!img) return;
    var f = frameStore[bookIndex] || {};
    var s = f.s || 1;
    img.style.transform =
      "translate(" + (f.x || 0) + "px," + (f.y || 0) + "px) scale(" + s + ")";
    if (f.fit) img.setAttribute("data-fit", f.fit);
    else img.removeAttribute("data-fit");
    var zoom = document.getElementById("tv-zoom");
    if (zoom) zoom.value = String(Math.round(s * 100));
    var zoomVal = document.getElementById("tv-zoom-val");
    if (zoomVal) zoomVal.textContent = Math.round(s * 100) + "%";
    var fitBtn = document.querySelector("[data-tv-fit]");
    if (fitBtn) fitBtn.textContent = effectiveFit() === "cover" ? "Filling frame" : "Whole picture";
  }

  function setAdjusting(on) {
    adjusting = on;
    if (tvScreen) tvScreen.classList.toggle("is-adjusting", on);
    var panel = document.getElementById("tv-adjust-panel");
    if (panel) panel.hidden = !on;
    document.querySelectorAll("[data-tv-adjust]").forEach(function (btn) {
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
    if (on) applyFraming();
  }

  document.querySelectorAll("[data-tv-adjust]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      setAdjusting(!adjusting);
    });
  });

  var zoomInput = document.getElementById("tv-zoom");
  if (zoomInput) {
    zoomInput.addEventListener("input", function () {
      frameFor(bookIndex).s = Number(zoomInput.value) / 100;
      applyFraming();
      saveFrameStore();
    });
  }

  document.querySelectorAll("[data-tv-fit]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      frameFor(bookIndex).fit = effectiveFit() === "cover" ? "contain" : "cover";
      applyFraming();
      saveFrameStore();
    });
  });

  document.querySelectorAll("[data-tv-reset]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      delete frameStore[bookIndex];
      applyFraming();
      saveFrameStore();
    });
  });

  var dragState = null;
  if (tvScreen) {
    tvScreen.addEventListener("pointerdown", function (event) {
      if (!adjusting) return;
      if (event.target && event.target.closest && event.target.closest(".tv-guide, button, a, input")) return;
      var f = frameFor(bookIndex);
      dragState = { x: event.clientX, y: event.clientY, fx: f.x || 0, fy: f.y || 0 };
      event.preventDefault();
    });
    window.addEventListener("pointermove", function (event) {
      if (!dragState) return;
      var f = frameFor(bookIndex);
      f.x = dragState.fx + (event.clientX - dragState.x);
      f.y = dragState.fy + (event.clientY - dragState.y);
      applyFraming();
    });
    window.addEventListener("pointerup", function () {
      if (!dragState) return;
      dragState = null;
      saveFrameStore();
    });
    tvScreen.addEventListener(
      "wheel",
      function (event) {
        if (!adjusting) return;
        event.preventDefault();
        var f = frameFor(bookIndex);
        var s = (f.s || 1) * (event.deltaY < 0 ? 1.06 : 0.94);
        f.s = Math.min(2.2, Math.max(1, s));
        applyFraming();
        saveFrameStore();
      },
      { passive: false }
    );
  }

  document.querySelectorAll("[data-tv-next]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      nextChannel();
    });
  });

  document.querySelectorAll("[data-tv-prev]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      prevChannel();
    });
  });

  document.querySelectorAll("[data-tv-guide]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      event.stopPropagation();
      if (el.classList.contains("tv-knob--guide")) turnKnob("guide", 30);
      if (!tvGuide) return;
      var opening = tvGuide.hidden;
      tvGuide.hidden = !opening;
      if (opening && tvGuideGrid) {
        var active = tvGuideGrid.querySelector(".tv-guide-item.is-active");
        if (active && active.scrollIntoView) {
          active.scrollIntoView({ block: "nearest" });
        }
      }
    });
  });

  if (tvScreen) {
    tvScreen.addEventListener("click", function (event) {
      if (adjusting) return;
      if (event.target && event.target.closest && event.target.closest(".tv-guide, button, a")) return;
      if (tvGuide && !tvGuide.hidden) return;
      nextChannel();
    });
  }

  document.querySelectorAll("[data-book-prev]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      if (el.dataset.skipClick === "1") return;
      prevPage();
    });
  });

  document.querySelectorAll("[data-book-next]").forEach(function (el) {
    el.addEventListener("click", function (event) {
      event.preventDefault();
      if (el.dataset.skipClick === "1") return;
      nextPage();
    });
  });

  document.addEventListener("keydown", function (event) {
    if (!book || book.hidden) return;
    if (event.key === "Escape") {
      if (stage && stage.getAttribute("data-view") === "tv" && tvGuide && !tvGuide.hidden) {
        tvGuide.hidden = true;
        return;
      }
      closeBook();
    }
    if (stage && stage.getAttribute("data-view") === "tv") {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextChannel();
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") prevChannel();
      if (event.key === "g" || event.key === "G") {
        if (tvGuide) tvGuide.hidden = !tvGuide.hidden;
      }
    }
    if (stage && stage.getAttribute("data-view") === "ai") {
      if (event.key === "ArrowRight" || event.key === "ArrowDown") nextAi();
      if (event.key === "ArrowLeft" || event.key === "ArrowUp") prevAi();
      if (event.key === "i" || event.key === "I") showIndex();
    }
    if (stage && stage.getAttribute("data-view") === "flip") {
      if (event.key === "ArrowLeft") prevPage();
      if (event.key === "ArrowRight") nextPage();
      if (event.key === "i" || event.key === "I") showIndex();
    }
  });

  function turnZone(clientX) {
    if (!bookVolume) return null;
    var rect = bookVolume.getBoundingClientRect();
    var x = clientX - rect.left;
    if (x < rect.width * 0.42) return "prev";
    if (x > rect.width * 0.58) return "next";
    return "next";
  }

  function prepareDragUnder(dir) {
    if (dir === "next") {
      if (bookIndex >= pages.length - 1) return false;
      fillUnder(pages[bookIndex + 1]);
      return true;
    }
    if (bookIndex <= 0) return false;
    fillUnder(pages[bookIndex]);
    fillPage(pages[bookIndex - 1]);
    flipLeaf.style.transition = "none";
    flipLeaf.style.transform = "rotateY(-180deg)";
    setFlipAmount(1);
    return true;
  }

  function onDragMove(event) {
    if (!drag || flipping) return;
    var width = drag.width || 1;
    var dx = event.clientX - drag.startX;
    var progress;
    if (drag.dir === "next") {
      progress = Math.max(0, Math.min(1, -dx / (width * 0.72)));
      setLeafProgress(progress, "next");
    } else {
      // Leaf starts at -180; dragging right unfolds toward 0.
      progress = Math.max(0, Math.min(1, dx / (width * 0.72)));
      flipLeaf.style.transition = "none";
      flipLeaf.style.transform = "rotateY(" + (-180 + progress * 180) + "deg)";
      setFlipAmount(1 - progress);
      if (bookVolume) {
        bookVolume.classList.add("is-dragging", "is-turning-prev");
        bookVolume.classList.remove("is-turning-next");
      }
    }
    drag.progress = progress;
  }

  function onDragEnd(event) {
    if (!drag) return;
    var progress = drag.progress || 0;
    var dir = drag.dir;
    var didTurn = progress >= 0.22;
    drag = null;
    window.removeEventListener("pointermove", onDragMove);
    window.removeEventListener("pointerup", onDragEnd);
    window.removeEventListener("pointercancel", onDragEnd);

    if (event && event.target && event.target.closest) {
      var hit = event.target.closest("[data-book-prev], [data-book-next]");
      if (hit) {
        hit.dataset.skipClick = "1";
        window.setTimeout(function () {
          delete hit.dataset.skipClick;
        }, 0);
      }
    }

    if (didTurn) {
      flipping = true;
      if (dir === "next") {
        flipLeaf.style.transition =
          "transform 0.62s cubic-bezier(0.14, 0.82, 0.16, 1)";
        flipLeaf.style.transform = "rotateY(-180deg)";
        setFlipAmount(1);
        flipTimer = window.setTimeout(function () {
          finishFlip(bookIndex + 1);
        }, 640);
      } else {
        flipLeaf.style.transition =
          "transform 0.62s cubic-bezier(0.14, 0.82, 0.16, 1)";
        flipLeaf.style.transform = "rotateY(0deg)";
        setFlipAmount(0);
        flipTimer = window.setTimeout(function () {
          finishFlip(bookIndex - 1);
        }, 640);
      }
    } else if (dir === "prev") {
      flipLeaf.style.transition =
        "transform 0.45s cubic-bezier(0.18, 0.82, 0.22, 1)";
      flipLeaf.style.transform = "rotateY(-180deg)";
      setFlipAmount(1);
      flipTimer = window.setTimeout(function () {
        fillPage(pages[bookIndex]);
        fillUnder(pages[(bookIndex + 1) % pages.length]);
        clearLeafTurn(false);
      }, 460);
    } else {
      clearLeafTurn(true);
    }
  }

  if (bookVolume) {
    bookVolume.addEventListener("pointerdown", function (event) {
      if (!stage || stage.getAttribute("data-view") !== "flip") return;
      if (flipping || reduceMotion) return;
      if (event.button != null && event.button !== 0) return;
      if (event.target && event.target.closest && event.target.closest(".book-onpage-bar, .book-close, .book-arrow")) {
        return;
      }
      var tag = (event.target && event.target.tagName) || "";
      if (tag === "IFRAME" || tag === "VIDEO" || tag === "BUTTON" || tag === "A") return;

      var dir = turnZone(event.clientX);
      if (!dir) return;
      if (!prepareDragUnder(dir)) return;

      var rect = bookVolume.getBoundingClientRect();
      drag = {
        dir: dir,
        startX: event.clientX,
        width: rect.width,
        progress: dir === "prev" ? 1 : 0
      };
      if (bookVolume.setPointerCapture) bookVolume.setPointerCapture(event.pointerId);
      window.addEventListener("pointermove", onDragMove);
      window.addEventListener("pointerup", onDragEnd);
      window.addEventListener("pointercancel", onDragEnd);
      event.preventDefault();
    });
  }
})();
