const books = [
  {
    id: 1,
    title: "أموال الموتي",
    author: "Author :  Ahmed Khaled Tawfik",
    category: "Science Fiction",
    price: "10$",
    description:
      "A sci-fi novel that explores in mysterious link between money and dead in a world where science meets the supernatural",
    image: "WhatsApp Image 2025-05-03 at 3.51.20 PM.jpeg",
    rating: 0,
    pdfUrl:
      "أموال الموتى ( رواية ) - رواية - جوزيف سميث فليتشر - مكتبة شغف.pdf",
  },
  {
    id: 2,
    title: "مغامرات قارض كتب",
    author: " Author : Sherif Sami",
    category: "Adventure",
    price: "15$",
    description:
      "A brave little mouse embarks on thrilling adventures inside a mysterious library to save his world.",
    image: "WhatsApp Image 2025-05-03 at 3.38.30 PM.jpeg",
    rating: 0,
    pdfUrl: "sa7eralkutub_4194.pdf",
  },
  {
    id: 3,
    title: "The Hobbit",
    author: "Author : J. R. R. Tolkien",
    category: "Fantasy",
    price: "40$",
    description:
      "A thrilling journey of the hobbit Bilbo Baggins as he discovers courage and adventure in a world of dragons, dwarves, and magic.",
    image: "WhatsApp Image 2025-05-03 at 4.11.18 PM.jpeg",
    rating: 0,
    pdfUrl: "الهوبيت أو ذهابا وعودة_94778_Foulabook.com_.pdf",
  },
  {
    id: 4,
    title: "دراما الصلب",
    author: "Author : Abdel Rahman El-Sharkawy",
    category: "Drama",
    price: "12$",
    description:
      "A dramatic exploration of the crucifixion, symbolizing sacrifice, resistance, and the human spirit's struggle.",
    image: "WhatsApp Image 2025-05-03 at 3.03.18 PM.jpeg",
    rating: 0,
    pdfUrl: "دراما الصلب - الجزء الأول - الأنبا مكاريوس أسقف عام المنيا.pdf",
  },
  {
    id: 5,
    title: "لأني أحبك",
    author: "Author : Guillaume Musso",
    category: "Romance",
    price: "17$",
    description:
      "A touching story of love, loss, and redemption that brings two broken hearts back together in the most unexpected way.",
    image: "WhatsApp Image 2025-05-03 at 2.46.05 PM.jpeg",
    rating: 0,
    pdfUrl: "Noor-Book.com  لأنى أحبك.pdf",
  },
  {
    id: 6,
    title: "كارمن مولا الوحش",
    author: "Author : Ahmed Khaled Tawfik",
    category: "Adventure",
    price: "33$",
    description:
      "An exciting tale of mysterious beasts and bold exploration that tests the limits of fear and curiosity.",
    image: "WhatsApp Image 2025-05-02 at 10.03.36 PM.jpeg",
    rating: 0,
    pdfUrl: "219.pdf",
  },
  {
    id: 7,
    title: "منزل التعويذه",
    author: "Author : Hassan Elgendy",
    category: " Horro",
    price: "19$",
    description:
      "A terrifying descent into a haunted house where ancient spells unleash horrors beyond imagination.",
    image: "WhatsApp Image 2025-05-02 at 9.51.55 PM.jpeg",
    rating: 0,
    pdfUrl: "رواية منزل التعويذة PDF - مروى جوهر.pdf",
  },
  {
    id: 8,
    title: "أرض زيكولا 3",
    author: "Author : Amr Abdel Hamid",
    category: "Drama",
    price: "43$",
    description:
      "The third journey into the world of Zykkola, where emotions are currency and wisdom is the key to survival.",
    image: "WhatsApp Image 2025-05-02 at 9.12.26 PM.jpeg",
    rating: 0,
    pdfUrl: "وادي الذئاب المنسية - أرض زيكولا 3_84465_Foulabook.com_.pdf",
  },
  {
    id: 9,
    title: "فن الامبالاه",
    author: "Author : Mark Manson",
    category: "Self-Development / Personal Growth",
    price: "7$",
    description:
      "A brutally honest guide to living a better life by caring less about what doesn’t truly matter.",
    image: "WhatsApp Image 2025-05-02 at 8.15.07 PM.jpeg",
    rating: 0,
    pdfUrl: "468onwaKnXMabZfs.pdf",
  },
  {
    id: 10,
    title: "دماء علي سجاده حمراء",
    author: "Author : Islam Gamal",
    category: "Crime / Detective Fiction",
    price: "81$",
    description:
      "A gripping detective story unraveling dark secrets behind a murder scene soaked in blood and mystery.",
    image: "WhatsApp Image 2025-05-02 at 8.15.52 PM.jpeg",
    rating: 0,
    pdfUrl: "800_copy.pdf",
  },
  {
    id: 11,
    title: "أنتيخريستوس",
    author: "Author : Ahmed Khaled Mostapha",
    category: "Fantasy",
    price: "12$",
    description:
      "A magical journey through ancient realms where destiny, power, and hidden truths collide in epic battles.",
    image: "WhatsApp Image 2025-05-03 at 4.11.18 PM (1).jpeg",
    rating: 0,
    pdfUrl: "أنتيخريستوس_51909_Foulabook.com_.pdf",
  },
  {
    id: 12,
    title: "أنا كارنينا",
    author: "Author : Leo Tolstoy",
    category: "Literary Fiction",
    price: "4$",
    description:
      "A tragic tale of love, betrayal, and societal pressure, following the passionate yet doomed life of Anna Karenina.",
    image: "WhatsApp Image 2025-05-02 at 8.11.21 PM.jpeg",
    rating: 0,
    pdfUrl: "kotobati - رواية آنا كارينينا 1.pdf",
  },
  {
    id: 13,
    title: "Game Of Thrones",
    author: "Author : George R. R. Martin",
    category: " Fantasy",
    price: "50$",
    description:
      "A sweeping epic of power, betrayal, and war where noble houses clash for the Iron Throne in a brutal, magical world.",
    image: "WhatsApp Image 2025-05-03 at 4.11.01 PM.jpeg",
    rating: 0,
    pdfUrl: "Noor-Book.com  لعبة العروش أغنية الجليد والنار 1.pdf",
  },
  {
    id: 14,
    title: "One Punshe Man",
    author: "Author : ONE",
    category: "Manga / Action / Comedy",
    price: "11$",
    description:
      "A hilarious and action-packed story of a hero so powerful he defeats any enemy with a single punch—and is bored because of it.",
    image: "WhatsApp Image 2025-05-02 at 8.14.23 PM (1).jpeg",
    rating: 0,
    pdfUrl: "book5.pdf",
  },
  {
    id: 15,
    title: "ملائكه و شياطين",
    author: "Author : Dan Brown",
    category: "Adventure / Thriller",
    price: "17$",
    description:
      "A fast-paced chase through secret societies and ancient symbols as a symbologist races to stop a deadly conspiracy.",
    image: "WhatsApp Image 2025-05-02 at 10.03.37 PM.jpeg",
    rating: 0,
    pdfUrl: "ملائكة وشياطين - رواية - دان براون - مكتبة شغف.pdf",
  },
  {
    id: 16,
    title: "Hunter X Hunter",
    author: "Author : Yoshihiro Togashi",
    category: "Manga / Adventure / Fantasy",
    price: "30$",
    description:
      "A thrilling adventure following young Gon Freecss as he becomes a Hunter and searches for his missing father, uncovering dangerous trials and powerful foes along the way.",
    image: "WhatsApp Image 2025-05-02 at 10.10.55 PM.jpeg",
    rating: 0,
    pdfUrl: "book5.pdf",
  },
  {
    id: 17,
    title: "البؤساء",
    author: "Author : Victor Hugo",
    category: "Literary Fiction",
    price: "10$",
    description:
      "A deeply moving story of redemption, justice, and human resilience in the face of poverty and social injustice in 19th-century France.",
    image: "WhatsApp Image 2025-05-02 at 8.11.21 PM (1).jpeg",
    rating: 0,
    pdfUrl: "kotobati - رواية البؤساء الجزء الأول.pdf",
  },
  {
    id: 18,
    title: "ظل الريح",
    author: "Author : Carlos Ruiz Zafón",
    category: "Literary Fiction / Mystery",
    price: "17$",
    description:
      "A haunting literary mystery about a young boy who discovers a forgotten book that leads him into a web of secrets, love, and revenge in post-war Barcelona.",
    image: "WhatsApp Image 2025-05-02 at 8.11.21 PM (2).jpeg",
    rating: 0,
    pdfUrl: "kotobati - رواية ظل الريح.pdf",
  },
  {
    id: 19,
    title: "الليالي البيضاء",
    author: "Author : Fyodor Dostoevsky",
    category: " Literary Fiction",
    price: "1$",
    description:
      "A poetic and melancholic tale of a lonely dreamer who experiences a fleeting love during four magical nights in St. Petersburg.",
    image: "WhatsApp Image 2025-05-02 at 8.11.21 PM (3).jpeg",
    rating: 0,
    pdfUrl: "kotobati - رواية الليالي البيضاء.pdf",
  },
  {
    id: 20,
    title: "مزرعة الحيوان",
    author: "Author : George Orwell",
    category: "Literary Fiction",
    price: "2$",
    description:
      "A powerful allegory critiquing totalitarian regimes, depicting animals overthrowing their human oppressors, only to face corruption under their own leadership.",
    image: "WhatsApp Image 2025-05-03 at 10.11.29 PM.jpeg",
    rating: 0,
    pdfUrl: "kotobati - رواية مزرعة الحيوانات.pdf",
  },
  {
    id: 21,
    title: "George Orwell",
    author: "Author : George Orwell",
    category: "Literary Fiction",
    price: "3$",
    description:
      "A chilling exploration of a totalitarian future where the government, led by Big Brother, watches every move, erasing truth and freedom.",
    image: "WhatsApp Image 2025-05-03 at 10.11.30 PM.jpeg",
    rating: 0,
    pdfUrl: "kotobati - رواية 1984.pdf",
  },
  {
    id: 22,
    title: "mashel",
    author: "Author : Hajime Kōmoto",
    category: "Manga / Action / Comedy / Fantasy",
    price: "7$",
    description:
      "In a magical world, a boy with no magic relies on his incredible strength to survive a wizarding academy and challenge the system.",
    image: "WhatsApp Image 2025-05-03 at 10.21.24 PM.jpeg",
    rating: 0,
    pdfUrl: "book5.pdf",
  },
  {
    id: 23,
    title: "Detective Conan",
    author: "Author : Gosho Aoyama",
    category: " Manga / Detective / Mystery",
    price: "9$",
    description:
      "A brilliant teenage detective trapped in a child’s body solves complex crimes while secretly searching for the criminals who changed his fate.",
    image: "WhatsApp Image 2025-05-03 at 10.21.24 PM (1).jpeg",
    rating: 0,
    pdfUrl: "book5.pdf",
  },
  {
    id: 24,
    title: "هايكيو",
    author: "Author : Haruichi Furudate",
    category: "Sports Manga",
    price: "15$",
    description:
      "A high-energy journey of teamwork, rivalry, and passion as a young volleyball enthusiast strives to become a champion despite the odds.",
    image: "WhatsApp Image 2025-05-03 at 10.21.24 PM (2).jpeg",
    rating: 0,
    pdfUrl: "book5.pdf",
  },
  {
    id: 25,
    title: "تاجر البندقيه",
    author: "Author : William Shakespeare",
    category: "Literary Fiction / Drama / Manga",
    price: "16$",
    description:
      "A classic tale blending love, justice, and revenge, as a merchant’s fate hangs on a deadly bond with a vengeful moneylender.",
    image: "WhatsApp Image 2025-05-03 at 10.21.25 PM.jpeg",
    rating: 0,
    pdfUrl: "book5.pdf",
  },
  {
    id: 26,
    title: "Naruto",
    author: "Author : Masashi Kishimoto",
    category: "Manga / Action / Adventure / Fantasy",
    price: "58$",
    description:
      "The epic journey of a spirited young ninja who dreams of becoming the strongest leader in his village while battling inner demons and powerful foes.",
    image: "WhatsApp Image 2025-05-03 at 10.21.25 PM (1).jpeg",
    rating: 0,
    pdfUrl: "book5.pdf",
  },
  {
    id: 27,
    title: "Demon Slayer",
    author: "Author : Koyoharu Gotouge",
    category: "Manga / Action / Dark Fantasy",
    price: "33$",
    description:
      "A gripping tale of a kind-hearted boy who joins a secret demon-hunting corps to avenge his family and save his sister from a demonic curse.",
    image: "WhatsApp Image 2025-05-03 at 10.21.26 PM.jpeg",
    rating: 0,
    pdfUrl: "book5.pdf",
  },
  {
    id: 28,
    title: "جوجستو كايسن",
    author: "Author : Gege Akutami",
    category: "Manga / Action / Supernatural / Dark Fantasy",
    price: "70$",
    description:
      "A high school student becomes host to a powerful curse and joins a secret organization to battle deadly spirits threatening humanity.",
    image: "WhatsApp Image 2025-05-03 at 10.21.26 PM (1).jpeg",
    rating: 0,
    pdfUrl: "book5.pdf",
  },
  {
    id: 29,
    title: "Attack On Titan",
    author: "Author : Hajime Isayama",
    category: "Manga / Action / Dark Fantasy / Post-Apocalyptic",
    price: "100$",
    description:
      "In a world besieged by giant man-eating Titans, a group of brave soldiers fights for survival, freedom, and the truth behind the walls.",
    image: "WhatsApp Image 2025-05-03 at 10.21.27 PM.jpeg",
    rating: 0,
    pdfUrl: "book5.pdf",
  },
  {
    id: 30,
    title: "بيرسيك",
    author: "Author : Kentaro Miura",
    category: "Manga / Dark Fantasy / Action",
    price: "14$",
    description:
      "A brutal and haunting saga of a lone swordsman battling demons, destiny, and his own inner darkness in a violent medieval world.",
    image: "WhatsApp Image 2025-05-03 at 10.21.27 PM (1).jpeg",
    rating: 0,
    pdfUrl: "book5.pdf",
  },
  {
    id: 31,
    title: "صدام لملوك",
    author: "Author : George R. R. Martin",
    category: "Fantasy / Epic Fiction",
    price: "48$",
    description:
      "The battle for the Iron Throne intensifies as noble houses clash, alliances shift, and kingdoms burn in a game of power and betrayal.",
    image: "WhatsApp Image 2025-05-04 at 1.20.12 PM.jpeg",
    rating: 0,
    pdfUrl: "صدام الملوك 1 - أغنية الجليد والنار 2_63084_Foulabook.com_.pdf",
  },
  {
    id: 32,
    title: "ايكادولي",
    author: "Author : Hanan Lahziq",
    category: "Romance / Drama",
    price: "7$",
    description:
      "A heartfelt story of love, sacrifice, and emotional growth as a girl faces life’s challenges and discovers her inner strength.",
    image: "WhatsApp Image 2025-05-04 at 1.20.12 PM (1).jpeg",
    rating: 0,
    pdfUrl: "مملكة_البلاغة_1_ايكادولي__حنان_لاشين.pdf",
  },
  {
    id: 33,
    title: "أوبال",
    author: "Author : Hanan Lahziq",
    category: "Romance / Drama / Young Adult",
    price: "3$",
    description:
      "An emotional journey of love and healing, where deep connections and personal struggles shape a story full of passion and pain.",
    image: "WhatsApp Image 2025-05-04 at 1.20.12 PM (2).jpeg",
    rating: 0,
    pdfUrl: "مملكة_البلاغة_2_اوبال_حنان_لاشين.pdf",
  },
  {
    id: 34,
    title: "كويكول",
    author: "Author : Hanan Lahziq",
    category: "Drama / Psychological Fiction",
    price: "14$",
    description:
      "A deep, introspective tale exploring the complexity of the human mind, emotional scars, and the silent battles within.",
    image: "WhatsApp Image 2025-05-04 at 1.20.12 PM (3).jpeg",
    rating: 0,
    pdfUrl: "مملكة_البلاغة_4_كويكول_حنان_لاشين.pdf",
  },
  {
    id: 35,
    title: "أمواج أكما",
    author: "Author : Hanan Lahziq",
    category: "Fantasy / Drama",
    price: "19$",
    description:
      "A mystical tale blending emotion and imagination as characters journey through magical waves, facing inner conflicts and hidden truths.",
    image: "WhatsApp Image 2025-05-04 at 1.20.12 PM (4).jpeg",
    rating: 0,
    pdfUrl: "قواعد_جارتين_3___امواج_اكما.pdf",
  },
  {
    id: 36,
    title: "صاحب ثنائية أرض زيكولا",
    author: "Author : Amr Abdel Hamid",
    category: "Fantasy / Adventure",
    price: "38$",
    description:
      "An imaginative saga set in a land where emotions are currency, following a young man's struggle to survive and uncover his destiny.",
    image: "WhatsApp Image 2025-05-04 at 1.20.12 PM (5).jpeg",
    rating: 0,
    pdfUrl: "قواعد_جارتين_ل_عمرو_عبد_الحميد.pdf",
  },
  {
    id: 37,
    title: "دقات الشامو",
    author: "Author : Amr Abdel Hamid",
    category: "Fantasy / Adventure",
    price: "15$",
    description:
      "The thrilling continuation of Zykkola’s tale, where secrets deepen and the hero faces greater challenges in a land ruled by logic, not emotion.",
    image: "WhatsApp Image 2025-05-04 at 1.20.13 PM.jpeg",
    rating: 0,
    pdfUrl: "قواعد_جارتين_2___دقات_الشامو.pdf",
  },
  {
    id: 38,
    title: "Harry Potter and Secret Room",
    author: "Author : J.K. Rowling",
    category: "Fantasy / Young Adult",
    price: "58$",
    description:
      "Harry returns to Hogwarts and uncovers a dark mystery hidden within the Chamber of Secrets, threatening the lives of students and the school itself.",
    image: "WhatsApp Image 2025-05-04 at 1.20.13 PM (1).jpeg",
    rating: 0,
    pdfUrl: "هاري_بوتر_وحجرة_الأسرار.pdf",
  },
  {
    id: 39,
    title: "سيد الخواتم عودة الملك",
    author: "Author : J.R.R. Tolkien",
    category: " Fantasy / Epic Adventure",
    price: "20$",
    description:
      "In the climactic conclusion of the epic saga, kingdoms unite as Frodo nears Mount Doom and Aragorn rises to claim his destiny as king.",
    image: "WhatsApp Image 2025-05-04 at 1.20.13 PM (2).jpeg",
    rating: 0,
    pdfUrl: "سيد_الخواتم_ج3_عودة_الملك_جيه_آر_آر_تولكين.pdf",
  },
  {
    id: 40,
    title: "قوة عقلك الباطن",
    author: "Author : Joseph Murphy",
    category: "Self-Development / Psychology",
    price: "9$",
    description:
      "A powerful guide to unlocking the hidden potential of your subconscious mind to achieve success, healing, and personal transformation.",
    image: "WhatsApp Image 2025-05-04 at 2.28.30 PM (1).jpeg",
    rating: 0,
    pdfUrl: "قوة عقلك الباطن_96876_Foulabook.com_.pdf",
  },
  {
    id: 41,
    title: "التغير للافضل",
    author: "Author : M. A. Wahba",
    category: " Self-Development / Motivation",
    price: "6$",
    description:
      "An inspiring roadmap that empowers readers to break negative habits, embrace growth, and create lasting positive change in their lives.",
    image: "WhatsApp Image 2025-05-04 at 2.28.31 PM.jpeg",
    rating: 0,
    pdfUrl: "كتاب التغيير للأفضل PDF - فريق أخضر.pdf",
  },
  {
    id: 42,
    title: "اجعل الايجابيه سجيه",
    author: "Author : Ibrahim El-Feki",
    category: "Self-Development / Positive Thinking",
    price: "7$",
    description:
      "A motivational guide that teaches how to adopt positivity as a natural habit and transform challenges into opportunities for growth.",
    image: "WhatsApp Image 2025-05-04 at 2.28.31 PM (1).jpeg",
    rating: 0,
    pdfUrl: "Noor-Book.com  إجعل الإيجابية سجية.pdf",
  },
  {
    id: 43,
    title: "تطوير الذات وبناء المستقبل",
    author: "Author : Ibrahim El-Feki",
    category: "Self-Development / Personal Growth",
    price: "1$",
    description:
      "A practical and inspiring book that helps you discover your strengths, set meaningful goals, and shape a successful future.",
    image: "WhatsApp Image 2025-05-04 at 2.28.31 PM (2).jpeg",
    rating: 0,
    pdfUrl: "Noor-Book.com  تطوير و تنمية الذات 3 .pdf",
  },
  {
    id: 44,
    title: "تطوير الذات ومهارات الحياه",
    author: "Author : Ibrahim El-Feki",
    category: "Self-Development / Life Skills",
    price: "17$",
    description:
      "A comprehensive guide to mastering essential life skills and building a confident, goal-driven personality for personal and professional success.",
    image: "WhatsApp Image 2025-05-04 at 2.28.32 PM.jpeg",
    rating: 0,
    pdfUrl: "Noor-Book.com  تطوير الذات ومهارات الحياة.pdf",
  },
  {
    id: 45,
    title: "ابق قويا",
    author: "Author : Demi Lovato",
    category: "Self-Development / Inspirational",
    price: "3$",
    description:
      "A heartfelt collection of 365 daily reflections offering strength, hope, and encouragement drawn from personal experiences and growth.",
    image: "WhatsApp Image 2025-05-04 at 2.28.32 PM (1).jpeg",
    rating: 0,
    pdfUrl: "ابق قوياً 365 يوماً في السنة_71219_Foulabook.com_.pdf",
  },
  {
    id: 46,
    title: "ادارة تطوير الذات",
    author: "Author : Ibrahim El-Feki",
    category: "Self-Development / Personal Management",
    price: "8$",
    description:
      "A strategic guide that helps you take control of your personal growth, manage your time, and develop a clear path toward self-improvement.",
    image: "WhatsApp Image 2025-05-04 at 2.28.32 PM (2).jpeg",
    rating: 0,
    pdfUrl: "Noor-Book.com  تطوير الذات 3 .pdf",
  },
  {
    id: 47,
    title: "نظرية الفستق",
    author: "Author : Fahd Al-Asmari (Fahd Amer Al-Ahmadi)",
    category: "Self-Development / Thought & Reflection",
    price: "48$",
    description:
      "An engaging collection of thought-provoking essays that challenge your mindset, encourage self-awareness, and inspire a better understanding of life.",
    image: "WhatsApp Image 2025-05-04 at 2.28.32 PM (3).jpeg",
    rating: 0,
    pdfUrl: "Noor-Book.com  نظرية الفستق.pdf",
  },
  {
    id: 48,
    title: "الضحيه الاخيره",
    author: "Author  Tess Gerritsen",
    category: "Crime / Mystery Fiction",
    price: "12$",
    description:
      "A chilling crime thriller where investigators race against time to uncover the truth behind a final, haunting murder.",
    image: "WhatsApp Image 2025-05-04 at 2.53.07 PM.jpeg",
    rating: 0,
    pdfUrl: "الضحيـة_Foulabook.com_.pdf",
  },
  {
    id: 49,
    title: "كلب ال باسكرفيل",
    author: "Author : Sir Arthur Conan Doyle",
    category: "Crime / Detective Fiction",
    price: "26$",
    description:
      "A classic Sherlock Holmes mystery where the great detective investigates the eerie case of a legendary, ghostly hound linked to a family curse.",
    image: "WhatsApp Image 2025-05-04 at 2.53.08 PM.jpeg",
    rating: 0,
    pdfUrl: "كلب عائلة باسكرفيل_93586_Foulabook.com_.pdf",
  },
  {
    id: 50,
    title: "الساحر المجنون",
    author: "Author : Michael Moorcock",
    category: "Crime / Fantasy",
    price: "7$",
    description:
      "A thrilling blend of fantasy and crime where the protagonist embarks on a dark journey through chaotic realms, facing madness and ancient forces.",
    image: "WhatsApp Image 2025-05-04 at 2.53.08 PM (3).jpeg",
    rating: 0,
    pdfUrl: "الساحر المجنون_Foulabook.com_.pdf",
  },
  {
    id: 51,
    title: "أرسل لوبين يواجه شيرلوك هولمز",
    author: "Author : Maurice Leblanc",
    category: "Crime / Detective Fiction",
    price: "11$",
    description:
      "The iconic cat-and-mouse game between the master thief Arsène Lupin and the brilliant detective Sherlock Holmes, where wit and strategy clash in an epic rivalry.",
    image: "WhatsApp Image 2025-05-04 at 2.53.08 PM (2).jpeg",
    rating: 0,
    pdfUrl: "Noor-Book.com  أرسين لوبين مقابل هيرلوك شولمز 2 .pdf",
  },
  {
    id: 52,
    title: "المهمه صفر",
    author: "Author : Mahmoud Salem",
    category: "Crime / Detective Fiction",
    price: "21$",
    description:
      "An action-packed mission led by the Egyptian detective “Ragol Al Mostaheel,” where danger, espionage, and suspense collide in Operation Zero.",
    image: "WhatsApp Image 2025-05-04 at 2.53.09 PM.jpeg",
    rating: 0,
    pdfUrl: "Noor-Book.com  المهمة.pdf",
  },
  {
    id: 53,
    title: "ما لا نبوح به",
    author: "Author : Ahlam Mosteghanemi",
    category: "Romance",
    price: "67$",
    description:
      "A poetic and emotional exploration of love, silence, and the hidden feelings that words often fail to express.",
    image: "WhatsApp Image 2025-05-04 at 3.10.37 PM.jpeg",
    rating: 0,
    pdfUrl: "ما لا نبوح به_46369_Foulabook.com_.pdf",
  },
  {
    id: 54,
    title: "في قلبي انثي عبريه",
    author: "Author : Khawla Hamdi",
    category: "Romance",
    price: "14$",
    description:
      "A powerful love story that bridges faith, identity, and emotional conflict between a Muslim man and a Jewish woman.",
    image: "WhatsApp Image 2025-05-04 at 3.10.37 PM (1).jpeg",
    rating: 0,
    pdfUrl: "bhgf556.pdf",
  },
  {
    id: 55,
    title: "أنتي لي",
    author: "Author : Mona Al-Rashed",
    category: "Romance",
    price: "55$",
    description:
      "Known for her emotionally rich storytelling, Muneera crafts heartfelt tales of love, sacrifice, and the complexities of relationships in Arab culture.",
    image: "WhatsApp Image 2025-05-04 at 3.10.37 PM (2).jpeg",
    rating: 0,
    pdfUrl: "kotobati - رواية انت لي الجزء الأول.pdf",
  },
  {
    id: 56,
    title: "جريمة حب",
    author: "Author : Magda Mostafa",
    category: "Romance",
    price: "18$",
    description:
      "A heartfelt romantic story filled with emotional tension, where love is tested by secrets, pain, and the struggle to forgive.",
    image: "WhatsApp Image 2025-05-04 at 3.10.37 PM (3).jpeg",
    rating: 0,
    pdfUrl: "Noor-Book.com  جريمة حب.pdf",
  },
  {
    id: 57,
    title: "قواعد العشق الاربعون",
    author: "Author : Elif Shafak",
    category: " Romance / Historical Fiction",
    price: "17$",
    description:
      "A beautiful tale blending love and spirituality, exploring the journey of a woman who discovers the transformative power of love through the teachings of the famous mystic Rumi.",
    image: "WhatsApp Image 2025-05-04 at 3.10.37 PM (4).jpeg",
    rating: 0,
    pdfUrl: "kotobati - رواية قواعد العشق الأربعون.pdf",
  },
  {
    id: 58,
    title: "لانها استثناء",
    author: "Author : Nihad Sirees ",
    category: "Romance / Drama",
    price: "44$",
    description:
      "A moving exploration of love, loss, and the complexities of relationships, focusing on the deep emotional challenges faced by the characters in times of separation.",
    image: "WhatsApp Image 2025-05-04 at 3.10.37 PM (5).jpeg",
    rating: 0,
    pdfUrl: "Noor-Book.com  لأنها استثناء.pdf",
  },
  {
    id: 59,
    title: "لقاء في الغربه",
    author: "Author : Hanan Al-Shaykh ",
    category: "Romance / Drama",
    price: "9$",
    description:
      "A heartfelt and emotional journey of love, cultural identity, and self-discovery, where two souls meet in the midst of a foreign land, overcoming challenges to find connection.",
    image: "WhatsApp Image 2025-05-04 at 3.10.38 PM.jpeg",
    rating: 0,
    pdfUrl: "رواية لقاء الغرباء PDF - آن هامبسون.pdf",
  },
  {
    id: 60,
    title: "بقربك تشفي اهاتي",
    author: "Author : Ahlam Mosteghanem",
    category: "Romance",
    price: "73$",
    description:
      "A passionate story of love and healing, where the protagonist seeks solace and emotional recovery through a profound and transformative relationship.",
    image: "WhatsApp Image 2025-05-04 at 3.10.35 PM.jpeg",
    rating: 0,
    pdfUrl: "Noor-Book.com  بقربك تشفى اهاتي.pdf",
  },
  {
    id: 61,
    title: "صاحب الظل الطويل",
    author: "Author : Jean Webster",
    category: "Drama / Coming-of-Age",
    price: "17$",
    description:
      "A touching tale of an orphan's emotional growth, her journey through life, and the powerful bond she forms with an unseen benefactor who shapes her future..",
    image: "WhatsApp Image 2025-05-04 at 3.37.25 PM.jpeg",
    rating: 0,
    pdfUrl: "صاحب الظل الطويل_85343_Foulabook.com_.pdf",
  },
  {
    id: 62,
    title: "داو",
    author: "Author : Shukri M. Daoud",
    category: "Drama",
    price: "23$",
    description:
      "A deep and reflective exploration of personal struggles, societal issues, and the complexities of human emotions, weaving a powerful narrative of change and resilience.",
    image: "WhatsApp Image 2025-05-04 at 3.37.26 PM.jpeg",
    rating: 0,
    pdfUrl: "داو_18990_Foulabook.com_.pdf",
  },
  {
    id: 63,
    title: "أرض زيكولا 2",
    author: "Author : Amr Abdel Hamid",
    category: "Drama / Fantasy",
    price: "77$",
    description:
      "The thrilling continuation of the story set in the mystical land of Zykkola, where characters face more complex challenges, testing their courage, intellect, and survival instincts.",
    image: "WhatsApp Image 2025-05-04 at 3.37.26 PM (1).jpeg",
    rating: 0,
    pdfUrl: "أماريتا_92102_Foulabook.com_.pdf",
  },
  {
    id: 64,
    title: "أشجار لاتظلل العاشقين",
    author: "Author : Ibrahim Abdel Meguid",
    category: "Drama / Romance",
    price: "12$",
    description:
      "A poignant and heartfelt tale of love and longing, set against a backdrop of political and personal turmoil, exploring the sacrifices lovers make for their dreams.",
    image: "WhatsApp Image 2025-05-04 at 3.37.26 PM (2).jpeg",
    rating: 0,
    pdfUrl: "رواية أشجار لا تظلل العاشقين PDF - نرمين نحمد الله.pdf",
  },
  {
    id: 65,
    title: "أحلام مريم الوديعه",
    author: "Author : Ibrahim Abdel Meguid",
    category: "Drama",
    price: "22$",
    description:
      "A deep emotional narrative exploring the complexities of memory, loss, and identity, as the protagonist reflects on a past filled with longing and unresolved emotions.",
    image: "WhatsApp Image 2025-05-04 at 3.37.26 PM (3).jpeg",
    rating: 0,
    pdfUrl: "مصرع أحلام مريم الوديعة - رواية - واسيني الأعرج - مكتبة شغف.pdf",
  },
  {
    id: 66,
    title: "ساعه من حياة امرأه",
    author: "Author : Stefan Zweig",
    category: "Drama / Psychological Fiction",
    price: "71$",
    description:
      "A  gripping exploration of a woman's emotional turmoil over the course of a single day, unraveling her inner conflict and the complex forces that shape her decisions.",
    image: "WhatsApp Image 2025-05-04 at 3.37.26 PM (4).jpeg",
    rating: 0,
    pdfUrl: "أربع وعشرون ساعة من حياة امرأة_87454_Foulabook.com_.pdf",
  },
  {
    id: 67,
    title: "بلد العميان",
    author: "Author : H.G. Wells",
    category: "Drama / Science Fiction",
    price: "56$",
    description:
      "A thought-provoking tale where a man stumbles upon a society of blind people, leading to an exploration of vision, power, and the concept of normality in human existence.",
    image: "WhatsApp Image 2025-05-04 at 3.37.26 PM (5).jpeg",
    rating: 0,
    pdfUrl: "بلد العميان_31424_Foulabook.com_.pdf",
  },
  {
    id: 68,
    title: "سيامي",
    author: "Author : Mohamed Taha",
    category: "Horror",
    price: "100$",
    description:
      "A chilling story that delves into the dark world of Siamese twins, where the bond between the two becomes a source of terror and unimaginable horror.",
    image: "WhatsApp Image 2025-05-04 at 4.01.23 PM.jpeg",
    rating: 0,
    pdfUrl: "رواية سيامي بوابات الجحيم 1 PDF - محمد عصمت.pdf",
  },
  {
    id: 69,
    title: "لعنة اليد الصغري",
    author: "Author : Ahmed Khaled Towfik",
    category: "Horror",
    price: "43$",
    description:
      "A thrilling tale filled with suspense and supernatural events, where an ancient curse linked to a small hand unleashes terror, forcing the protagonist to uncover its dark secrets.",
    image: "WhatsApp Image 2025-05-04 at 4.01.24 PM.jpeg",
    rating: 0,
    pdfUrl: "sa7eralkutub_4541.pdf",
  },
  {
    id: 70,
    title: "الجزار",
    author: "Author : Hassan Elgendy",
    category: "Horror / Thriller",
    price: "65$",
    description:
      "A dark and intense story that follows a cold-blooded killer, exploring the twisted mind behind the crimes and the chilling atmosphere that keeps readers on edge.",
    image: "WhatsApp Image 2025-05-04 at 4.01.24 PM (1).jpeg",
    rating: 0,
    pdfUrl: "الجزار_Foulabook.com_.pdf",
  },
  {
    id: 71,
    title: "زائر منتصف الليل",
    author: "Author : Hassan Elgendy",
    category: " Horror",
    price: "67$",
    description:
      "A spine-chilling tale about a mysterious midnight visitor whose arrival unravels secrets, awakens fears, and plunges the characters into a world of supernatural dread.",
    image: "WhatsApp Image 2025-05-04 at 4.01.24 PM (2).jpeg",
    rating: 0,
    pdfUrl: "sa7eralkutub_1119.pdf",
  },
  {
    id: 72,
    title: "انهم يأتون ليلا",
    author: "Author : Abdallah Ali",
    category: "Horror",
    price: "78$",
    description:
      "A terrifying narrative that unfolds in the dead of night, where unseen forces and eerie apparitions haunt the darkness, leaving fear and mystery in their wake.",
    image: "WhatsApp Image 2025-05-04 at 4.01.24 PM (3).jpeg",
    rating: 0,
    pdfUrl: "1649832517.pdf",
  },
  {
    id: 73,
    title: "ليلة ظهور القرين",
    author: "Author : Amr Youssef",
    category: "Horror",
    price: "87$",
    description:
      "A haunting tale of possession and fear, where the protagonist faces his dark double—the qareen—in a night filled with supernatural horror and psychological torment.",
    image: "WhatsApp Image 2025-05-04 at 4.01.24 PM (4).jpeg",
    rating: 0,
    pdfUrl: "رواية ليلة ظهور القرين PDF - خالد أمين.pdf",
  },
];

