/**
 * CLONE ASTROLOGICO - APP.JS
 * Funil: testeastrologico.misteriosdaalma.com
 * Reconstrução vanilla JS do quiz astrológico Vue2
 */

(function() {
    'use strict';

    // ========== STATE ==========
    const state = {
        currentStep: 1,
        signValue: null,
        signValueFormatted: null,
        signValueFoto: null,
        monthValue: null,
        monthNameValue: null,
        dayValue: null,
        decadeValue: null,
        yearValue: null,
        genderValue: null,
        civilStatusValue: null,
        desafioValue: null,
        firstName: null,
        ageUserValue: null,
        audioPlayer: null,
        isPlaying: false,
        isMuted: false,
        animationFrames: [],
        currentPhase: 'p1',
        captionInterval: null,
        backgroundVSL: true
    };

    // ========== SIGN DATA ==========
    const signs = [
        { id: 'aries', name: 'Áries', dates: '21/03 - 19/04', img: './img/aries.png', startMonth: 3, startDay: 21, endMonth: 4, endDay: 19 },
        { id: 'touro', name: 'Touro', dates: '20/04 - 20/05', img: './img/touro.png', startMonth: 4, startDay: 20, endMonth: 5, endDay: 20 },
        { id: 'gemeos', name: 'Gêmeos', dates: '21/05 - 20/06', img: './img/gemeos.png', startMonth: 5, startDay: 21, endMonth: 6, endDay: 20 },
        { id: 'cancer', name: 'Câncer', dates: '21/06 - 22/07', img: './img/cancer.png', startMonth: 6, startDay: 21, endMonth: 7, endDay: 22 },
        { id: 'leao', name: 'Leão', dates: '23/07 - 22/08', img: './img/leao.png', startMonth: 7, startDay: 23, endMonth: 8, endDay: 22 },
        { id: 'virgem', name: 'Virgem', dates: '23/08 - 22/09', img: './img/virgem.png', startMonth: 8, startDay: 23, endMonth: 9, endDay: 22 },
        { id: 'libra', name: 'Libra', dates: '23/09 - 22/10', img: './img/libra.png', startMonth: 9, startDay: 23, endMonth: 10, endDay: 22 },
        { id: 'escorpiao', name: 'Escorpião', dates: '23/10 - 21/11', img: './img/escorpiao.png', startMonth: 10, startDay: 23, endMonth: 11, endDay: 21 },
        { id: 'sagitario', name: 'Sagitário', dates: '22/11 - 21/12', img: './img/sagitario.png', startMonth: 11, startDay: 22, endMonth: 12, endDay: 21 },
        { id: 'capricornio', name: 'Capricórnio', dates: '22/12 - 19/01', img: './img/capricornio.png', startMonth: 12, startDay: 22, endMonth: 1, endDay: 19 },
        { id: 'aquario', name: 'Aquário', dates: '20/01 - 18/02', img: './img/aquario.png', startMonth: 1, startDay: 20, endMonth: 2, endDay: 18 },
        { id: 'peixes', name: 'Peixes', dates: '19/02 - 20/03', img: './img/peixes.png', startMonth: 2, startDay: 19, endMonth: 3, endDay: 20 }
    ];

    const months = [
        { value: 1, name: 'Janeiro' }, { value: 2, name: 'Fevereiro' },
        { value: 3, name: 'Março' }, { value: 4, name: 'Abril' },
        { value: 5, name: 'Maio' }, { value: 6, name: 'Junho' },
        { value: 7, name: 'Julho' }, { value: 8, name: 'Agosto' },
        { value: 9, name: 'Setembro' }, { value: 10, name: 'Outubro' },
        { value: 11, name: 'Novembro' }, { value: 12, name: 'Dezembro' }
    ];

    const formatSignName = {
        aries: 'Áries', touro: 'Touro', gemeos: 'Gêmeos', cancer: 'Câncer',
        leao: 'Leão', virgem: 'Virgem', libra: 'Libra', escorpiao: 'Escorpião',
        sagitario: 'Sagitário', capricornio: 'Capricórnio', aquario: 'Aquário', peixes: 'Peixes'
    };

    // ========== UTILITY FUNCTIONS ==========
    function getAgeUser() {
        const now = new Date();
        const year = now.getFullYear();
        const month = now.getMonth();
        const day = now.getDate();
        let age = year - state.yearValue;
        if (state.monthValue > month) age -= 1;
        if (state.monthValue === month && state.dayValue > day) age -= 1;
        return age;
    }

    function getAgeUserFormat(age) {
        if (age < 30) return '20';
        if (age < 40) return '30';
        if (age < 50) return '40';
        if (age < 60) return '50';
        return '60';
    }

    function getCharCivilStatus(status) {
        if (status === 'casado' || status === 'namorando' || status === 'noivo') return 'c';
        return 's';
    }

    function getDaysInMonth(month) {
        const year = state.yearValue || 2000;
        return new Date(year, month, 0).getDate();
    }

    function updateProgressBar() {
        const totalSteps = 8;
        const progress = (state.currentStep / totalSteps) * 100;
        const fill = document.getElementById('progress-fill');
        if (fill) fill.style.width = progress + '%';
    }

    function replacePlaceholders(content) {
        if (!content) return content;
        let result = content;
        result = result.replace(/\[nome\]/g, state.firstName || 'Visitante');
        result = result.replace(/\[data-nascimento\]/g,
            `${state.dayValue}/${(state.monthValue + 1).toString().padStart(2, '0')}/${state.yearValue}`);
        result = result.replace(/\[signo\]/g, state.signValueFormatted || '');
        result = result.replace(/\[signo-foto\]/g, state.signValueFoto || state.signValue || 'aries');
        return result;
    }

    // ========== STEP RENDERING ==========
    function showStep(step) {
        document.querySelectorAll('.step').forEach(s => s.classList.add('hide'));
        const target = document.getElementById('step-' + step);
        if (target) {
            target.classList.remove('hide');
            target.style.animation = 'fadeInUp 0.4s ease';
        }
        state.currentStep = step;
        updateProgressBar();
    }

    function goBack() {
        if (state.currentStep > 1) {
            showStep(state.currentStep - 1);
        }
    }

    // ========== STEP 1: SIGN SELECTION ==========
    function selectSign(sign) {
        state.signValue = sign.id;
        state.signValueFormatted = formatSignName[sign.id] || sign.name;
        state.signValueFoto = sign.id;
        showStep(2);
        renderStep2();
    }

    // ========== STEP 2: DAY SELECTION ==========
    function renderStep2() {
        const container = document.getElementById('day-grid-container');
        if (!container) return;

        const sign = signs.find(s => s.id === state.signValue);
        if (!sign) return;

        let html = '';
        const month1 = months.find(m => m.value === sign.startMonth);
        const daysInMonth1 = getDaysInMonth(sign.startMonth);
        html += `<div class="dc48194"><div class="header31283"><h4>${month1.name}</h4></div>`;
        html += '<ul class="ls318329">';
        for (let d = sign.startDay; d <= daysInMonth1; d++) {
            html += `<li onclick="window.quizApp.selectDay(${sign.startMonth}, ${d})">${d}</li>`;
        }
        html += '</ul></div>';

        const month2 = months.find(m => m.value === sign.endMonth);
        html += `<div class="dc48194"><div class="header31283"><h4>${month2.name}</h4></div>`;
        html += '<ul class="ls318329">';
        for (let d = 1; d <= sign.endDay; d++) {
            html += `<li onclick="window.quizApp.selectDay(${sign.endMonth}, ${d})">${d}</li>`;
        }
        html += '</ul></div>';

        container.innerHTML = html;
    }

    function selectDay(month, day) {
        state.monthValue = month - 1;
        state.monthNameValue = months.find(m => m.value === month).name;
        state.dayValue = day;
        showStep(3);
    }

    // ========== STEP 3: DECADE SELECTION ==========
    function selectDecade(decade) {
        state.decadeValue = decade;
        showStep(4);
        renderStep4(decade);
    }

    // ========== STEP 4: YEAR SELECTION ==========
    function renderStep4(decade) {
        const container = document.getElementById('year-grid-container');
        if (!container) return;
        let html = '';
        for (let y = decade; y < decade + 10; y++) {
            html += `<div class="year-grid-item"><button class="year-button" onclick="window.quizApp.selectYear(${y})">${y}</button></div>`;
        }
        container.innerHTML = html;
    }

    function selectYear(year) {
        state.yearValue = year;
        showStep(5);
    }

    // ========== STEP 5: CIVIL STATUS ==========
    function selectCivilStatus(status) {
        state.civilStatusValue = status;
        showStep(6);
    }

    // ========== STEP 6: DESAFIO ==========
    function selectDesafio(desafio) {
        state.desafioValue = desafio;
        showStep(7);
    }

    // ========== STEP 7: GENDER ==========
    function selectGender(gender) {
        state.genderValue = gender;
        showStep(8);
    }

    // ========== STEP 8: NAME ==========
    function submitName() {
        const input = document.getElementById('name-input');
        if (!input || !input.value.trim()) {
            showAlert('Por favor, insira seu nome.');
            return;
        }
        state.firstName = input.value.trim();
        startLoading();
    }

    // ========== LOADING ==========
    function startLoading() {
        showStep('loading');
        setTimeout(() => {
            showWarningModal();
        }, 5500);
    }

    // ========== WARNING MODAL ==========
    function showWarningModal() {
        document.getElementById('step-loading').classList.add('hide');
        const modal = document.getElementById('warning-modal');
        modal.classList.remove('hide');
    }

    function startAudioExperience() {
        document.getElementById('warning-modal').classList.add('hide');
        startPhase1();
    }

    // ========== PHASE 1: PERSONALIZED AUDIO + ANIMATION ==========
    async function startPhase1() {
        const section = document.getElementById('animation-section');
        section.classList.remove('hide');

        const genderChar = state.genderValue === 'masculino' ? 'h' : 'm';
        state.ageUserValue = getAgeUser();
        const ageFormat = getAgeUserFormat(state.ageUserValue);
        const civilChar = getCharCivilStatus(state.civilStatusValue);

        const audioPath = `./audio/p1/${genderChar}_${ageFormat}_${civilChar}.mp3`;
        const animPath = `./animations/p1/${genderChar}_${ageFormat}_${civilChar}.json`;

        try {
            const animResponse = await fetch(animPath);
            const animData = await animResponse.json();
            state.animationFrames = animData;
        } catch(e) {
            console.log('Animation JSON not found, using defaults');
            state.animationFrames = [];
        }

        // Setup audio
        state.audioPlayer = document.getElementById('audio-player');
        state.audioPlayer.src = audioPath;
        state.audioPlayer.play().catch(e => console.log('Audio play error:', e));
        state.isPlaying = true;
        updatePlayButton();

        // Start animation timeline
        startAnimationTimeline();

        // Listen for audio end to transition to phase 2
        state.audioPlayer.onended = function() {
            transitionToPhase2();
        };
    }

    // ========== TRANSITION TO PHASE 2 ==========
    function transitionToPhase2() {
        // Hide animation section, show phase 2 transition
        if (state.captionInterval) clearInterval(state.captionInterval);
        const display = document.getElementById('animation-display');
        if (display) display.innerHTML = '';

        // Start phase 2 directly
        startPhase2();
    }

    // ========== PHASE 2: DESAFIO AUDIO + ANIMATION ==========
    async function startPhase2() {
        state.currentPhase = 'p2';
        let audioName;
        const civilChar = getCharCivilStatus(state.civilStatusValue);

        if (state.desafioValue === 'felicidade') audioName = 'felicidade';
        else if (state.desafioValue === 'saude') audioName = 'saude';
        else if (state.desafioValue === 'financas') audioName = 'dinheiro';
        else if (state.desafioValue === 'amor') {
            if (civilChar === 'c') {
                audioName = state.genderValue === 'masculino' ? 'h_casado' : 'm_casada';
            } else {
                audioName = state.genderValue === 'masculino' ? 'h_solteiro' : 'm_solteira';
            }
        } else {
            audioName = 'dinheiro';
        }

        const audioPath = `./audio/p2/${audioName}.mp3`;
        const animPath = `./animations/p2/${audioName}.json`;

        try {
            const animResponse = await fetch(animPath);
            const animData = await animResponse.json();
            state.animationFrames = animData;
        } catch(e) {
            console.log('P2 Animation JSON not found');
            state.animationFrames = [];
        }

        state.audioPlayer.src = audioPath;
        state.audioPlayer.play().catch(e => console.log('Audio play error:', e));
        state.isPlaying = true;
        updatePlayButton();

        // Restart animation timeline
        startAnimationTimeline();

        // Listen for audio end to show CTA
        state.audioPlayer.onended = function() {
            showCTA();
        };
    }

    // ========== ANIMATION TIMELINE ==========
    function startAnimationTimeline() {
        const container = document.getElementById('animation-display');
        if (!container) return;
        container.innerHTML = '';

        if (state.animationFrames.length === 0) return;

        // Create frame elements
        state.animationFrames.forEach((frame, index) => {
            if (frame.type === 'form') return;

            const el = document.createElement('div');
            el.className = 'frame';
            el.id = 'frame-' + index;
            el.style.opacity = '0';
            el.style.position = 'absolute';
            el.style.top = '50%';
            el.style.left = '50%';
            el.style.transform = 'translate(-50%, -50%)';
            el.style.transition = 'opacity 0.8s ease';
            el.style.width = '100%';
            el.style.maxWidth = '400px';
            el.style.textAlign = 'center';

            if (frame.type === 'title') {
                let content = frame.content || '';
                content = replacePlaceholders(content);
                el.innerHTML = `<div style="padding: 20px;">${content}</div>`;
                el.style.fontSize = '1.5rem';
                el.style.fontWeight = '600';
                el.style.color = '#fff';
                el.style.lineHeight = '1.4';
            } else if (frame.type === 'image') {
                const img = document.createElement('img');
                let imgSrc = frame.content;
                // Replace placeholders in image paths
                imgSrc = replacePlaceholders(imgSrc);
                // Fix relative paths
                if (imgSrc.startsWith('../')) {
                    imgSrc = './' + imgSrc.substring(3);
                }
                img.src = imgSrc;
                img.style.maxWidth = '80vw';
                img.style.maxHeight = '60vh';
                img.style.width = '350px';
                img.style.objectFit = 'contain';
                img.style.borderRadius = '8px';
                img.onerror = function() { this.style.display = 'none'; };
                el.appendChild(img);
                el.classList.add('image');
            }

            container.appendChild(el);
        });

        // Schedule animations based on audio time
        if (state.captionInterval) clearInterval(state.captionInterval);
        state.captionInterval = setInterval(() => {
            if (!state.audioPlayer) return;
            const currentTime = Math.floor(state.audioPlayer.currentTime);
            updateAnimationFrame(currentTime);
        }, 250);
    }

    function updateAnimationFrame(currentTime) {
        state.animationFrames.forEach((frame, index) => {
            if (frame.type === 'form') return;
            const el = document.getElementById('frame-' + index);
            if (!el) return;

            const effects = frame.efects || [];
            if (effects.length < 2) {
                // If no effects, hide it
                el.style.opacity = '0';
                return;
            }

            const showTime = effects[0].time || 0;
            const hideTime = effects[1].time || showTime + 5;

            if (currentTime >= showTime && currentTime <= hideTime) {
                el.style.opacity = '1';
                el.style.zIndex = '10';
            } else {
                el.style.opacity = '0';
                el.style.zIndex = '1';
            }
        });
    }

    // ========== AUDIO CONTROLS ==========
    function togglePlay() {
        if (!state.audioPlayer) return;
        if (state.isPlaying) {
            state.audioPlayer.pause();
            state.isPlaying = false;
        } else {
            state.audioPlayer.play();
            state.isPlaying = true;
        }
        updatePlayButton();
    }

    function toggleMute() {
        if (!state.audioPlayer) return;
        state.isMuted = !state.isMuted;
        state.audioPlayer.muted = state.isMuted;
        updateMuteButton();
    }

    function updatePlayButton() {
        const btn = document.getElementById('btn-play-pause');
        if (btn) {
            btn.innerHTML = state.isPlaying
                ? '<img src="./img/pause.png" alt="Pause" style="width:24px;height:24px;filter:brightness(0) invert(1);">'
                : '<img src="./img/stop.png" alt="Play" style="width:24px;height:24px;filter:brightness(0) invert(1);">';
        }
    }

    function updateMuteButton() {
        const btn = document.getElementById('btn-mute');
        if (btn) {
            btn.textContent = state.isMuted ? '🔇' : '🔊';
        }
    }

    // ========== CTA ==========
    function showCTA() {
        if (state.captionInterval) clearInterval(state.captionInterval);
        const section = document.getElementById('animation-section');
        section.classList.add('hide');
        const cta = document.getElementById('cta-section');
        cta.classList.remove('hide');
    }

    function showVSL() {
        const cta = document.getElementById('cta-section');
        cta.classList.add('hide');
        const vsl = document.getElementById('vsl-section');
        vsl.classList.remove('hide');

        // Load ConverteAI player
        const script = document.createElement('script');
        script.src = 'https://scripts.converteai.net/0a246cdd-c6bd-48cb-b2bf-d2a8c03c2dd5/players/691b1f7b381d9df3ecddd87f/v4/player.js';
        script.async = true;
        document.head.appendChild(script);
    }

    // ========== ALERT ==========
    function showAlert(message) {
        const existing = document.querySelector('.alert-modal');
        if (existing) existing.remove();

        const alert = document.createElement('div');
        alert.className = 'alert-modal';
        alert.innerHTML = `<div style="padding:12px 20px;font-size:0.95rem;">${message}</div>`;
        alert.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);background:#ce352c;color:#fff;border-radius:8px;z-index:99999;box-shadow:0 4px 12px rgba(0,0,0,0.3);cursor:pointer;animation:fadeInUp 0.3s ease;';
        alert.onclick = () => alert.remove();
        document.body.appendChild(alert);
        setTimeout(() => alert.remove(), 3000);
    }

    // ========== PUBLIC API ==========
    window.quizApp = {
        selectSign,
        selectDay,
        selectDecade,
        selectYear,
        selectCivilStatus,
        selectDesafio,
        selectGender,
        submitName,
        goBack,
        startAudioExperience,
        togglePlay,
        toggleMute,
        showVSL
    };

    // ========== INIT ==========
    document.addEventListener('DOMContentLoaded', function() {
        updateProgressBar();
    });

})();
