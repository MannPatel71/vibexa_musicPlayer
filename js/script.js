console.log("Hello!");
let currentSong = new Audio();
let songs;
let currFolder;

function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) {
        return "00:00";
    }

    let minutes = Math.floor(seconds / 60)
        .toString()
        .padStart(2, "0");

    let remainingSeconds = Math.floor(seconds % 60)
        .toString()
        .padStart(2, "0");

    return `${minutes}:${remainingSeconds}`;
}

async function getSongs(folder) {
    currFolder = folder;

    let response = await fetch(`/${folder}/info.json`);
    let data = await response.json();

    songs = data.songs;

    let songUl = document.querySelector(".songList ul");
    songUl.innerHTML = "";

    for (const song of songs) {
        songUl.innerHTML += `
        <li>
            <img class="invert" src="svg/music.svg" alt="">
            <div>
                <div class="bigName">${song.replaceAll("%20"," ")}</div>
                <div>Mann</div>
            </div>
            <span>Play Now</span>
            <img class="invert" src="svg/play.svg" alt="">
        </li>`;
    }

    Array.from(songUl.getElementsByTagName("li")).forEach((e) => {
        e.addEventListener("click", () => {
            playSong(e.querySelector(".bigName").innerHTML);
        });
    });

    return songs;
}

function playSong(track,pause=false){
    //let audio = new Audio("/songs/"+track)
    currentSong.src = `/${currFolder}/` + track
    if(!pause){
        currentSong.play();
        play.src = "svg/pause.svg"
    }
    document.querySelector(".songinfo").innerHTML = decodeURI(track)
    document.querySelector(".songtime").innerHTML = "00:00/00:00"
} 

async function displayAlbums() {

    let response = await fetch("/songs/albums.json");
    let folders = await response.json();

    let cardContainer = document.querySelector(".cardContainer");

    for (let folder of folders) {

        let res = await fetch(`/songs/${folder}/info.json`);
        let data = await res.json();

        cardContainer.innerHTML += `
        <div data-folder="${folder}" class="card">
            <div class="play">
                <svg width="16" height="16" viewBox="0 0 24 24"
                     fill="none"
                     xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 20V4L19 12L5 20Z"
                          stroke="#141B34"
                          fill="#000"
                          stroke-width="1.5"
                          stroke-linejoin="round"/>
                </svg>
            </div>

            <img src="/songs/${folder}/cover.jpg" alt="">
            <h2>${data.title}</h2>
            <p>${data.description}</p>
        </div>`;
    }

    Array.from(document.getElementsByClassName("card")).forEach(card => {
        card.addEventListener("click", async () => {

            songs = await getSongs(`songs/${card.dataset.folder}`);

            playSong(songs[0]);
        });
    });
}

async function main() {
    songs = await getSongs("songs/ncs")
    // console.log(songs);
    playSong(songs[0],true)

    //Display All the albums on page
    displayAlbums()

    //Attach an event listner to play,next and previous.
    play.addEventListener("click",()=>{
        if(currentSong.paused){
            currentSong.play()
            play.src = "svg/pause.svg"
        }else{
            currentSong.pause()
            play.src = "svg/play.svg"
        }
    })


    //Listen for timeUpdate event
    currentSong.addEventListener("timeupdate",()=>{
        document.querySelector(".songtime").innerHTML = 
        `${formatTime(currentSong.currentTime)}/${formatTime(currentSong.duration)}`
        document.querySelector(".circle").style.left = 
        (currentSong.currentTime/currentSong.duration) * 100 + "%"
    })

    //Add an event listener to seekbar
    document.querySelector(".seekbar").addEventListener("click",e=>{
        // console.log(e.target.getBoundingClientRect(),e.offsetX,);
        let percent = e.offsetX/e.target.getBoundingClientRect().width
        document.querySelector(".circle").style.left = (percent) * 100 + "%"
        currentSong.currentTime = percent*currentSong.duration
    })

    //Add an event listener for hamburger
    document.querySelector(".hamburger").addEventListener("click",()=>{
        document.querySelector(".left").style.left = "0"
    })

    //Add an event listener for close
    document.querySelector(".close").addEventListener("click",()=>{
        document.querySelector(".left").style.left = "-100%"
    })

    document.querySelector(".vibexaPlaylist").addEventListener("click",()=>{
        document.querySelector(".left").style.left = "-100%"
    })

    //Add an event listener to previous.
        previous.addEventListener("click",()=>{
            let index = songs.indexOf(currentSong.src.split("/").splice(-1)[0])
            if((index-1) >= 0){
                playSong(songs[index - 1])
            }
        })
    
    //Add an event listener to next.
    next.addEventListener("click",()=>{
        let index = songs.indexOf(currentSong.src.split("/").splice(-1)[0])
        if((index+1) < songs.length){
            playSong(songs[index+1])
        }
    })
    const volumeBar = document.getElementById("voice");
    console.log(volumeBar);
    const volumeIcon = document.querySelector(".volume img");

    document.addEventListener("keydown", (e) => {
        if (e.key === "ArrowUp") {
            e.preventDefault();
    
            currentSong.volume = Math.min(currentSong.volume + 0.1, 1);
            volumeBar.value = currentSong.volume * 100;

            if (currentSong.volume > 0) {
                volumeIcon.src = "svg/volume.svg";
            }
        }
    
        if (e.key === "ArrowDown") {
            e.preventDefault();
    
            currentSong.volume = Math.max(currentSong.volume - 0.1, 0);
            volumeBar.value = currentSong.volume * 100;

            if (currentSong.volume === 0) {
                volumeIcon.src = "svg/mute.svg";
            } else {
                volumeIcon.src = "svg/volume.svg";
            }
        }
    });

    //Add an event listener to sound bar.
    document.querySelector(".soundbar").getElementsByTagName("input")[0].addEventListener("change",(e)=>{
        currentSong.volume = (parseInt(e.target.value))/100
    })

    
    document.addEventListener("keydown", (e) => {
        switch (e.key) {
            case "ArrowRight":
                e.preventDefault();
                // Increase current time by 10 seconds
                currentSong.currentTime = Math.min(
                    currentSong.currentTime + 10,
                    currentSong.duration
                );
                
            break;
    
            case "ArrowLeft":
                e.preventDefault();
                // Decrease current time by 10 seconds
                currentSong.currentTime = Math.max(
                    currentSong.currentTime - 10,
                    0
                );
                break;
        }
    });
    
    //Add event listener to mute the track
    document.querySelector(".volume").getElementsByTagName("img")[0]
    .addEventListener("click",e=>{
        if(e.target.src.includes("svg/volume.svg")){
            e.target.src = e.target.src.replace("svg/volume.svg","svg/mute.svg")
            currentSong.volume = 0;
            document.querySelector(".soundbar").getElementsByTagName("input")[0].value = 0;
        }else{
            e.target.src = e.target.src.replace("svg/mute.svg","svg/volume.svg")
            currentSong.volume = 0.2;
            document.querySelector(".soundbar").getElementsByTagName("input")[0].value = 20;
        }
    })

    //Add event listener to play and pause the song with spacebar.
    document.addEventListener("keydown",e=>{
        if(e.code === "Space"){
            e.preventDefault();
            console.log("Spacebar is pressed");
            if(currentSong.paused){
                currentSong.play()
                play.src = "svg/pause.svg"
                console.log(play.src);
                
            }else{
                currentSong.pause()
                play.src = "svg/play.svg"
            }
        }
    })
}
main()