let cart = [];
let favorites = [];
let activeCategory = "all";

function renderBooks(filter = "", category = "all") {
  const bookList = document.getElementById("bookList");
  const loadingSpinner = document.getElementById("loadingSpinner");
  bookList.innerHTML = "";
  loadingSpinner.classList.remove("d-none");

  setTimeout(() => {
    loadingSpinner.classList.add("d-none");

    let filteredBooks = books;
    if (category !== "all") {
      filteredBooks = filteredBooks.filter((book) => {
        const categories = book.category.split("/").map((cat) => cat.trim());
        return categories.includes(category);
      });
    }

    if (filter) {
      filteredBooks = filteredBooks.filter(
        (book) =>
          book.title.toLowerCase().includes(filter.toLowerCase()) ||
          book.author.toLowerCase().includes(filter.toLowerCase())
      );
    }

    if (filteredBooks.length === 0) {
      bookList.innerHTML = "<p class='text-center w-100'>No books found.</p>";
      return;
    }

    filteredBooks.forEach((book, index) => {
      const col = document.createElement("div");
      col.className = "col-md-4 mb-4";
      col.innerHTML = `
            <div>
              <img src="${book.image}" class="card-img-top" alt="${book.title}">
              <div class="card-body d-flex flex-column justify-content-between">
                <div>
                  <h5 class="card-title">${book.title}</h5>
                  <h6 class="card-subtitle mb-2 text-muted">${book.author}</h6>
                  <p class="card-text">${book.description}</p>
                  <p class="card-text"><strong>Category:</strong> ${
                    book.category
                  }</p>
                  <p class="card-text"><strong>Price:</strong> ${book.price}</p>
      
                  <div class="rating" data-id="${book.id}">
                    <i class="fas fa-star" data-star="1" style="${
                      book.rating >= 1 ? "color: yellow;" : ""
                    }"></i>
                    <i class="fas fa-star" data-star="2" style="${
                      book.rating >= 2 ? "color: yellow;" : ""
                    }"></i>
                    <i class="fas fa-star" data-star="3" style="${
                      book.rating >= 3 ? "color: yellow;" : ""
                    }"></i>
                    <i class="fas fa-star" data-star="4" style="${
                      book.rating >= 4 ? "color: yellow;" : ""
                    }"></i>
                    <i class="fas fa-star" data-star="5" style="${
                      book.rating >= 5 ? "color: yellow;" : ""
                    }"></i>
                  </div>
                </div>
                <div class="mt-3 d-flex justify-content-between align-items-center">
                  <a href="${
                    book.pdfUrl
                  }" target="_blank" class="btn btn-success">
                    <i class="fas fa-book-open"></i> Read
                  </a>
                  <button class="btn btn-primary add-to-cart" data-id="${
                    book.id
                  }">
                    <i class="fas fa-cart-plus"></i> Add to Cart
                    <i class="fas fa-cart-plus"></i> Bay Naw
                  </button>
                  <button class="btn add-to-fav" data-id="${book.id}">
                    <i class="fas fa-heart heart-animate ${
                      favorites.find((f) => f.id === book.id) ? "red" : "white"
                    }"></i>
                  </button>
                </div>
              </div>
            </div>
          `;
      bookList.appendChild(col);
      setTimeout(() => {
        col.querySelector(".card").classList.add("visible");
      }, 100 * index);
    });
  }, 1000);
}

