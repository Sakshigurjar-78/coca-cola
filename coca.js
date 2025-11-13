//page1

var box1 = document.querySelector('#box1');
var box2 = document.querySelector('#box2'); 
var h2 = document.querySelector('#left h2');
var h1 = document.querySelector('#right h1');
var h = document.querySelector('#right h2');
var right = document.querySelector('#right');
var box3 =document.querySelector('#box3')
var imagebox = document.querySelector("#imagebox")


box1.addEventListener('click', function() {
    h2.innerHTML = 'ORIGINAL';
    h1.innerHTML = 'ORIGINAL';
    imagebox.setAttribute("src","https://image2url.com/images/1763043232617-3f7ed508-0d59-443a-abdc-dae5db6ef7d4.png" )

    
});

box2.addEventListener('click', function() {
    h2.innerHTML = 'cherry';
    h1.innerHTML = 'CHERRY'; 
    imagebox.setAttribute("src","Coke-Zero-Cherry-1024x1024-removebg-preview (1).png" )
 
});
box3.addEventListener('click', function() {
    h2.innerHTML = 'diet';
    h1.innerHTML = 'DIET';
    h1.style.margin='163px 19px';
    imagebox.setAttribute("src","./cada010826ab6638f09b32dd46dd4334-removebg-preview (1).png" )
 
});


var box4 =document.querySelector('#box4')
var h1= document.querySelector('#right h1')

box4.addEventListener('click',function(){
    h2.innerHTML='ZERO'
    h1.innerHTML='ZERO'
    
    h2.innerHTML = 'zero';
    h1.innerHTML = 'zero';
     h1.style.margin='137px 107px';
     h1.style.fontSize='200px'
    imagebox.setAttribute("src","./3e4757ac7b2033b11b6abb315c5902a4.png" )
})
//------------------------------------------------------------------------------------------------------------------

var box1= document.querySelector('#sqr1')
var box2= document.querySelector('#sqr2')
var box3= document.querySelector('#sqr3')
var box4= document.querySelector('#sqr4')

var imgg1= document.querySelector('#sqr1 img')
var imgg2= document.querySelector('#sqr2 img')
var imgg3= document.querySelector('#sqr3 img')
var h3=document.querySelector('#page6 h3')
var imgg4= document.querySelector('#sqr4 img')
var body= document.querySelector('#page6')

box1.addEventListener('click', function() {
    imgg2.style.animation = 'none';
    imgg1.style.animation = 'none';
      imgg4.style.animation = 'none';
     body.style. background='linear-gradient(black,rgba(255, 0, 0, 0.567))';
    imgg3.style.animation = 'none';
    h3.innerHTML=''
    void imgg1.offsetHeight;
    
 //imgg1.style.animation = 'sq1 2s ease-in-out infinite alternate';
   imgg1.style.animation = 'sq1 2s ease-in-out forwards';
});

box2.addEventListener('click', function() {
    imgg1.style.animation = 'none';
    imgg2.style.animation = 'none';
     imgg3.style.animation = 'none';
       h3.innerHTML=''
       imgg4.style.animation = 'none';
    void imgg2.offsetHeight; 
      body.style. background='linear-gradient(black,green)';
    imgg2.style.animation = 'sq2 2s ease-in-out forwards';
});
box3.addEventListener('click', function() {
    imgg1.style.animation = 'none';
    imgg2.style.animation = 'none';
    imgg3.style.animation = 'none';
      h3.innerHTML=''
      imgg4.style.animation = 'none';
         body.style. background='linear-gradient(rgb(11, 11, 20),rgb(29, 29, 55),rgb(116, 116, 194))';
    void imgg3.offsetHeight; 
    imgg3.style.animation = 'sq3 2s ease-in-out forwards';
});

box4.addEventListener('click', function() {
    imgg1.style.animation = 'none';
    imgg2.style.animation = 'none';
    imgg3.style.animation = 'none';
      h3.innerHTML=''
      imgg4.style.animation = 'none';
         body.style. background='linear-gradient(black,red,black)';
    void imgg4.offsetHeight; 
    imgg4.style.animation = 'sq4 2s ease-in-out forwards';
});



const particlesContainer = document.getElementById('particles');
function createParticle() {
    const particle = document.createElement('div');
    particle.classList.add('particle');
    particle.style.left = Math.random() * 100 + '%';
    particle.style.animationDelay = Math.random() * 2 + 's';
    particlesContainer.appendChild(particle);
    setTimeout(() => particle.remove(), 5000);
}
setInterval(createParticle, 100);