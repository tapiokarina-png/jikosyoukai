// 背景の顔文字を生成
const faces = [
    "(>_<)", "(≧▽≦)","(｀・ω・´)",
    "(・∀・)","(^ω^)","(・ω・)",
    "(o´▽`o)","(´ω｀)","٩( 'ω' )و",
    "ヽ(=´▽`=)ﾉ","ヾ(｡>﹏<｡)ﾉﾞ","(っ˘ω˘ς )"
];

const bg = document.querySelector('.bg-animation');

if(bg){
    for(let i = 0; i < 50; i++){

    const star = document.createElement('span');

    // 表示する文字
    star.textContent = faces[Math.floor(Math.random() * faces.length)];

    // 横位置をランダム
    star.style.left = Math.random() * 100 + "%";

    // 出発位置をランダム
    star.style.bottom =
        (-20 - Math.random() * 500) + "px";

    // サイズをランダム
    star.style.fontSize =
        (8 + Math.random() * 12) + "px";

    // 浮遊時間をランダム
    star.style.animationDuration =
        (20 + Math.random() * 20) + "s";

    // 開始位置をランダム化
    star.style.animationDelay =
        "-" + Math.random() * 40 + "s";

    bg.appendChild(star);
    }
}

const dayLayer = document.querySelector('.time-layer--day');
const nightLayer = document.querySelector('.time-layer--night');

if (dayLayer && nightLayer) {
    function updateTimeLighting() {
        const now = new Date();
        const minuteOfDay = now.getHours() * 60 + now.getMinutes();
        const daylightPoints = [
            [0, 0],
            [300, 0],
            [420, 0.35],
            [720, 1],
            [1020, 0.6],
            [1200, 0],
            [1440, 0]
        ];
        let daylight = 0;

        for (let i = 0; i < daylightPoints.length - 1; i++) {
            const [startTime, startLevel] = daylightPoints[i];
            const [endTime, endLevel] = daylightPoints[i + 1];

            if (minuteOfDay >= startTime && minuteOfDay <= endTime) {
                const progress = (minuteOfDay - startTime) / (endTime - startTime);
                const easedProgress = progress * progress * (3 - 2 * progress);
                daylight = startLevel + (endLevel - startLevel) * easedProgress;
                break;
            }
        }

        dayLayer.style.opacity = String(daylight * 0.28);
        nightLayer.style.opacity = String((1 - daylight) * 0.65);
    }

    updateTimeLighting();
    window.setInterval(updateTimeLighting, 60_000);
    document.addEventListener('visibilitychange', () => {
        if (!document.hidden) {
            updateTimeLighting();
        }
    });
}

document.querySelectorAll('.hero h1, .hero p').forEach(element => {
    const text = element.textContent;

    element.setAttribute('aria-label', text);
    element.replaceChildren(...Array.from(text, (character, index) => {
        const letter = document.createElement('span');
        letter.className = 'hero-letter';
        letter.setAttribute('aria-hidden', 'true');
        letter.textContent = character;
        return letter;
    }));
});


// カードのフェードイン
const cards = document.querySelectorAll('.card');

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if(entry.isIntersecting){
            entry.target.classList.add('show');
        }
    });
});

cards.forEach(card => {
    observer.observe(card);
});

// カードの全画面展開
cards.forEach((card, index) => {
    card.setAttribute('aria-expanded', 'false');

    const details = card.querySelector('.card-details');
    const heading = card.querySelector('h3');
    const closeButton = document.createElement('button');

    closeButton.type = 'button';
    closeButton.className = 'card-close';
    closeButton.textContent = '×';
    closeButton.setAttribute('aria-label', '項目を閉じる');
    closeButton.hidden = true;
    card.prepend(closeButton);

    if (details) {
        details.id = `card-detail-${index + 1}`;
        details.setAttribute('aria-hidden', 'true');
        card.setAttribute('aria-controls', details.id);
    }

    if (heading) {
        heading.id = `card-heading-${index + 1}`;
        card.setAttribute('aria-labelledby', heading.id);
    }

    function closeCard(restoreFocus = true) {
        card.classList.remove('is-open');
        card.setAttribute('aria-expanded', 'false');
        card.setAttribute('role', 'button');
        card.removeAttribute('aria-modal');
        closeButton.hidden = true;
        document.body.classList.remove('detail-open');

        if (details) {
            details.setAttribute('aria-hidden', 'true');
        }

        if (restoreFocus) {
            card.focus({ preventScroll: true });
        }
    }

    function openCard() {
        cards.forEach(otherCard => {
            otherCard.classList.remove('is-open');
            otherCard.setAttribute('aria-expanded', 'false');
            otherCard.setAttribute('role', 'button');
            otherCard.removeAttribute('aria-modal');

            const otherDetails =
                otherCard.querySelector('.card-details');
            const otherCloseButton =
                otherCard.querySelector('.card-close');

            if (otherDetails) {
                otherDetails.setAttribute('aria-hidden', 'true');
            }

            if (otherCloseButton) {
                otherCloseButton.hidden = true;
            }
        });

        card.classList.add('is-open');
        card.setAttribute('aria-expanded', 'true');
        card.setAttribute('role', 'dialog');
        card.setAttribute('aria-modal', 'true');
        closeButton.hidden = false;
        document.body.classList.add('detail-open');

        if (details) {
            details.setAttribute('aria-hidden', 'false');
        }

        closeButton.focus({ preventScroll: true });
    }

    card.addEventListener('click', event => {
        if (event.target.closest('a') || event.target.closest('.card-close')) {
            return;
        }

        if (!card.classList.contains('is-open')) {
            openCard();
        }
    });

    closeButton.addEventListener('click', () => {
        closeCard();
    });

    card.addEventListener('keydown', event => {
        if (event.target !== card) {
            return;
        }

        if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            openCard();
        }
    });
});

