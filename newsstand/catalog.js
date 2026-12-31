// Add a publication to its shelf. IDs are unique across the stand.
// A cover path is optional. The print layout uses the title even without artwork.
window.newsstandCatalog = [
  {
    id: "magazines", title: "Magazines", detail: "Substack articles", layout: "magazine",
    action: "Read on Substack", direct: true, items: [
      { id: "when-to-brand-your-business", title: "Congratulations! Your Business Is Doing Well. Now What?", short: "Your Business Is Doing Well",
        description: "An argument for developing a brand before your success makes it waaay more complicated.",
        cover: "/images/blog/slate-and-signal-when-to-brand-your-business-bougie-jam-cover.jpg", action: "Read on the blog",
        url: "https://slateandsignal.studio/blog/when-to-brand-your-business/" },
      { id: "dare-ya-to-pivot-me", title: "Dare Ya to Pivot Me | Challenge accepted!", short: "Dare Ya to Pivot Me",
        description: "An unusual Christmas gift for the woman behind Pivot Madam.",
        cover: "/images/blog/slate-and-signal-turn-your-experience-into-a-business-pivot-challenge-cover.jpg", action: "Read on the blog",
        url: "https://slateandsignal.studio/blog/turn-your-experience-into-a-business/" },
      { id: "all-together-now", title: "All together now!", short: "All together now!",
        description: "What an unexpected professional direction can do for someone.",
        cover: "/images/blog/slate-and-signal-unexpected-career-direction-ai-film-damon-kenrick-cover.jpg", action: "Read on the blog",
        url: "https://slateandsignal.studio/blog/unexpected-career-direction-ai-film/" },
      { id: "thirty-thousand", title: "Where Am I Supposed to Find $30,000?", short: "Where Am I Supposed to Find $30,000?",
        description: "A branding engagement can cost $30,000. Why the people who need branding most can least afford it, and why Raquel built Slate & Signal.",
        cover: "/images/blog/slate-and-signal-where-am-i-supposed-to-find-30000-portrait-cover.jpg", action: "Read on the blog",
        url: "https://slateandsignal.studio/blog/where-am-i-supposed-to-find-30000/" },
      { id: "ampersand", title: "A Peek Behind the Ampersand", short: "Behind the Ampersand",
        description: "An introduction to Raquel Covey and the research behind Slate & Signal.",
        cover: "assets/behind-the-ampersand.jpg", imagePosition: "36% 48%", url: "https://slateandsignal.substack.com/p/a-peek-behind-the-ampersand" },
      { id: "niche", title: "How Do I Pick a Niche When I Have So Many Interests?", short: "So Many Interests",
        description: "A piece about finding direction when your interests could take you several different ways.",
        cover: "assets/niche.jpg", url: "https://slateandsignal.substack.com/p/how-do-i-pick-a-niche-when-i-have" },
      {"id": "what-i-see", "title": "What I See in Other People", "description": "Why Raquel finds this work so personally rewarding.", "cover": "assets/what-i-see.jpg", "url": "https://slateandsignal.substack.com/p/what-i-see-in-other-people"},
      {"id": "apparently", "standTitle": "Doing Everything Wrong", "title": "Apparently, We’ve Been Doing Everything Wrong", "short": "Apparently, We’ve Been Doing Everything Wrong", "description": "When did starting a business become this complicated?", "cover": "assets/archive-209463945.jpg", "url": "https://slateandsignal.substack.com/p/apparently-weve-been-doing-everything"},
      {"id": "archive-223857775", "title": "For all eleven of you ❤️", "cover": "assets/archive-223857775.jpg", "url": "https://slateandsignal.substack.com/p/for-all-eleven-of-you"},
      {"id": "archive-212794477", "title": "You followed the personal branding advice so why isn't it working?", "cover": "assets/archive-212794477.jpg", "url": "https://slateandsignal.substack.com/p/you-followed-the-personal-branding"},
      {"id": "archive-211664564", "title": "The Question Nobody Can Answer", "cover": "assets/archive-211664564.jpg", "url": "https://slateandsignal.substack.com/p/the-question-nobody-can-answer"},
      {"id": "archive-210842957", "title": "You Are Your Brand", "cover": "assets/archive-210842957.jpg", "url": "https://slateandsignal.substack.com/p/you-are-your-brand"},
      {"id": "archive-209463945", "title": "Why Personal Branding Feels So Confusing", "cover": "assets/archive-209463945.jpg", "url": "https://slateandsignal.substack.com/p/why-personal-branding-feels-so-confusing"}
    ]
  },
  {
    id: "newspapers", title: "Newspapers", detail: "Longer features", layout: "newspaper",
    action: "Read the feature", direct: true, items: [
      { id: "blind-spot", title: "Inside the Signal Report | Part 2: The Blind Spot Analysis", short: "The Blind Spot Analysis",
        description: "What happens when you’re too close to your own business?",
        cover: "assets/blind-spot.jpg", url: "https://slateandsignal.substack.com/p/inside-the-signal-report-part-2-the" },
      { id: "archetype", title: "Inside the Signal Report | Part 1: The Primary Brand Archetype", short: "The Primary Brand Archetype",
        description: "What Carl Jung’s work can tell us about building a personal brand.",
        cover: "assets/archetype.jpg", url: "https://slateandsignal.substack.com/p/primary-brand-archetype" },
      { id: "baseline", standTitle: "The Unshakeable Baseline", title: "The Anatomy of the Unshakeable Baseline",
        description: "What repeated rebrands can tell you about the decisions underneath them.",
        cover: "assets/baseline.jpg", url: "https://slateandsignal.substack.com/p/the-anatomy-of-the-unshakeable-baseline" }
    ]
  },
  {
    id: "postcards", title: "Postcards", detail: "Substack Notes", layout: "postcard",
    action: "Open the Note", direct: true, items: [
      {"id": "note-408837776", "title": "I’m constantly caught between the excruciating discomfort of tooting my own horn and the almost irrepressible urge to say LOOK WHAT I CAN DO!!!!", "description": "Toot toot, mother trucker!", "url": "https://substack.com/@slatesignal/note/c-408837776", "cover": "https://substack-post-media.s3.amazonaws.com/public/images/13ee8927-587e-4c56-a908-88a9eddffa57_640x556.gif"},
      {"id": "note-405946573", "title": "Thanks to everyone who has interacted with me.", "description": "This has been a beautiful start to my journey on here. If not for all of you, I would keep plodding along but I sure wouldn’t be as hopeful!", "url": "https://substack.com/@slatesignal/note/c-405946573", "cover": "assets/note-thank-you.jpg"},
      {"id": "note-401925032", "title": "I came very close to walking away from everything I've been building.", "description": "Substack felt like one more platform on which to parade my life's work in front of absolutely no one. Another set of rules nobody publishes and apparently no handbook for the socially invisible.", "url": "https://substack.com/@slatesignal/note/c-401925032"},
      {"id": "note-399853292", "title": "This may not look like a lot to some but to me, this is everything.", "description": "I have never felt imposter syndrome in my life, until I created and launched my own business. And then coming here really drove that feeling deep! It’s also the platform that has become my only source of encouragement, guilty pleasure, heartwarming, uplifting stories and the very reason I’m able to shake that stupid imposter syndrome off of me!", "url": "https://substack.com/@slatesignal/note/c-399853292", "cover": "https://substack-post-media.s3.amazonaws.com/public/images/44729fd1-6803-4325-9dab-ce460ec35f33_1290x1411.jpeg"},
      {"id": "note-381788478", "title": "—even on the days when your greatest accomplishment is keeping your mouth shut, or finally getting that shower.", "description": "That's not nothing!", "url": "https://substack.com/@slatesignal/note/c-381788478", "cover": "https://substack-post-media.s3.amazonaws.com/public/images/f16e3b8a-2a51-4979-a2e2-50cd0b4f11cd_1122x1402.png"},
      {"id": "note-381788109", "title": "Are you rewriting your bio again?", "description": "Answer these 4 questions: 1. Who are you? 2. What do you do? 3. Who is your content for, and why would those people find it useful? 4. What experience or accomplishments show you know the subject?", "url": "https://substack.com/@slatesignal/note/c-381788109"},
      {"id": "note-381789169", "title": "Not sure what your strengths are?", "description": "Look at what people ask you to help with. Think of 3 recent requests. What did each person need you to explain, fix or organize? Look for a skill that appears in more than one example.", "url": "https://substack.com/@slatesignal/note/c-381789169"},
      {"id": "note-381789116", "title": "Content style is one of the most underrated parts of a brand.", "description": "Understanding how you naturally communicate can help you market your business with more ease, less trial and error, and less pressure to do everything.", "url": "https://substack.com/@slatesignal/note/c-381789116", "cover": "https://substack-post-media.s3.amazonaws.com/public/images/960625d4-c5c3-4a4f-bdaf-4f27ff21fb02_1080x1350.png"},
      {"id": "note-407927415", "title": "Apparently, one is supposed to introduce oneself on Substack.", "description": "I've already started writing, so consider this the slightly belated introduction of a woman who has never been particularly good at doing things in the prescribed order.", "url": "https://substack.com/@slatesignal/note/c-407927415"},
      {"id": "note-381789231", "title": "You didn't come this far, to only come this far.", "description": "KEEP GOING!!! You got this!", "url": "https://substack.com/@slatesignal/note/c-381789231", "cover": "https://substack-post-media.s3.amazonaws.com/public/images/d0654d44-0f2f-418f-a783-85d9b03fee23_1122x1402.png"},
      {"id": "note-405442907", "title": "I am a Forensic Brand Strategist and founder of Slate & Signal.", "description": "I design incredible brands because they are an extension of my incredible clients. Research into every aspect of a brand is what makes my brand designs strategically sound.", "url": "https://substack.com/@slatesignal/note/c-405442907"},
      {"id": "note-381788421", "title": "How can you use your work experience to start a business?", "description": "List the problems you have solved, the people you have helped and the work you know how to do well. Use those examples to describe a service someone could hire you for.", "url": "https://substack.com/@slatesignal/note/c-381788421"},
      {"id": "note-381786523", "title": "If you’re good at several things, and people ask you for help with all of them, how do you choose which one to build a business around?", "description": "You don’t have to pick just one skill but before you turn any of them into paid work, think about what you would actually want to spend your days doing.", "url": "https://substack.com/@slatesignal/note/c-381786523"},
      {"id": "note-381787363", "title": "There are corners of the internet where millions of people watch someone quietly repair old boots, press flowers, or record rain falling on pavement.", "description": "What seems narrow or odd to one person becomes fascinating to someone else. Being distinct is quietly underrated. You do not need to perform or pretend to be someone else.", "url": "https://substack.com/@slatesignal/note/c-381787363", "cover": "https://substack-post-media.s3.amazonaws.com/public/images/bd6d48e8-2956-4852-9bf7-a50fa60a1290_540x960.jpeg"},
      {"id": "note-381786913", "title": "Anyone else grow up with notes on the bathroom mirror?", "description": "I sure hope so, they are treasured memories and can serve as an amazing foundation for personal growth! So go forth and spread! (Respectfully)", "url": "https://substack.com/@slatesignal/note/c-381786913", "cover": "https://substack-post-media.s3.amazonaws.com/public/images/c602683f-d621-43f3-878b-165107d71054_1122x1402.png"},
      {"id": "note-381788382", "title": "Two people can both be thoughtful, helpful and good at explaining things.", "description": "That doesn’t mean their brands should look or sound the same. Meet Morgan and Jamie. They’re made-up examples, but the difference is easy to see: one helps founders organize their businesses.", "url": "https://substack.com/@slatesignal/note/c-381788382", "cover": "https://substack-post-media.s3.amazonaws.com/public/images/8a101906-5765-475a-926d-b3452f3aa159_1080x1350.png"},
      {"id": "note-381786567", "title": "Ever read something you wrote for your business and think, “I would never say that out loud?” The chameleon effect is real!", "description": "With all the influencer uptalk and AI marketing speak, it can be hard to put things into words that are truly you. These before-and-after examples show how much clearer your words can be when you say who you help and what you help them do.", "url": "https://substack.com/@slatesignal/note/c-381786567", "cover": "https://substack-post-media.s3.amazonaws.com/public/images/b3766dad-2af8-4ced-998d-f2b6daff88f0_1080x1350.png"},
      {"id": "note-403462547", "title": "Does anyone else out there feel grateful and all, but also just want to stand in the middle of a room and scream cry “THIS S#!% IS HARD!!!” Just me?", "description": "Does anyone else out there feel grateful and all, but also just want to stand in the middle of a room and scream cry “THIS S#!% IS HARD!!!” Just me?", "url": "https://substack.com/@slatesignal/note/c-403462547", "cover": "https://substack-post-media.s3.amazonaws.com/public/images/3255fd01-8275-47da-9b60-2aeed9f72e65_250x250.gif"},
      {"id": "note-381789385", "title": "You might love teaching, design, writing and solving complicated problems.", "description": "That doesn't automatically mean you need four businesses and four Instagram accounts to maintain. Start with what you want to offer. Then look at how your experience supports it.", "url": "https://substack.com/@slatesignal/note/c-381789385", "cover": "https://substack-post-media.s3.amazonaws.com/public/images/800c42f2-08d6-4363-bb77-f83d017d9d3d_540x960.jpeg"}
    ]
  },
  {
    id: "editions", title: "Portfolios", detail: "Case study & sample dossiers", layout: "edition",
    action: "Open the dossier", items: [
      { id: "harrow", title: "Harrow & Vane", description: "A concept case study from RC Bespoke.",
        status: "Concept case study", cover: "assets/portfolio-harrow-and-vane.jpg", action: "Open the case study", url: "assets/harrow-and-vane.pdf" },
      { id: "report-sample", title: "The Signal Report", description: "A public sample of the Slate & Signal brand dossier.",
        status: "Sample report", cover: "assets/portfolio-signal-report.jpg", url: "https://slateandsignal.studio/sample/report/" },
      { id: "jordan-report", title: "The Signal Report: Jordan Lane", description: "A second public sample of the Slate & Signal Signal Report.",
        status: "Sample report", cover: "assets/portfolio-jordan-report.jpg", url: "https://slateandsignal.studio/sample/jordan-lane/" },
      { id: "silk-weather", title: "Silk Weather", description: "Brand identity by RC Bespoke.",
        status: "RC Bespoke", cover: "assets/portfolio-silk-weather.jpg", action: "Open the portfolio", url: "assets/silk-weather.pdf" }
    ]
  },
  {
    id: "radio", title: "Radio", detail: "Podcast episodes", layout: "record",
    action: "Listen on Substack", direct: true, items: [
      { id: "professionalism", title: "Why Fake Professionalism Kills Your Business",
        description: "The companion discussion to The Primary Brand Archetype.", status: "23 min",
        cover: "assets/podcast-professional.jpg", url: "https://slateandsignal.substack.com/p/why-fake-professionalism-kills-your-business" },
      { id: "attention", title: "The Math Behind Human Attention",
        description: "The companion discussion to The Blind Spot Analysis.", status: "19 min",
        cover: "assets/podcast-attention.jpg", url: "https://slateandsignal.substack.com/p/the-math-behind-human-attention" },
      {"id": "invisible-labor", "title": "Turning Invisible Labor Into Commercial Value", "status": "17 min", "description": "The companion discussion to What I See in Other People.", "cover": "assets/slate-signal-podcast.jpg", "url": "https://slateandsignal.substack.com/p/turning-invisible-labor-into-commercial"},
      {"id": "capability-trap", "title": "Escaping the Capability Trap", "status": "20 min", "description": "The companion discussion to A Peek Behind the Ampersand.", "cover": "assets/slate-signal-podcast.jpg", "url": "https://slateandsignal.substack.com/p/escaping-the-capability-trap"},
      {"id": "hidden-strengths", "title": "Build Your Brand on Hidden Strengths", "status": "18 min", "description": "The companion discussion to The Personal Branding Problem.", "cover": "assets/slate-signal-podcast.jpg", "url": "https://slateandsignal.substack.com/p/build-your-brand-on-hidden-strengths"},
      {"id": "archive-219204033", "title": "Traditional Branding Agency Alternatives for High-Ticket Founders", "cover": "assets/archive-219204033.jpg", "url": "https://slateandsignal.substack.com/p/traditional-branding-agency-alternatives"},
      {"id": "archive-219203970", "title": "The Best Personal Brand Discovery Services for Founders", "cover": "assets/archive-219203970.jpg", "url": "https://slateandsignal.substack.com/p/the-best-personal-brand-discovery"},
      {"id": "archive-219196969", "title": "Traditional Branding Agency vs. Brand Signal Extraction", "cover": "assets/archive-219196969.jpg", "url": "https://slateandsignal.substack.com/p/traditional-branding-agency-vs-brand"},
      {"id": "archive-219052486", "title": "The Physics of Founder Authority", "cover": "assets/archive-219052486.jpg", "url": "https://slateandsignal.substack.com/p/the-physics-of-founder-authority"}
    ]
  },
  {
    id: "services", title: "Services", detail: "Work with Slate & Signal", layout: "edition",
    action: "See the service", items: [
      { id: "profile", title: "The Signal Profile", description: "An individualized starting point for your brand direction.",
        cover: "assets/signal-profile-stripe.jpg", url: "https://slateandsignal.studio/profile/" },
      { id: "report", title: "The Signal Report", description: "A research-based dossier that defines your brand and its direction.",
        cover: "assets/signal-report-stripe.jpg", url: "https://slateandsignal.studio/report/" },
      { id: "style", title: "Content Style", description: "A free analysis of how you naturally communicate.",
        url: "https://slateandsignal.studio/content-style/" }
    ]
  }
];
