const list = document.querySelectorAll('.music')
const stop = document.getElementById('stop')
const play = document.getElementById('play')
const music = document.querySelectorAll('.music');
const audio = document.getElementById('audio');
const volumeSlider = document.getElementById('volumeControl');
const progressBar = document.querySelector('.progress-bar');
const progressRange = document.getElementById('progressRange');

let progress = 0;
let currentText = 0;
let currentImageIndex = 0;

const images = [
    './img/1.jpg',
    './img/2.jpg',
    './img/4.jpg',
];

const musicSources = [
    './music/Evanescence - My Last Breath.mp3',
    './music/Evanescence - Bring Me To Life.mp3',
    './music/Evanescence - My Immortal.mp3'
];


/* 
for (let i = 0; i< music.length; i++){
    music[i].textContent = music[i].textContent.toUpperCase();
} */

for (let i = 1; i < list.length; i++) {
    list[i].classList.add('d-none');
}
document.getElementById('play').addEventListener('click', () => {
    audio.play();
    stop.classList.remove('d-none')
    play.classList.add('d-none')
    updateMusicListUI(currentImageIndex);

    setInterval(() => {
        if (!audio.paused && !audio.ended) {
            const progress = (audio.currentTime / audio.duration) * 100;
        } else {
            clearInterval(setInterval);
        }
    }, 200)
})

stop.addEventListener('click', () => {
    audio.pause();
    stop.classList.add('d-none');
    play.classList.remove('d-none')
})

audio.addEventListener('ended', () => {
    stop.classList.add('d-none');
    play.classList.remove('d-none');
});


const imgElement = document.querySelector('.card img');

document.getElementById('next').addEventListener('click', () => {
    if (currentText >= 0) {
        list[currentText].classList.add('d-none');
    }
    currentText = (currentText + 1) % list.length;
    list[currentText].classList.remove('d-none');

    currentImageIndex = (currentImageIndex + 1 + images.length) % images.length;
    imgElement.src = images[currentImageIndex];

    document.querySelectorAll('.music.badge.text-bg-danger').forEach((el, i) => {
        el.textContent = getMusicName(musicSources[currentImageIndex]);
    });

    audio.src = musicSources[currentImageIndex];
    audio.play();

    stop.classList.remove('d-none');
    play.classList.add('d-none');
    updateMusicListUI(currentImageIndex);
});


document.getElementById('back').addEventListener('click', () => {
    list[currentText].classList.add('d-none');

    currentText = (currentText - 1 + list.length) % list.length;
    currentImageIndex = (currentImageIndex - 1 + images.length) % images.length;

    list[currentText].classList.remove('d-none');
    imgElement.src = images[currentImageIndex];

    document.querySelectorAll('.music.badge.text-bg-danger').forEach((el, i) => {
        el.textContent = getMusicName(musicSources[currentImageIndex]);
    });

    audio.src = musicSources[currentImageIndex];
    audio.play();

    stop.classList.remove('d-none');
    play.classList.add('d-none');
    updateMusicListUI(currentImageIndex);
});

audio.addEventListener('timeupdate', () => {
    if (audio.duration) {
        progressRange.value = (audio.currentTime / audio.duration) * 100;
    }
});

progressRange.addEventListener('input', () => {
    if (audio.duration) {
        audio.currentTime = (progressRange.value / 100) * audio.duration;
    }
});


audio.volume = parseFloat(volumeSlider.value);

volumeSlider.addEventListener('input', () => {
    audio.volume = parseFloat(volumeSlider.value);
    if (audio.volume == 0) {
        document.querySelector('.fa-solid.fa-volume-high').style.display = 'none';
        document.querySelector('.fa-solid.fa-volume-xmark').style.display = 'inline';
    } else {
        document.querySelector('.fa-solid.fa-volume-high').style.display = 'inline';
        document.querySelector('.fa-solid.fa-volume-xmark').style.display = 'none';
    }
});

function getMusicName(path) {
    return path.split("/").pop().replace(".mp3", "");
}

function formatDuration(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
}


const fixedMusicSources = musicSources.map(src => {
    return src.endsWith('.mp3') ? src : `${src}.mp3`;
});

const musicListDiv = document.getElementById("musicList");

fixedMusicSources.forEach((src, index) => {
    const button = document.createElement("button");
    button.className = "btn play-list-btn d-flex align-items-center w-100 position-relative";
    button.style.gap = "10px";
    button.style.overflow = "hidden";
    button.dataset.index = index;

    const numberSpan = document.createElement("span");
    numberSpan.className = "number-icon-wrapper";
    numberSpan.innerHTML = `
        <span class="track-number">${index + 1}</span>
        <span class="play-icon" style="display:none;"><i class="fa-solid fa-play"></i></span>
    `;

    const img = document.createElement("img");
    img.src = images[index] || './img/default.jpg'; 
    img.style = "padding: 10px; border-radius: 20px; max-height: 60px; object-fit: cover;";

    const textWrapper = document.createElement("div");
    textWrapper.style = "flex-grow: 1; position: relative; overflow: hidden;";

    const nameSpan = document.createElement("span");
    nameSpan.className = "music-name";
    nameSpan.style = `
        display: block;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
        padding-right: 60px;
    `;
    nameSpan.textContent = getMusicName(src);

    const timeSpan = document.createElement("span");
    timeSpan.className = "music-time";
    timeSpan.style = `
        position: absolute;
        right: 0;
        top: 0;
        white-space: nowrap;
    `;
    timeSpan.textContent = "...";

    textWrapper.appendChild(nameSpan);
    textWrapper.appendChild(timeSpan);

    button.appendChild(numberSpan);
    button.appendChild(img);
    button.appendChild(textWrapper);
    musicListDiv.appendChild(button);

    const audioTemp = new Audio(src);
    audioTemp.addEventListener('loadedmetadata', () => {
        const duration = formatDuration(audioTemp.duration);
        timeSpan.textContent = duration;
    });

    button.addEventListener('click', function() {
        imgElement.src = images[index] || './img/default.jpg';
        document.querySelectorAll('.music.badge.text-bg-danger').forEach((el, i) => {
            el.textContent = getMusicName(musicSources[index]);
        });

        audio.src = src;
        audio.play();

        stop.classList.remove('d-none');
        play.classList.add('d-none');
        currentImageIndex = index;
        currentText = index;
        updateMusicListUI(currentImageIndex);
    });
    button.querySelector('.play-icon').addEventListener('click', function(e) {
        e.stopPropagation(); 
        button.click(); 
    });
});

function getMusicName(path) {
    return path.split("/").pop().replace(".mp3", "");
}

function formatDuration(seconds) {
    const min = Math.floor(seconds / 60);
    const sec = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${min}:${sec}`;
}

function updateMusicListUI(index) {
    document.querySelectorAll('.play-list-btn').forEach((btn, i) => {
        btn.style.background = 'none';
        btn.querySelector('.play-icon').style.display = 'none';
        btn.querySelector('.track-number').style.display = 'inline';
    });
    const selectedBtn = document.querySelectorAll('.play-list-btn')[index];
    if (selectedBtn) {
        selectedBtn.style.background = 'rgba(255,255,255,0.2)';
        selectedBtn.querySelector('.play-icon').style.display = 'inline';
        selectedBtn.querySelector('.track-number').style.display = 'none';
    }
}

window.addEventListener('DOMContentLoaded', () => {
    updateMusicListUI(currentImageIndex);
});