(function(){
var s=document.getElementById('heroSlider');if(!s)return;
var track=s.querySelector('.slides'),sl=[].slice.call(track.children),n=sl.length,dotsBox=s.querySelector('.dots'),i=0,t;
sl.forEach(function(c){var a=c.querySelector('.angel');if(a){var w=a.textContent.trim();a.setAttribute('aria-label',w);a.innerHTML=w.split('').map(function(ch,k){return'<i style="--n:'+k+'">'+ch+'</i>'}).join('')}});
for(var k=0;k<n;k++){(function(k){var b=document.createElement('button');b.setAttribute('aria-label','slide '+(k+1));b.onclick=function(){go(k);start()};dotsBox.appendChild(b)})(k)}
function go(x){i=(x+n)%n;
[].forEach.call(dotsBox.children,function(d,j){d.className=j===i?'on':''});
sl.forEach(function(c,j){if(j===i){c.classList.remove('act');void c.offsetWidth;c.classList.add('act')}else c.classList.remove('act')})}
function start(){clearInterval(t);t=setInterval(function(){go(i+1)},5000)}
function stop(){clearInterval(t)}
s.addEventListener('mouseenter',stop);s.addEventListener('mouseleave',start);
go(0);start();
})();