function updateCounts() {
  document.getElementById("cartCount").textContent = cart.length;
  document.getElementById("favCount").textContent = favorites.length;
}

function renderCart() {
  const cartDropdown = document.getElementById("cartDropdown");
  cartDropdown.innerHTML =
    cart.length === 0 ? "<p>Your cart is empty.</p>" : "";
  cart.forEach((book) => {
    const div = document.createElement("div");
    div.className = "d-flex justify-content-between align-items-center mb-2";
    div.innerHTML = `
          <div>
            <strong>${book.title}</strong><br>
            <small>${book.price}</small>
          </div>
          <button class="btn btn-sm btn-danger remove-from-cart" data-id="${book.id}">Delete</button>
          <a href="cart.html" class="btn btn-sm btn-danger"   data-id="${book.id}">Bay Now</a>
        `;
    div.innerHTML = `
          <div>
            <strong>${book.title}</strong><br>
            <small>${book.price}</small>
          </div>
          <button class="btn btn-sm btn-danger remove-from-cart" data-id="${book.id}">Delete</button>
          <a href="cart.html" class="btn btn-sm btn-danger"  data-id="${book.id}">Bay Now</a>
        `;
    cartDropdown.appendChild(div);
  });
}


function renderFavorites() {
  const favDropdown = document.getElementById("favDropdown");
  favDropdown.innerHTML =
    favorites.length === 0 ? "<p>No favorites yet.</p>" : "";
  favorites.forEach((book) => {
    const div = document.createElement("div");
    div.className = "d-flex justify-content-between align-items-center mb-2";
    div.innerHTML = `
          <div>
            <strong>${book.title}</strong><br>
            <small>${book.price}</small>
          </div>
          <button class="btn btn-sm btn-danger remove-from-fav" data-id="${book.id}">Delete</button>
          <a href="cart.html" class="btn btn-sm btn-danger" target="_blank"  data-id="${book.id}">Bay Now</a>

        `;
    favDropdown.appendChild(div);
  });
}

