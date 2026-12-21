/* Stoper Games — catalog metadata */
(function () {
  'use strict';

  var I = {
    snake: '<path d="M5 17c0-3 3.5-3 7-3s7 0 7-3.5S15.5 7 12 7H8"/><circle cx="17.5" cy="17.5" r="2.5"/><circle cx="6" cy="8" r="2"/>',
    tetris: '<rect x="3" y="3" width="6" height="6" rx="1.5"/><rect x="9" y="3" width="6" height="6" rx="1.5"/><rect x="9" y="9" width="6" height="6" rx="1.5"/><rect x="15" y="9" width="6" height="6" rx="1.5"/><rect x="3" y="15" width="6" height="6" rx="1.5"/><rect x="9" y="15" width="6" height="6" rx="1.5"/>',
    breakout: '<rect x="3" y="4" width="7" height="4" rx="1"/><rect x="14" y="4" width="7" height="4" rx="1"/><rect x="8.5" y="10" width="7" height="4" rx="1"/><circle cx="12" cy="17.5" r="1.8"/><path d="M5 21h14"/>',
    pong: '<rect x="3" y="7" width="2.5" height="10" rx="1.2"/><rect x="18.5" y="5" width="2.5" height="10" rx="1.2"/><circle cx="12" cy="12" r="2"/>',
    flappy: '<path d="M4 6v8M4 14v4M20 4v8M20 12v8"/><circle cx="12" cy="12" r="4"/><path d="M16 12h2.5"/>',
    stack: '<rect x="4" y="16" width="16" height="4" rx="1.5"/><rect x="6" y="11" width="12" height="4" rx="1.5"/><rect x="8" y="6" width="8" height="4" rx="1.5"/>',
    piano: '<rect x="3" y="4" width="4" height="16" rx="1.5"/><rect x="8.5" y="4" width="4" height="16" rx="1.5"/><rect x="14" y="4" width="4" height="16" rx="1.5"/><rect x="19.5" y="4" width="1.5" height="16" rx=".8"/>',
    dodge: '<path d="M5 16l1.6-7.5A2 2 0 0 1 8.6 7h6.8a2 2 0 0 1 2 1.5L19 16"/><path d="M4.5 16h15"/><circle cx="7.5" cy="18.5" r="1.6"/><circle cx="16.5" cy="18.5" r="1.6"/><path d="M9 10.5h6"/>',
    whack: '<circle cx="12" cy="15" r="5"/><circle cx="9.5" cy="14" r=".8" fill="currentColor"/><circle cx="14.5" cy="14" r=".8" fill="currentColor"/><path d="M9 17.5c1.5 1.2 4.5 1.2 6 0"/><path d="M12 3v5M9 5l3-2 3 2"/>',
    aim: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3.5"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
    reaction: '<path d="M13 2 4 13.5h6L10 22l9-11.5h-6L13 2Z"/>',
    g2048: '<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
    memory: '<rect x="3" y="6" width="8" height="12" rx="2"/><rect x="13" y="6" width="8" height="12" rx="2"/><circle cx="16.5" cy="12" r="1.6"/><path d="M6 10h2M6 13h2"/>',
    sliding: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/>',
    mines: '<circle cx="12" cy="14" r="6.5"/><path d="M12 3v3M6 6l2 2M18 6l-2 2M4 14h2M18 14h2"/><circle cx="10" cy="12" r=".8" fill="currentColor"/>',
    sudoku: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/><circle cx="6" cy="6" r=".9" fill="currentColor"/><circle cx="12" cy="12" r=".9" fill="currentColor"/><circle cx="18" cy="18" r=".9" fill="currentColor"/>',
    connect4: '<rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="8.5" cy="8.5" r="2.3"/><circle cx="15.5" cy="8.5" r="2.3"/><circle cx="8.5" cy="15.5" r="2.3"/><circle cx="15.5" cy="15.5" r="2.3"/>',
    match3: '<circle cx="7" cy="16" r="3.6"/><circle cx="12" cy="10" r="3.6"/><circle cx="17.5" cy="15" r="3.6"/><path d="M4 5.5l2 2M18 4l1.5 1.5"/>',
    math: '<path d="M4 7h6M7 4v6M14 5.5h6M17 16.5h6M4.5 14.5l5 5M9.5 14.5l-5 5"/>',
    word: '<path d="M4 19 11 5l7 14M6.5 14h9"/><path d="M19 8.5V19"/>',
    typing: '<rect x="2.5" y="6" width="19" height="12" rx="2.5"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/>',
    simon: '<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5v8.5H20.5"/><circle cx="12" cy="12" r="2"/>',
    color: '<circle cx="9" cy="9" r="4"/><circle cx="15" cy="9" r="4"/><circle cx="12" cy="15" r="4"/>',
    ttt: '<path d="M9 3v18M15 3v18M3 9h18M3 15h18"/><path d="M4.5 4.5l3 3M7.5 4.5l-3 3"/>',
    maze: '<rect x="3" y="3" width="18" height="18" rx="3"/><path d="M7 3v6h6V3M17 21v-6h-6M3 13h8M13 9h8M7 17h6"/>',
    hanoi: '<path d="M3 20h18"/><path d="M12 4v16M5 12h14"/><rect x="4" y="17" width="16" height="2.4" rx="1"/><rect x="6" y="13.5" width="12" height="2.4" rx="1"/>',
    bubble: '<circle cx="9" cy="9" r="5"/><circle cx="16" cy="14" r="4"/><circle cx="17" cy="6.5" r="2.5"/>'
  };

  function thumb(g) {
    var id = 'g-' + g.id;
    var c1 = g.color[0], c2 = g.color[1];
    return '<svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1">' +
      '<stop offset="0" stop-color="' + c1 + '"/><stop offset="1" stop-color="' + c2 + '"/></linearGradient>' +
      '<radialGradient id="' + id + '-r" cx="0.8" cy="0.1" r="0.9">' +
      '<stop offset="0" stop-color="#fff" stop-opacity=".34"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>' +
      '<rect width="320" height="200" fill="url(#' + id + ')"/>' +
      '<rect width="320" height="200" fill="url(#' + id + '-r)"/>' +
      '<g opacity=".13" stroke="#fff" stroke-width="1.5">' +
      '<path d="M-40 40h400M-40 90h400M-40 140h400M-40 190h400"/></g>' +
      '<g transform="translate(96 36) scale(5.2)" fill="none" stroke="#fff" stroke-width="1.15" stroke-linecap="round" stroke-linejoin="round" opacity=".95">' +
      I[g.icon] + '</g></svg>';
  }

  var GAMES = [
    { id:'snake', title:'الثعبان', en:'Snake', cat:'أركيد', icon:'snake', color:['#1FA34A','#0B3D1E'],
      desc:'كل تفاحة تزيد طولك وسرعتك. اجمع أكبر عدد قبل أن تصطدم بنفسك.',
      how:'الأسهم أو WASD أو اسحب على الشاشة', tags:['كلاسيك','تحدي'], feat:true },
    { id:'tetris', title:'تتريس', en:'Tetris', cat:'أركيد', icon:'tetris', color:['#7B4DFF','#2A1163'],
      desc:'رتّب القطع المتساقطة، املأ الصفوف، واصمد أطول وقت ممكن.',
      how:'الأسهم للتحريك والتدوير • مسافة للإسقاط', tags:['كلاسيك','سرعة'], feat:true },
    { id:'breakout', title:'كسّر الطوب', en:'Breakout', cat:'أركيد', icon:'breakout', color:['#FF7A3D','#5C1E00'],
      desc:'حرّك المضرب وأعد الكرة لتدمير كل الطوب. كل مستوى أسرع.',
      how:'حرّك بالماوس أو بالإصبع أو بالأسهم', tags:['كلاسيك'] },
    { id:'pong', title:'تنس الطاولة', en:'Pong', cat:'أركيد', icon:'pong', color:['#22C1C3','#053B45'],
      desc:'مباراة ضد الكمبيوتر. أول من يصل ٧ نقاط يفوز.',
      how:'حرّك المضرب بالماوس أو بالإصبع أو بالأسهم', tags:['لاعب ضد الكمبيوتر'] },
    { id:'flappy', title:'الطيران', en:'Flappy', cat:'أركيد', icon:'flappy', color:['#F5C542','#4A3200'],
      desc:'اضغط لترتفع وتجنب الأنابيب. ثانية تركيز تكفي.',
      how:'اضغط في أي مكان على الشاشة', tags:['إدمان','سرعة'] },
    { id:'stack', title:'برج متوازن', en:'Stack', cat:'أركيد', icon:'stack', color:['#3DDC97','#043D2A'],
      desc:'أوقف القطعة في اللحظة الصحيحة وابنِ أطول برج ممكن.',
      how:'اضغط في أي مكان على الشاشة', tags:['دقة'] },
    { id:'piano', title:'بيانو سريع', en:'Piano Tiles', cat:'سرعة', icon:'piano', color:['#FF5C8A','#4A0724'],
      desc:'اضغط البلاطات السوداء قبل أن تختفي. لا تلمس الأبيض.',
      how:'اضغط على المربع المضيء', tags:['سرعة','موسيقى'] },
    { id:'dodge', title:'سباق الطريق', en:'Road Rush', cat:'أركيد', icon:'dodge', color:['#4F8BFF','#0A1F4D'],
      desc:'تجاوز السيارات واجمع العملات بأسرع ما يمكن.',
      how:'الأسهم أو اسحب يمين ويسار', tags:['سرعة'] },
    { id:'whack', title:'اضرب الخلد', en:'Whack a Mole', cat:'سرعة', icon:'whack', color:['#C98B4B','#3A2410'],
      desc:'اخرج الخُلد من ثقوبه بسرعة قبل أن يختفي.',
      how:'اضغط على الخُلد', tags:['سرعة'] },
    { id:'aim', title:'تدريب التصويب', en:'Aim Trainer', cat:'سرعة', icon:'aim', color:['#FF4D4D','#4A0505'],
      desc:'اضرب أكبر عدد من الأهداف في ٣٠ ثانية.',
      how:'اضغط على الهدف', tags:['دقة','سرعة'] },
    { id:'reaction', title:'سرعة الرد', en:'Reaction', cat:'سرعة', icon:'reaction', color:['#FFC93D','#4A3200'],
      desc:'انتظر اللون ثم اضغط بأسرع ما يمكن. خمس محاولات.',
      how:'اضغط فور تغيّر اللون', tags:['سرعة'] },
    { id:'g2048', title:'2048', en:'2048', cat:'ألغاز', icon:'g2048', color:['#F2A03D','#4A2A00'],
      desc:'ادمج الأرقام المتشابهة لتصل إلى ٢٠٤٨.',
      how:'الأسهم أو اسحب على الشاشة', tags:['أرقام','منطق'], feat:true },
    { id:'memory', title:'لعبة الذاكرة', en:'Memory', cat:'ذكاء', icon:'memory', color:['#9B6BFF','#2A0F5C'],
      desc:'اقلب البطاقات واعثر على الأزواج بأقل عدد محاولات.',
      how:'اضغط على البطاقة', tags:['ذاكرة'] },
    { id:'sliding', title:'المربع المنزلق', en:'Sliding Puzzle', cat:'ألغاز', icon:'sliding', color:['#3DA9FC','#062C4A'],
      desc:'رتّب الأرقام من ١ إلى ١٥ في المربع الفارغ.',
      how:'اضغط على القطعة المجاورة للفراغ', tags:['منطق'] },
    { id:'mines', title:'كاسحة الألغام', en:'Minesweeper', cat:'ألغاز', icon:'mines', color:['#6C7A89','#141A20'],
      desc:'اكشف المربعات الآمنة، علّم الألغام، ولا تنفجر.',
      how:'اضغط لكشف مربع • اضغط مطوّلًا للتعليم', tags:['منطق'], feat:true },
    { id:'sudoku', title:'سودوكو', en:'Sudoku', cat:'ألغاز', icon:'sudoku', color:['#4C6EF5','#0B1740'],
      desc:'املأ الشبكة بالأرقام من ١ إلى ٩ دون تكرار. ألغاز تتولّد كل مرة.',
      how:'اختر رقمًا ثم خانة، أو العكس', tags:['أرقام','منطق'] },
    { id:'connect4', title:'أربعة في صف', en:'Connect Four', cat:'ألغاز', icon:'connect4', color:['#FFB020','#4A2C00'],
      desc:'أربع قطع متتالية تفوز. العب ضد الكمبيوتر أو مع صديق.',
      how:'اضغط على العمود لإسقاط القطعة', tags:['لاعب ضد الكمبيوتر'] },
    { id:'match3', title:'حلوى', en:'Match 3', cat:'ألغاز', icon:'match3', color:['#FF6FB5','#4A0A32'],
      desc:'بدّل القطع لتكوين صفوف من ثلاث. النقاط تتضاعف بالسلاسل.',
      how:'اسحب قطعة نحو جارتها', tags:['ألوان'], feat:true },
    { id:'math', title:'حساب سريع', en:'Math Blitz', cat:'ذكاء', icon:'math', color:['#22C55E','#053B20'],
      desc:'حل أكبر عدد من المسائل في ٦٠ ثانية.',
      how:'اضغط الإجابة الصحيحة', tags:['أرقام','سرعة'] },
    { id:'word', title:'خمّن الكلمة', en:'Word Guess', cat:'كلمات', icon:'word', color:['#8B5CF6','#2A1163'],
      desc:'خمّن الكلمة العربية حرفًا حرفًا قبل نفاد المحاولات.',
      how:'اضغط على الحروف', tags:['كلمات'] },
    { id:'typing', title:'سرعة الكتابة', en:'Typing Test', cat:'كلمات', icon:'typing', color:['#0EA5E9','#062B3D'],
      desc:'اكتب النص كما هو وقِس سرعتك بالكلمة في الدقيقة.',
      how:'اكتب في المربع', tags:['كلمات','سرعة'] },
    { id:'simon', title:'سيمون', en:'Simon', cat:'ذكاء', icon:'simon', color:['#F472B6','#4A0A32'],
      desc:'احفظ تسلسل الألوان وأعد إدخاله. التسلسل يطول كل مرة.',
      how:'اضغط الألوان بنفس الترتيب', tags:['ذاكرة'] },
    { id:'color', title:'لعبة الألوان', en:'Color Trap', cat:'ذكاء', icon:'color', color:['#F59E0B','#3D2200'],
      desc:'اختر لون النص لا الكلمة المكتوبة. أسهل مما تظن.',
      how:'اضغط على اللون الصحيح', tags:['تركيز'] },
    { id:'ttt', title:'إكس أو', en:'Tic Tac Toe', cat:'ذكاء', icon:'ttt', color:['#64748B','#111827'],
      desc:'ثلاثة في صف. العب ضد الكمبيوتر أو مع صديق على نفس الجهاز.',
      how:'اضغط على المربع', tags:['لاعب ضد الكمبيوتر'] },
    { id:'maze', title:'المتاهة', en:'Maze', cat:'ألغاز', icon:'maze', color:['#10B981','#04352A'],
      desc:'اخرج من المتاهة في أسرع وقت. متاهة جديدة كل مرة.',
      how:'الأسهم أو اسحب للحركة', tags:['منطق'] },
    { id:'hanoi', title:'أبراج هانوي', en:'Tower of Hanoi', cat:'ألغاز', icon:'hanoi', color:['#A855F7','#2A0A4A'],
      desc:'انقل كل الأقراص إلى العمود الأخير بأقل حركات.',
      how:'اضغط القرص ثم العمود', tags:['منطق'] }
  ];

  var CATS = ['الكل', 'أركيد', 'ألغاز', 'ذكاء', 'كلمات', 'سرعة'];

  GAMES.forEach(function (g) {
    g.thumb = thumb(g);
    g.search = (g.title + ' ' + g.en + ' ' + g.cat + ' ' + g.tags.join(' ') + ' ' + g.desc).toLowerCase();
  });

  window.SG_DATA = { games: GAMES, cats: CATS };
})();
