(function(){
var s=document.getElementById('heroSlider');if(!s)return;
var track=s.querySelector('.slides'),n=track.children.length,dotsBox=s.querySelector('.dots'),i=0,t;
for(var k=0;k<n;k++){(function(k){var b=document.createElement('button');b.setAttribute('aria-label','slide '+(k+1));b.onclick=function(){go(k);start()};dotsBox.appendChild(b)})(k)}
function go(x){i=(x+n)%n;track.style.transform='translateX(-'+(i*100)+'%)';[].forEach.call(dotsBox.children,function(d,j){d.className=j===i?'on':''})}
function start(){clearInterval(t);t=setInterval(function(){go(i+1)},4000)}
function stop(){clearInterval(t)}
s.addEventListener('mouseenter',stop);s.addEventListener('mouseleave',start);
go(0);start();
})();
