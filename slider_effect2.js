let nextDom=document.getElementById('next');
let prevDom=document.getElementById('prev');
let carouselDom =document.querySelector('.carousel');
let listitemDom =document.querySelector('.carousel .list');
let thumbnailDom =document.querySelector('.carousel .thumbnail');

nextDom.onclick=function(){
    showslider('next');
}

prevDom.onclick=function(){
    showslider('prev');
}

let timerunning=2800;
let runTimeout;

function showslider(type){
    let itemslider=document.querySelectorAll('.carousel .list .item');
let itemthumbnail=document.querySelectorAll('.carousel .thumbnail .item');

    if(type === 'next'){
        listitemDom.appendChild(itemslider[0])
        thumbnailDom.appendChild(itemthumbnail[0])
        carouselDom.classList.add('next');
        carouselDom.classList.remove('prev');
    }
    
    let itemlength=itemslider.length-1;
    let thumbnaillength=itemthumbnail.length-1;
    
    if(type === 'prev'){
        listitemDom.prepend(itemslider[itemlength])
        thumbnailDom.prepend(itemthumbnail[thumbnaillength])
        carouselDom.classList.add('prev');
        carouselDom.classList.remove('next');
    }

    clearTimeout(runTimeout);
    runTimeout=setTimeout(() =>{
        carouselDom.classList.remove('next');
        carouselDom.classList.remove('prev');
    },timerunning
)   

    clearInterval(autoplay);
    autoplay = setInterval(function () {
        showslider('next');
    }, 10000)

}


let autoplay = setInterval(function () {
    showslider('next');
}, 10000)

document.onkeydown = function(e) {
    switch (e.keyCode) {
        case 37:
            showslider('prev');
            break;
        // case 38:
        //     alert('up');
        //     break;
        case 39:
            showslider('next');
            break;
        // case 40:
        //     alert('down');
        //     break;
    }
};