function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return rect.top <= window.innerHeight && rect.bottom >= 0;
}

function handleScroll() {
  const cards = document.querySelectorAll(".card");
  cards.forEach((card) => {
    if (isInViewport(card)) {
      card.classList.add("visible");
    }
  });
}

function updateCategoryButtons(activeCategory) {
  const buttons = document.querySelectorAll(".category-btn");
  buttons.forEach((button) => {
    if (button.dataset.category === activeCategory) {
      button.classList.add("active");
    } else {
      button.classList.remove("active");
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  renderBooks();
  updateCounts();
  renderFavorites();
  renderCart();
  updateCategoryButtons(activeCategory);

  window.addEventListener("scroll", handleScroll);
  handleScroll();

  document.getElementById("searchInput").addEventListener("input", (e) => {
    renderBooks(e.target.value, activeCategory);
  });

  document.getElementById("categoryButtons").addEventListener("click", (e) => {
    if (e.target.classList.contains("category-btn")) {
      activeCategory = e.target.dataset.category;
      renderBooks(document.getElementById("searchInput").value, activeCategory);
      updateCategoryButtons(activeCategory);
    }
  });

  document.getElementById("bookList").addEventListener("click", (e) => {
    if (e.target.closest(".add-to-cart")) {
      const id = parseInt(e.target.closest(".add-to-cart").dataset.id);
      const book = books.find((b) => b.id === id);
      if (!cart.find((item) => item.id === id)) cart.push(book);
      updateCounts();
      renderCart();
    }

    if (e.target.closest(".add-to-fav")) {
      const id = parseInt(e.target.closest(".add-to-fav").dataset.id);
      const icon = e.target.closest(".add-to-fav").querySelector("i");
      const book = books.find((b) => b.id === id);
      const favIndex = favorites.findIndex((f) => f.id === id);
      if (favIndex === -1) {
        favorites.push(book);
        icon.classList.add("red");
        icon.classList.remove("white");
      } else {
        favorites.splice(favIndex, 1);
        icon.classList.remove("red");
        icon.classList.add("white");
      }
      updateCounts();
      renderFavorites();
    }

    if (e.target.closest(".rating i")) {
      const bookId = parseInt(e.target.closest(".rating").dataset.id);
      const starValue = parseInt(e.target.dataset.star);
      const book = books.find((b) => b.id === bookId);
      if (book) {
        book.rating = starValue;
        renderBooks(
          document.getElementById("searchInput").value,
          activeCategory
        );
      }
    }
  });

  document.getElementById("cartDropdownBtn").addEventListener("click", () => {
    document.getElementById("cartDropdown").classList.toggle("show");
    renderCart();
  });

  document.getElementById("favDropdownBtn").addEventListener("click", () => {
    document.getElementById("favDropdown").classList.toggle("show");
    renderFavorites();
  });

  document.getElementById("cartDropdown").addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-from-cart")) {
      const id = parseInt(e.target.dataset.id);
      cart = cart.filter((book) => book.id !== id);
      updateCounts();
      renderCart();
    }
  });

  document.getElementById("favDropdown").addEventListener("click", (e) => {
    if (e.target.classList.contains("remove-from-fav")) {
      const id = parseInt(e.target.dataset.id);
      favorites = favorites.filter((book) => book.id !== id);
      updateCounts();
      renderFavorites();
      renderBooks(document.getElementById("searchInput").value, activeCategory);
    }
  });
});

// cart
