
const $ = id => document.getElementById(id);
const app = $('app');
const page = $('page');
const music = $('music');

let current = 0;
let changing = false;
let countdownTimer = null;
let countdownFinished = false;
let audioFinished = false;
let collectedBubbles = 0;
let wheelSpinning = false;

const songs = {
  dream: 'dreamylove.m4a',
  piano: 'Birthday piano romentic.m4a',
  cute: 'cute.m4a',
  romantic: 'romentic.mp3',
  letter: 'letter.mp3',
  countdown: 'countdownbirthday.m4a'
};

const pages = [
['A LITTLE BEGINNING','Welcome, Lihaww 💜','A little world, made just for you.','Jaawwn, welcome to your own magical world. Every little surprise here has been arranged with care. From Arhuu, for Lihaww. 🌙','🌙','dream'],
['THE SPECIAL MOMENT','10 Seconds to Midnight','Your special moment is almost here.','Get ready, Talihaa. When the countdown ends, your birthday celebration begins!','⏳','countdown'],
['A SKY FULL OF WISHES','A Wish for You','May your days always be filled with light.','May every new morning bring you happiness, peace and beautiful opportunities. May your dreams find their way to you. ✨','🌌','dream'],
['THE FLOWER GARDEN','A Garden of Happiness','Every flower carries a little wish.','May your life bloom with kindness, laughter, courage and beautiful memories. 🌸','🌷','dream'],
['A LETTER FROM THE SKY','A Flying Wish','A little message is on its way.','Lihaww, may you always find reasons to smile, even on ordinary days. You deserve days filled with goodness. 🕊️','🕊️','dream'],
['BUTTERFLY WORLD','Beautiful New Beginnings','Every new chapter can be wonderful.','May this year bring new experiences, new discoveries and many lovely moments. 🦋','🦋','dream'],
['RAINY MAGIC','After Every Rain','May every cloudy day find its sunshine.','May difficult days pass gently and may brighter days always follow. You have so many beautiful chapters ahead. ☔','🌧️','piano'],
['SUNSHINE ROOM','A Little Sunshine','A bright wish for your new year.','May your mornings be peaceful, your afternoons productive and your evenings full of laughter. ☀️','☀️','piano'],
['HEART CONSTELLATION','A Sky of Kindness','A thousand little stars for you.','May kindness surround you and may you always have people who appreciate your good heart. 💗','💗','piano'],
['THE WISHING WELL','Make a Little Wish','Tap the well to reveal your wish.','May one of your most beautiful dreams come closer this year. Make a wish and keep believing in your future.','⛲','piano'],
['THE MUSIC ROOM','A Song for This Day','Some moments deserve their own melody.','Let this little music room remind you that ordinary days can become special memories too. 🎶','🎵','cute'],
['THE MAGIC BOOK','A New Chapter','Your next chapter is waiting.','This new year is another page in your story. Fill it with learning, courage, laughter and unforgettable experiences. 📖','📚','cute'],
['MEMORY ALBUM','A Little Memory','Tap each picture to see it clearly.','Some conversations become little memories worth keeping. These pages are a collection of moments. 💌','📸','cute'],
['THE HEART CATCHER','Catch the Hearts','Tap the floating hearts to collect them!','Collect five hearts to unlock a little message.','💗','cute'],
['STAR RIDDLE','A Little Brain Teaser','What has many keys but cannot open a door?','Think carefully! The answer is a piano. 🎹','⭐','cute'],
['THE GIFT ROOM','A Gift for Lihaww','Tap the gift to open it.','A little surprise, wrapped with care.','🎁','romantic'],
['THE TREASURE CHEST','Hidden Treasure','The treasure is waiting inside.','Open the chest and discover your surprise.','🗝️','romantic'],
['A PERSONAL NOTE','A Note from Arhuu','A few words, just for this occasion.','Lihaww, I hope this birthday brings you countless reasons to smile. Thank you for being a memorable part of so many moments. May your journey ahead be wonderful. 💜','💌','letter'],
['A GARDEN OF DUAS','Beautiful Prayers','A few heartfelt duas for your new year.','May Allah bless you with happiness, good health, success, peace, wisdom and ease in every good thing you pursue. Ameen. 🤲','🌹','letter'],
['THE PHOTO FRAME','Our Picture','A special memory deserves a special frame.','Tap the picture to reveal it clearly. A little memory to keep. 💗','🖼️','letter'],
['TREASURE HUNT','Find the Hidden Star','There is a hidden star somewhere below.','Tap the star when you find it to unlock the next surprise.','🔍','letter'],
['PICK A SURPRISE','Choose Your Mystery','Pick one mystery box.','Every choice has a different little surprise.','🎁','dream'],
['SHOOTING STAR','Make a Wish','A shooting star is passing by.','May your hopes grow and your efforts lead you towards beautiful achievements. 🌠','🌠','dream'],
['THE PUZZLE ROOM','A Tiny Puzzle','What comes once in a minute, twice in a moment, but never in a thousand years?','The letter M! Well done if you figured it out. 🧩','🧩','dream'],
['POETRY GARDEN','A Few Lines for You','Some feelings are best shared through poetry.','Lafzon mein chhupi ek dua tumhare naam,\nHar subah laaye khushiyon ka paighaam.\nMuskurahat tumhari yunhi roshan rahe,\nHar naya din tumhare liye khaas rahe. 💜\n\nSitaaron se saja ho tumhara jahaan,\nHar khwaab ko milay ek naya aasmaan.\nKhushiyon ke phool tumhare raaste mein khilein,\nAur har dua ke khoobsurat jawab milein. 🌸','✍️','letter'],
['THE SURPRISE WHEEL','Spin Your Luck','Tap the wheel to reveal a surprise.','A little random happiness, just for today.','🎡','cute'],
['MAGICAL GARDEN','A Place of Wonder','Take a little walk through this magical garden.','May your life always have room for wonder, curiosity and beautiful discoveries. 🌺','🌺','cute'],
['BUBBLE WORLD','Pop the Bubbles','Tap the bubbles as they appear.','Every little pop brings a little sparkle.','🫧','cute'],
['TIME CAPSULE','A Message for Your Future','A wish to open in the years ahead.','Dear future Talihaa, I hope you are proud of how far you have come. Keep learning, keep growing and keep smiling. 💌','⌛','letter'],
['THE FINAL COUNTDOWN','One Last Surprise','The grand celebration is almost here.','Lihaww, get ready for your final birthday surprise!','🎂','letter'],
['HAPPY BIRTHDAY TALIHAAA!','Happy Birthday, Talihaa!','From Arhuu, for Lihaww. 💜','Happy Birthday, My Princess! Jaawwn, Shota Don, may your new year be filled with peace, happiness, success and beautiful memories. Keep smiling and keep shining! 🎉🎂💗','🎂','letter']
];

