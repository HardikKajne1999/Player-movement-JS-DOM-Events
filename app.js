document.querySelector('body').style.backgroundColor = 'black';
let player = document.querySelector('.box');
player.style.position = 'absolute';
player.style.top = '20rem'; 
player.style.left = '20rem'; 
player.style.backgroundColor = 'rgb(220,32,12)';
player.style.width = '1.5rem';
player.style.height = '1.5rem';
let topPosition = 20;
let leftPosition = 20;

document.addEventListener('keyup',function(e){
    let base = 2;
    if(e.key == 'w' || e.key == 'ArrowUp')
    {
        topPosition -= base;
        player.style.top = topPosition + 'rem';
        console.log("Move forward");
    }
    else if(e.key == 's' || e.key == 'ArrowDown')
    {
        topPosition += base;
        player.style.top = topPosition + 'rem';
        console.log("Move backward");
    }
    else if(e.key == 'a' || e.key == 'ArrowLeft')
    {
        leftPosition -= base;
        player.style.left = leftPosition + 'rem';
        console.log("Move left");
    }
    else if(e.key == 'd' || e.key == 'ArrowRight')
        {
        leftPosition += base;
        player.style.left = leftPosition + 'rem';
        console.log("Move right");
    }
    else{
        console.log("Invalid key");
    }
})