document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') {
        return;
    }

    const openCard = document.querySelector('.card.is-open');

    if (openCard) {
        event.preventDefault();
        openCard.querySelector('.card-close').click();
    }
});

const squidTrigger = document.querySelector('#squid-trigger');

if (squidTrigger) {
    let glowTimer;

    squidTrigger.addEventListener('click', () => {
        squidTrigger.classList.add('is-glowing');
        window.clearTimeout(glowTimer);
        glowTimer = window.setTimeout(() => {
            squidTrigger.classList.remove('is-glowing');
        }, 1200);
    });
}

const musicToggle = document.querySelector('#music-toggle');
const musicStatus = document.querySelector('#music-status');

if (musicToggle && musicStatus) {
    const chords = [
        [130.81, 164.81, 196, 246.94],
        [110, 130.81, 164.81, 196],
        [87.31, 110, 130.81, 164.81],
        [98, 123.47, 146.83, 196]
    ];
    let audioContext;
    let masterGain;
    let voices = [];
    let chordIndex = 0;
    let chordTimer;
    let isPlaying = false;

    function setChord() {
        const now = audioContext.currentTime;
        chords[chordIndex].forEach((frequency, index) => {
            voices[index].frequency.setTargetAtTime(frequency, now, 2);
        });
        chordIndex = (chordIndex + 1) % chords.length;
    }

    function createAmbientSound() {
        audioContext = new AudioContext();
        masterGain = audioContext.createGain();
        masterGain.gain.value = 0;
        masterGain.connect(audioContext.destination);

        voices = chords[0].map((frequency, index) => {
            const oscillator = audioContext.createOscillator();
            const voiceGain = audioContext.createGain();
            oscillator.type = 'sine';
            oscillator.frequency.value = frequency;
            oscillator.detune.value = (index % 2 === 0) ? -3 : 3;
            voiceGain.gain.value = 0.16;
            oscillator.connect(voiceGain);
            voiceGain.connect(masterGain);
            oscillator.start();
            return oscillator;
        });
    }

    musicToggle.addEventListener('click', async () => {
        if (!audioContext) {
            createAmbientSound();
        }

        if (isPlaying) {
            isPlaying = false;
            masterGain.gain.setTargetAtTime(0, audioContext.currentTime, 0.5);
            window.clearInterval(chordTimer);
            musicToggle.setAttribute('aria-pressed', 'false');
            musicToggle.setAttribute('aria-label', '深海のラジオを再生');
            musicToggle.querySelector('span').textContent = '♫';
            musicToggle.classList.remove('is-playing');
            musicStatus.textContent = '一時停止中';
            return;
        }

        try {
            await audioContext.resume();
            isPlaying = true;
            masterGain.gain.setTargetAtTime(0.18, audioContext.currentTime, 1);
            setChord();
            chordTimer = window.setInterval(setChord, 8000);
            musicToggle.setAttribute('aria-pressed', 'true');
            musicToggle.setAttribute('aria-label', '深海のラジオを一時停止');
            musicToggle.querySelector('span').textContent = '♪';
            musicToggle.classList.add('is-playing');
            musicStatus.textContent = '深海のアンビエント';
        } catch (error) {
            musicStatus.textContent = '音楽を再生できませんでした';
            console.error('Unable to start ambient audio:', error);
        }
    });

    if (!window.AudioContext) {
        musicToggle.disabled = true;
        musicStatus.textContent = 'このブラウザーでは再生できません';
    }
}