const chatMemories = [
  'chat1.png.jpeg',
  'chat2.png.jpeg',
  'chat3.png.jpeg',
  'chat4.png.jpeg',
  'chat5.png.jpeg'
];

const ourPicture = 'chat6.png.jpeg';

function setSong(key) {
  if (key === 'countdown') return;

  const src = songs[key];

  if (!src || music.getAttribute('src') === src) return;

  music.pause();
  music.src = src;
  music.volume = 0.22;
  music.play().catch(() => {});
}

function textBlock(text, cls='message') {
  return `<div class="${cls} animated-text">${text.replace(/\n/g,'<br>')}</div>`;
}

function memoryGallery() {
  return `<div class="gallery">
    ${chatMemories.map((src,i)=>`
      <figure class="memory-card">
        <img class="memory"
          src="${src}"
          alt="Chat memory ${i+1}"
          loading="lazy"
          onclick="this.classList.toggle('clear')"
          onerror="this.outerHTML='<p class=message>Image not found: ${src}</p>'">
        <figcaption>Chat Memory ${i+1} · Tap to reveal</figcaption>
      </figure>
    `).join('')}
  </div>`;
}

function ourPictureFrame() {
  return `<div class="our-picture-wrap">
    <img class="memory our-picture"
      src="${ourPicture}"
      alt="Our picture"
      onclick="this.classList.toggle('clear')"
      onerror="this.outerHTML='<p class=message>Image not found: ${ourPicture}</p>'">
    <p class="picture-caption">Our Picture · Tap to reveal 💗</p>
  </div>`;
}

