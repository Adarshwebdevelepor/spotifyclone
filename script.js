console.log("Welcome to spotify");
let songindex=0;

let songs=[
    {songname:"1.mp3",
        filepath:"songs/1.mp3"
    },
    {songname:"2.mp3",
        filepath:"songs/2.mp3"
    },
    {songname:"3.mp3",
        filepath:"songs/3.mp3"
    },
    {songname:"4.mp3",
        filepath:"songs/4.mp3"
    },
    {songname:"5.mp3",
        filepath:"songs/5.mp3"
    },
    {songname:"6.mp3",
        filepath:"songs/6.mp3"
    },
    {songname:"7.mp3",
        filepath:"songs/7.mp3"
    },
    {songname:"8.mp3",
        filepath:"songs/8.mp3"
    },
    {songname:"9.mp3",
        filepath:"songs/9.mp3"
    }
]

let songclicked=document.querySelectorAll(".clk");
let audioElement=new Audio();
let prev;
let masterplay=document.querySelector("#masterplay");
let progress=document.getElementById("progress");
let gfg=document.querySelector("#gfg");


songclicked.forEach((icon,index)=>{
    icon.addEventListener("click",()=>{
        songindex=index;
        if(audioElement.paused||audioElement.currentTime<=0){
            prev=icon;
            audioElement.src=songs[index].filepath;
            audioElement.play();
            masterplay.classList.remove("fa-circle-play");
            masterplay.classList.add("fa-solid","fa-pause");
            gfg.style.opacity=1;
            prev.classList.remove("fa-circle-play");
            prev.classList.add("fa-solid","fa-pause");
        }
        else if(prev==icon){
            prev.classList.remove("fa-solid","fa-pause");
            prev.classList.add("fa-circle-play");
            audioElement.pause();
            masterplay.classList.remove("fa-solid","fa-pause");
            masterplay.classList.add("fa-circle-play");
            audioElement.pause();
            gfg.style.opacity=0;
        }
        else{
            prev.classList.remove("fa-solid","fa-pause");
            prev.classList.add("fa-circle-play");
            prev=icon;
            audioElement.src=songs[index].filepath; 
            prev.classList.remove("fa-circle-play");
            prev.classList.add("fa-solid","fa-pause");
            audioElement.play();
        }
    })
})

audioElement.addEventListener("loadedmetadata",()=>{
    progress.max=audioElement.duration;
})

progress.addEventListener("input",()=>{
    audioElement.currentTime=progress.value;
})

audioElement.addEventListener("timeupdate",()=>{
    console.log("timeupdated");
    //update seekbar
    progress.value=audioElement.currentTime;
})

audioElement.addEventListener("ended",()=>{
    masterplay.classList.remove("fa-solid","fa-pause");
    masterplay.classList.add("fa-circle-play");
    progress.value=0;
    gfg.style.opacity=0;
})

let playicon=document.querySelectorAll(".clk");

let farword=document.querySelector("#far");
farword.addEventListener("click",()=>{
    if(songindex<songs.length-1) {
        playicon[songindex].classList.remove("fa-pause");
        playicon[songindex].classList.add("fa-circle-play");
        songindex=songindex+1;
        audioElement.src=songs[songindex].filepath;
        audioElement.play();
        playicon[songindex].classList.remove("fa-circle-play");
        playicon[songindex].classList.add("fa-solid","fa-pause");
        masterplay.classList.add("fa-solid","fa-pause");
        prev=playicon[songindex];
    }
})

let backword=document.querySelector("#prev");
backword.addEventListener("click",()=>{
    if(songindex>0){
        playicon[songindex].classList.remove("fa-pause");
        playicon[songindex].classList.add("fa-circle-play");
        songindex=songindex-1;
        audioElement.src=songs[songindex].filepath;
        audioElement.play();
        playicon[songindex].classList.remove("fa-circle-play");
        playicon[songindex].classList.add("fa-solid","fa-pause");
        masterplay.classList.add("fa-solid","fa-pause");
        prev=playicon[songindex];
    }
})

masterplay.addEventListener("click",()=>{
    if(!audioElement.src){return;}
    else if(audioElement.paused||audioElement.currentTime<=0){
        console.log("clicked");
        audioElement.play();
        masterplay.classList.remove("fa-circle-play");
        masterplay.classList.add("fa-solid","fa-pause");
        playicon[songindex].classList.remove("fa-circle-play");
        playicon[songindex].classList.add("fa-solid","fa-pause");
        gfg.style.opacity=1;
    }
    else{
        masterplay.classList.remove("fa-solid","fa-pause");
        masterplay.classList.add("fa-circle-play");
        playicon[songindex].classList.remove("fa-pause");
        playicon[songindex].classList.add("fa-circle-play");
        audioElement.pause();
        gfg.style.opacity=0;
    }
})

const color=[0,1,2,3,4,5,6,7,8,9,'A','B','C','D','E','F'];
function changecolor(){
    let nc="#";
    for(let i=0;i<6;i++){
        let x=Math.floor(Math.random()*16);
        nc=nc+color[x];
    }
    document.body.style.backgroundColor=nc;
}

setInterval(changecolor,1000);

