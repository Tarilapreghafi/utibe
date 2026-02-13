document.addEventListener('DOMContentLoaded', () => {
  const passwordPage = document.getElementById('passwordPage');
  const greetingPage = document.getElementById('greetingPage');
  const mainPage = document.getElementById('mainPage');
  const passwordInput = document.getElementById('passwordInput');
  const passwordButton = document.getElementById('passwordButton');
  const passwordError = document.getElementById('passwordError');
  const secretWord = "eliscobaby";

  passwordButton.addEventListener('click', () => {
    if(passwordInput.value.toLowerCase() === secretWord){
      passwordPage.classList.add('hidden');
      setTimeout(() => { passwordPage.style.display = 'none'; greetingPage.style.display = 'flex'; }, 800);
    } else {
      passwordError.style.opacity = 1;
      passwordInput.classList.add('shake');
      setTimeout(()=> { passwordError.style.opacity=0; passwordInput.classList.remove('shake');},1500);
    }
  });

  // NO BUTTON DODGE
  const noButton = document.getElementById('noButton');
  noButton.addEventListener('mouseenter', () => {
    const x = Math.random()*70+5;
    const y = Math.random()*10-5;
    noButton.style.transform = `translate(${x}vw, ${y}vh)`;
  });

  const yesButton = document.getElementById('yesButton');
  const curtains = document.getElementById('curtains');
  const loveMusic = document.getElementById('loveMusic');

  yesButton.addEventListener('click', () => {
    greetingPage.style.display='none';
    curtains.style.display='flex';
    curtains.offsetWidth; // force reflow

    curtains.children[0].classList.add('fold-left');
    curtains.children[1].classList.add('fold-right');

    setTimeout(()=>{
      mainPage.style.display='block';
      mainPage.offsetWidth; // force reflow
      mainPage.classList.add('visible');

      loveMusic.play();
      startFloatingHearts();
      startConfetti();
      startDaysCounter();
      displaySweetMessages();
      startCupidArrows();
      fadeInMediaSequentially();
      startLoveBubbles();
      startAmbientGlow();

      curtains.style.display='none';
    },1000);
  });

  // ---- FUNCTIONS ----

  function startFloatingHearts(){ setInterval(()=>{
    const heart=document.createElement('div');
    heart.className='heart';
    heart.style.left=Math.random()*100+'vw';
    const size=20+Math.random()*20;
    heart.style.width=size+'px';
    heart.style.height=size+'px';
    heart.style.animationDuration=3+Math.random()*3+'s';
    document.body.appendChild(heart);
    setTimeout(()=>heart.remove(),6000);
  },300);}

  function startConfetti(){ setInterval(()=>{
    const confetti=document.createElement('div');
    confetti.className='confetti';
    confetti.style.left=Math.random()*100+'vw';
    confetti.style.background=['#ffb6c1','#ffe4e1','#d8bfd8'][Math.floor(Math.random()*3)];
    document.body.appendChild(confetti);
    setTimeout(()=>confetti.remove(),5000);
  },200);}

  function startDaysCounter(){
    const counter=document.getElementById('daysCounter');
    const startDate=new Date("2025-07-26");
    function updateCounter(){
      const now=new Date();
      const diff=now-startDate;
      const days=Math.floor(diff/(1000*60*60*24));
      counter.textContent=`${days} days together 💖 Every day with you is magical`;
    }
    updateCounter(); setInterval(updateCounter,1000*60*60);
  }

  function displaySweetMessages(){
    const sweetDiv=document.getElementById('sweetMessages');
    const messages=[
      "You make my heart flutter every day","Being with you is my favorite place in the world",
      "Your smile is my sunshine","Every moment with you is magical","I love you more than words can say",
      "You are my sunshine in every storm","Your laugh lights up my life","Forever yours, my love",
      "You complete my world","Every day with you is a dream","I adore you endlessly","You are my sweetest joy",
      "My heart beats for you","Your love is my treasure","You make life beautiful","You are my everything",
      "You are my heartbeat","Being with you feels like home","You are my favorite hello","You are my endless smile",
      "You make my soul dance","Life is brighter with you","You are my perfect moment","Your love is my magic",
      "Every glance from you is a gift","I cherish you always","You are my warmest hug","With you, I am complete",
      "You are my sweet melody","I love every little thing about you","You are my heart’s desire","Together forever, Imami"
    ];
    sweetDiv.innerHTML = messages.join('<br>');
  }

  function startCupidArrows(){ setInterval(()=>{
    const arrow=document.createElement('div');
    arrow.className='cupid-arrow';
    arrow.style.left=Math.random()*100+'vw';
    arrow.style.top=Math.random()*50+'vh';
    arrow.style.width=40+Math.random()*20+'px';
    arrow.style.height=4+Math.random()*2+'px';
    document.getElementById('cupidContainer').appendChild(arrow);
    setTimeout(()=>arrow.remove(),3000);
  },800);}

  function fadeInMediaSequentially(){
    const mediaItems=document.querySelectorAll('.media-item');
    mediaItems.forEach((item,index)=>{
      setTimeout(()=>{
        item.style.opacity=1;
        item.classList.add('fade-in','heartbeat');
      },index*600);
    });
  }

  function startLoveBubbles(){
    const container=document.getElementById('bubblesContainer');
    setInterval(()=>{
      const bubble=document.createElement('div');
      bubble.className='bubble';
      bubble.style.left=Math.random()*100+'vw';
      const size=10+Math.random()*20;
      bubble.style.width=size+'px';
      bubble.style.height=size+'px';
      bubble.style.animationDuration=(5+Math.random()*5)+'s';
      container.appendChild(bubble);
      setTimeout(()=>bubble.remove(),10000);
    },200);
  }

  function startAmbientGlow(){
    const glowContainer=document.getElementById('ambientGlow');
    setInterval(()=>{
      const heart=document.createElement('div');
      heart.className='pulse-heart';
      heart.style.left=Math.random()*100+'vw';
      heart.style.top=Math.random()*100+'vh';
      heart.style.width=20+Math.random()*40+'px';
      heart.style.height=heart.style.width;
      heart.style.animationDuration=(5+Math.random()*5)+'s';
      glowContainer.appendChild(heart);
      setTimeout(()=>heart.remove(),10000);
    },500);
  }

});