function giftMarkup() {
  const rewards = {
    15: ['👑✨', 'A Royal Surprise!', 'You deserve a crown of happiness!'],
    16: ['🧸🌹', 'A Teddy for Lihaww!', 'Sending a little teddy and lots of flowers!']
  };

  const reward = rewards[current];

  return `
    <div class="gift" id="gift" onclick="openGift()">
      <div class="gift-surprise" id="giftSurprise">${reward[0]}</div>
      <div class="gift-lid"></div>
      <div class="gift-base"></div>
    </div>
    <p id="giftMessage" class="message">Tap the gift to discover your surprise.</p>`;
}

function mysteryBoxes() {
  return `
    <div style="display:flex;gap:15px;justify-content:center;flex-wrap:wrap;margin:25px 0">
      <button onclick="openMystery(0)" style="font-size:35px;padding:18px">🎁</button>
      <button onclick="openMystery(1)" style="font-size:35px;padding:18px">🎀</button>
      <button onclick="openMystery(2)" style="font-size:35px;padding:18px">💝</button>
    </div>
    <p id="gameMessage" class="message">Choose one mystery gift!</p>`;
}

function shootingStarGame() {
  return `
    <div style="text-align:center;margin:25px">
      <button id="shootingStar" onclick="revealStarWish()"
        style="font-size:65px;background:transparent;border:0;cursor:pointer">
        🌠
      </button>
    </div>
    <p id="gameMessage" class="message">Tap the shooting star to make a wish!</p>`;
}

function wheelGame() {
  return `
    <div style="display:flex;justify-content:center;margin:25px auto">
      <div id="wheel" style="
        width:210px;height:210px;border-radius:50%;
        border:7px solid #e9c77a;
        background:conic-gradient(#9c62ff 0deg 90deg,#ff72bd 90deg 180deg,#292044 180deg 270deg,#e9c77a 270deg 360deg);
        display:flex;align-items:center;justify-content:center;
        font-size:40px;box-shadow:0 0 25px #b76bff;
        transition:transform 4s cubic-bezier(.12,.75,.18,1)">
        🎁
      </div>
    </div>
    <button id="spinButton" onclick="spinWheel()">SPIN THE WHEEL 🎡</button>
    <p id="gameMessage" class="message">Let's see what surprise is waiting!</p>`;
}

function gardenGame() {
  return `
    <div style="display:flex;justify-content:center;gap:18px;flex-wrap:wrap;margin:25px">
      <button onclick="gardenSurprise(0)" style="font-size:42px">🌷</button>
      <button onclick="gardenSurprise(1)" style="font-size:42px">🦋</button>
      <button onclick="gardenSurprise(2)" style="font-size:42px">🌻</button>
      <button onclick="gardenSurprise(3)" style="font-size:42px">🌹</button>
    </div>
    <p id="gameMessage" class="message">Tap a flower or butterfly to discover a garden wish.</p>`;
}

