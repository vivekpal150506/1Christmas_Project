(function() {
    // ---------- PAGE NAVIGATION (SPA style) ----------
    const pages = {
        home: document.getElementById('homePage'),
        wishes: document.getElementById('wishesPage'),
        greeting: document.getElementById('greetingPage'),
        tune: document.getElementById('tunePage')
    };

    function showPage(pageId) {
        // hide all pages
        Object.values(pages).forEach(p => p.classList.add('hidden'));
        if (pages[pageId]) {
            pages[pageId].classList.remove('hidden');
        }
        // update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            if (link.dataset.page === pageId) {
                link.style.background = 'rgba(241, 196, 15, 0.25)';
                link.style.borderColor = '#f1c40f';
            } else {
                link.style.background = 'transparent';
                link.style.borderColor = 'transparent';
            }
        });
    }

    // attach event listeners to all elements with data-page
    document.querySelectorAll('[data-page]').forEach(el => {
        el.addEventListener('click', (e) => {
            e.preventDefault();
            const page = el.dataset.page;
            if (page && pages[page]) {
                showPage(page);
            }
        });
    });

    // initial active style for home nav
    const homeNav = document.querySelector('.nav-link[data-page="home"]');
    if (homeNav) {
        homeNav.style.background = 'rgba(241, 196, 15, 0.25)';
        homeNav.style.borderColor = '#f1c40f';
    }

    // ---------- COUNTDOWN ----------
    function updateCountdown() {
        const now = new Date();
        let christmas = new Date(now.getFullYear(), 11, 25); // Dec 25
        if (now > christmas) {
            christmas = new Date(now.getFullYear() + 1, 11, 25);
        }
        const diff = christmas - now;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff % (86400000)) / 3600000);
        const minutes = Math.floor((diff % 3600000) / 60000);
        const seconds = Math.floor((diff % 60000) / 1000);

        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    setInterval(updateCountdown, 1000);

    // ---------- SOUND: "Ha ha ha! Merry Christmas!" ----------
    const playGreetingBtn = document.getElementById('playGreetingSound');
    if (playGreetingBtn) {
        playGreetingBtn.addEventListener('click', () => {
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const now = audioCtx.currentTime;

            // three 'ha' tones + 'Merry Christmas'
            const notes = [440, 440, 440, 660, 880, 880, 660, 880];
            const durations = [0.08, 0.08, 0.08, 0.12, 0.12, 0.12, 0.12, 0.2];
            notes.forEach((freq, i) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'sine';
                osc.frequency.value = freq;
                gain.gain.value = 0.15;
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(now + i * 0.12);
                osc.stop(now + i * 0.12 + durations[i]);
            });

            playGreetingBtn.innerHTML = '<i class="fas fa-check"></i> Sound played!';
            setTimeout(() => {
                playGreetingBtn.innerHTML = '<i class="fas fa-volume-up"></i> Play "Ha ha ha! Merry Christmas!"';
            }, 1500);
        });
    }

    // ---------- PLAY CHRISTMAS TUNE (dropdown) ----------
    const playTuneBtn = document.getElementById('playTuneBtn');
    if (playTuneBtn) {
        playTuneBtn.addEventListener('click', () => {
            const selected = document.getElementById('tuneDropdown').value;
            const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
            const now = audioCtx.currentTime;

            let melody = [];
            if (selected === 'jingle') {
                melody = [659, 659, 659, 659, 659, 659, 659, 523, 587, 659, 587, 659, 659, 659, 659, 659, 659, 659, 523, 587, 659, 587, 659];
            } else if (selected === 'silent') {
                melody = [659, 587, 523, 587, 659, 659, 659, 587, 587, 587, 659, 783, 783];
            } else if (selected === 'feliz') {
                melody = [523, 523, 659, 659, 783, 783, 659, 587, 523, 523, 659, 659, 783, 783, 659];
            } else {
                melody = [659, 659, 659, 523, 659, 659, 659, 523, 659, 659, 659, 659, 523, 523, 523];
            }

            melody.forEach((freq, idx) => {
                const osc = audioCtx.createOscillator();
                const gain = audioCtx.createGain();
                osc.type = 'triangle';
                osc.frequency.value = freq;
                gain.gain.value = 0.2;
                osc.connect(gain);
                gain.connect(audioCtx.destination);
                osc.start(now + idx * 0.18);
                osc.stop(now + idx * 0.18 + 0.15);
            });

            playTuneBtn.innerHTML = '<i class="fas fa-music"></i> Playing...';
            setTimeout(() => {
                playTuneBtn.innerHTML = '<i class="fas fa-play"></i> Play selected tune';
            }, 1800);
        });
    }
})();