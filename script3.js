let img = document.querySelector('img')

let msg = document.querySelector('h1')

img.addEventListener('mouseenter', function(){
    console.log('enter');
    msg.innerHTML='chutki se door rah bsdk! 😡🔥';
})

img.addEventListener('mouseleave', function(){
    console.log('left');
    msg.innerHTML= 'ha aise hi dur rah ab!! 😮‍💨';
})