function bubbleGame() {
  collectedBubbles = 0;

  const bubbles = ['💗','💜','🌸','⭐','🦋','🎀','🌷','✨'];

  return `
    <div id="bubbleArea" style="
      display:flex;justify-content:center;align-items:center;
      flex-wrap:wrap;gap:14px;min-height:180px;margin:20px 0">
      ${bubbles.map((b,i)=>`
        <button class="birthday-bubble"
          onclick="popOneBubble(this,${i})"
          style="
            width:65px;height:65px;border-radius:50%;
            border:2px solid #e9c77a;
            background:radial-gradient(circle at 30% 25%,#fff,#ff72bd 45%,#7c3aed);
            box-shadow:0 0 18px #d66bff;
            font-size:27px;cursor:pointer;
            transition:transform .25s,opacity .25s">
          ${b}
        </button>
      `).join('')}
    </div>
    <p id="gameMessage" class="message">Popped: 0 / 8 🫧</p>`;
}

function capsuleGame() {
  return `
    <div style="text-align:center;margin:25px">
      <button onclick="openCapsule()" style="font-size:75px;background:transparent;border:0">
        ⏳
      </button>
    </div>
    <p id="gameMessage" class="message">Tap the time capsule to open your future message.</p>`;
}

function specialContent(index) {
  if (index === 1) {
    return `<div id="countdown" class="visual">10</div>
      <p class="message" id="countdownText">Your celebration is getting closer...</p>
      <div id="birthdayReveal" class="hidden">
        <h2>HAPPY BIRTHDAY TALIHAAA! 🎉</h2>
      </div>`;
  }

  if (index === 12) return memoryGallery();
  if (index === 18) return ourPictureFrame();

  if ([15,16].includes(index)) return giftMarkup();

  if (index === 13) return `<button onclick="catchHearts()">Catch the hearts 💗</button>
    <p id="gameMessage" class="message">Collected: 0 / 5</p>
    <div id="heartGame"></div>`;

  if (index === 14) return `<input id="answer" placeholder="Your answer..." />
    <button onclick="checkAnswer()">Check answer</button>
    <p id="gameMessage" class="message"></p>`;

  if (index === 19) return `<button onclick="findStar()">Search for the star ✨</button>
    <p id="gameMessage" class="message"></p>`;

  if (index === 20) return mysteryBoxes();
  if (index === 21) return shootingStarGame();

  if (index === 22) return `
    <input id="puzzleAnswer" placeholder="Your answer..." />
    <button onclick="checkPuzzle()">Check answer 🧩</button>
    <p id="gameMessage" class="message"></p>`;

  if (index === 24) return wheelGame();
  if (index === 25) return gardenGame();
  if (index === 26) return bubbleGame();
  if (index === 27) return capsuleGame();

  if (index === 28) return `<div id="finalTimer" class="visual">✨</div>`;

  return '';
}

function renderPage() {
  const p = pages[current];

  page.innerHTML = `
    <div class="page-enter">
      <div class="eyebrow animated-text">
        SURPRISE ${String(current+1).padStart(2,'0')} · ${p[0]}
      </div>
      <div class="visual">${p[4]}</div>
      <h1 class="animated-text">${p[1]}</h1>
      <div class="lead animated-text">${p[2]}</div>
      ${textBlock(p[3])}
      ${specialContent(current)}
    </div>`;

  $('pageCount').textContent =
    `${String(current+1).padStart(2,'0')} / 30`;

  $('progress').style.width = `${((current+1)/30)*100}%`;
  $('prevBtn').disabled = current === 0;

  $('nextBtn').textContent =
    current === 29 ? 'Start Again ↻' : 'Next Surprise →';

  if (current !== 1) setSong(p[5]);

  if (current === 29) grandFinale();
}

function changePage(next) {
  if (changing) return;

  changing = true;
  page.classList.remove('page-enter');
  page.classList.add('page-exit');

  setTimeout(() => {
    current = Math.max(0,Math.min(29,next));

    page.classList.remove('page-exit');
    renderPage();

    changing = false;
    window.scrollTo({top:0,behavior:'smooth'});
  },350);
}

function openGift() {
  const rewards = {
    15: ['👑✨', 'A Royal Surprise!', 'You deserve a crown of happiness!'],
    16: ['🧸🌹', 'A Teddy for Lihaww!', 'Sending a little teddy and lots of flowers!']
  };

  const reward = rewards[current];
  const gift = $('gift');

  if (!gift || !reward || gift.classList.contains('open')) return;

  gift.classList.add('open');
  $('giftSurprise').textContent = reward[0];

  $('giftMessage').innerHTML =
    `<h2>${reward[1]}</h2>${reward[2]} 💜`;

  burstConfetti(65);
}

function openMystery(choice) {
  const rewards = [
    ['🌹', 'A beautiful rose for Lihaww! May your days bloom with happiness.'],
    ['👑', 'A little crown! Keep shining and reaching for your dreams.'],
    ['💎', 'A sparkling wish! May your future be full of wonderful moments.']
  ];

  const reward = rewards[choice];

  $('gameMessage').innerHTML =
    `<h2>${reward[0]} Surprise unlocked!</h2>${reward[1]}`;

  burstConfetti(35);
}

function revealStarWish() {
  const star = $('shootingStar');

  if (star.dataset.opened) return;

  star.dataset.opened = 'yes';
  star.style.transform = 'scale(1.6) rotate(25deg)';
  star.style.filter = 'drop-shadow(0 0 20px gold)';

  $('gameMessage').innerHTML =
    '🌠 Your wish is unlocked! May your dreams come closer, one beautiful step at a time. 💜';

  burstConfetti(30);
}

function checkAnswer() {
  const val = $('answer').value.trim().toLowerCase();

  $('gameMessage').textContent =
    val.includes('piano')
      ? 'Correct! 🎹 Well done!'
      : 'Try again, you can do it!';
}

function catchHearts() {
  $('gameMessage').textContent =
    '💗 💗 💗 💗 💗 — You collected all five!';

  burstConfetti(25);
}

function findStar() {
  $('gameMessage').textContent =
    'You found the hidden star! ⭐ Surprise unlocked!';

  burstConfetti(25);
}

function checkPuzzle() {
  const answer = $('puzzleAnswer').value.trim().toLowerCase();

  $('gameMessage').textContent =
    answer === 'm'
      ? 'Correct! 🎉 The answer is M. Brilliant!'
      : 'Not quite! Hint: It is a letter of the alphabet. Try again!';

  if (answer === 'm') burstConfetti(30);
}

function spinWheel() {
  if (wheelSpinning) return;

  const wheel = $('wheel');
  const button = $('spinButton');

  if (!wheel || !button) return;

  wheelSpinning = true;
  button.disabled = true;
  button.textContent = 'SPINNING... 🎡';

  const rewards = [
    '🌹 A beautiful rose for Lihaww!',
    '🎁 A mystery gift just for you!',
    '💗 A pocket full of happiness!',
    '✨ A magical wish for your future!',
    '👑 A royal crown of happiness!',
    '🦋 A year full of beautiful new beginnings!'
  ];

  const selected = Math.floor(Math.random() * rewards.length);
  const rotation = 1800 + Math.random() * 900;

  wheel.style.transform = `rotate(${rotation}deg)`;

  setTimeout(() => {
    $('gameMessage').innerHTML =
      `<h2>🎉 Your wheel surprise!</h2>${rewards[selected]}`;

    button.disabled = false;
    button.textContent = 'SPIN AGAIN 🎡';
    wheelSpinning = false;

    burstConfetti(45);
  }, 4200);
}

function gardenSurprise(index) {
  const wishes = [
    '🌷 May your days bloom with happiness!',
    '🦋 May new opportunities find their way to you!',
    '🌻 May sunshine follow you wherever you go!',
    '🌹 May your life be filled with beautiful memories!'
  ];

  $('gameMessage').textContent = wishes[index];
  burstConfetti(15);
}

function popOneBubble(bubble, index) {
  if (bubble.dataset.popped) return;

  bubble.dataset.popped = 'yes';
  bubble.style.transform = 'scale(1.8)';
  bubble.style.opacity = '0';
  bubble.style.pointerEvents = 'none';

  setTimeout(() => bubble.remove(), 250);

  collectedBubbles++;

  $('gameMessage').textContent =
    `Popped: ${collectedBubbles} / 8 🫧`;

  burstConfetti(8);

  if (collectedBubbles >= 8) {
    $('gameMessage').innerHTML =
      '<h2>🎉 All bubbles popped!</h2>Every bubble had a little wish for you, Lihaww! 💗';

    burstConfetti(50);
  }
}

function openCapsule() {
  const message = $('gameMessage');

  if (message.dataset.opened) return;

  message.dataset.opened = 'yes';
  message.innerHTML = `
    <h2>💌 A Message to Future Talihaa</h2>
    Dear future Talihaa, keep believing in yourself.
    I hope you have achieved many of your dreams.
    May Allah keep you happy, peaceful and successful.
    Never stop learning and shining. 💜`;

  burstConfetti(35);
}

function burstConfetti(amount=50) {
  const layer = $('effects');
  if (!layer) return;

  const colors = ['#ff72bd','#9c62ff','#e9c77a','#fff3fb','#52d6ff'];

  for (let i=0;i<amount;i++) {
    const el = document.createElement('i');

    el.className = 'confetti';
    el.style.left = Math.random()*100+'%';
    el.style.background = colors[i%colors.length];
    el.style.animationDuration = (2+Math.random()*3)+'s';

    layer.appendChild(el);

    setTimeout(()=>el.remove(),5500);
  }
}

function grandFinale() {
  burstConfetti(150);

  const layer = $('effects');
  const colors = ['#ff72bd','#9c62ff','#e9c77a','#ff4d6d','#6ee7ff'];

  for(let i=0;i<14;i++) {
    const b = document.createElement('div');

    b.className='balloon';
    b.style.left=(i*7+Math.random()*3)+'%';
    b.style.background=colors[i%colors.length];
    b.style.animationDelay=(Math.random()*1.5)+'s';

    layer.appendChild(b);

    setTimeout(()=>{
      b.classList.add('pop');
      setTimeout(()=>b.remove(),300);
    },3500+Math.random()*1800);
  }
}

function countdownStart() {
  if (countdownTimer) clearInterval(countdownTimer);

  music.src = songs.countdown;
  music.volume = 0.3;

  countdownFinished = false;
  audioFinished = false;

  music.onended = () => {
    audioFinished = true;
    checkCountdownDone();
  };

  music.onerror = () => {
    $('countdownText').textContent =
      'Audio could not load. Check countdownbirthday.m4a filename.';

    audioFinished = true;
    checkCountdownDone();
  };

  music.play().catch(() => {
    $('countdownText').textContent =
      'Press play on your browser if audio is blocked.';
  });

  let seconds=10;

  $('countdown').textContent=seconds;

  countdownTimer=setInterval(()=>{
    seconds--;
    $('countdown').textContent=seconds;

    if(seconds<=0) {
      clearInterval(countdownTimer);

      countdownFinished=true;

      $('birthdayReveal').classList.remove('hidden');
      $('countdownText').textContent='HAPPY BIRTHDAY TALIHAAA! 🎉';

      grandFinale();
      checkCountdownDone();
    }
  },1000);
}

function checkCountdownDone() {
  if(countdownFinished && audioFinished) {
    $('countdownText').textContent =
      'Your birthday celebration is ready! Press Next Surprise.';
  }
}

$('startBtn').addEventListener('click',()=>{
  $('intro').classList.add('hidden');
  app.classList.remove('hidden');

  setSong('dream');
  renderPage();
});

$('nextBtn').addEventListener('click',()=>{
  if(current===1) {
    if(!countdownFinished || !audioFinished) {
      $('countdownText').textContent =
        'Wait for the countdown and birthday audio to finish 💜';
      return;
    }
  }

  if(current===29) changePage(0);
  else changePage(current+1);
});

$('prevBtn').addEventListener('click',()=>{
  changePage(current-1);
});

const oldRender = renderPage;

renderPage = function() {
  oldRender();

  if(current===1) countdownStart();
};
