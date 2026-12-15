(function(){
 var S=[].slice.call(document.querySelectorAll('main section')),R=document.getElementById('rail'),c=0;
 S.forEach(function(s,i){var b=document.createElement('button');b.innerHTML='<b>'+(i+1)+'</b>'+s.dataset.n;b.onclick=function(){go(i)};R.appendChild(b)});
 R.style.setProperty('--k',0);
 function go(i,q){c=Math.max(0,Math.min(S.length-1,i));S.forEach(function(s,j){s.classList.toggle('on',j===c);R.children[j].classList.toggle('on',j===c);if(j===c)R.children[j].setAttribute('aria-current','step');else R.children[j].removeAttribute('aria-current')});
  R.style.setProperty('--k',c/(S.length-1));document.getElementById('pg').textContent=(c+1)+' / '+S.length;document.getElementById('pv').disabled=!c;document.getElementById('nx').disabled=c===S.length-1;if(!q)history.replaceState(null,'','#p'+(c+1))}
 document.getElementById('pv').onclick=function(){go(c-1)};document.getElementById('nx').onclick=function(){go(c+1)};
 document.addEventListener('click',function(e){var b=e.target.closest('[data-to]');if(b)go(+b.dataset.to)});
 document.addEventListener('keydown',function(e){if(e.key==='ArrowRight')go(c+1);if(e.key==='ArrowLeft')go(c-1)});
 function h(){var m=location.hash.match(/^#p(\d)$/);go(m?m[1]-1:0,1)}window.addEventListener('hashchange',h);h();
})();
