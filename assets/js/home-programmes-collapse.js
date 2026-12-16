"use strict";
// Home page only. Set COLLAPSE_PROGRAMMES to false to restore the always-open list.
(()=>{
const COLLAPSE_PROGRAMMES = true;
if(!COLLAPSE_PROGRAMMES)return;
const grid=document.querySelector('#programmes'),query=document.querySelector('#query'),count=document.querySelector('#results-count'),buttons=[...document.querySelectorAll('.filters .filter')];
const allButton=buttons.find(b=>b.dataset.filter==='all');
if(!grid||!query||!count||!allButton)return;
const style=document.createElement('style');
style.id='home-programmes-collapse-styles';
style.textContent='#programmes.is-collapsed{display:none}';
document.head.append(style);
const reduced=window.matchMedia('(prefers-reduced-motion: reduce)');
let active=null,internal=false;
buttons.forEach(b=>b.setAttribute('aria-controls','programmes'));
function collapse(){internal=true;allButton.click();internal=false;active=null;grid.classList.add('is-collapsed');buttons.forEach(b=>b.setAttribute('aria-pressed','false'));count.textContent=''}
function expand(){if(!grid.classList.contains('is-collapsed'))return;grid.classList.remove('is-collapsed');if(!reduced.matches&&grid.animate)grid.animate([{opacity:0,transform:'translateY(10px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'cubic-bezier(.2,.7,.3,1)'})}
collapse();
buttons.forEach(b=>b.addEventListener('click',()=>{if(internal)return;const category=b.dataset.filter;if(active===category&&!grid.classList.contains('is-collapsed')&&!query.value.trim()){collapse();return}active=category;expand()}));
query.addEventListener('input',()=>{if(query.value.trim()){expand();if(!active)buttons.forEach(b=>b.setAttribute('aria-pressed','false'))}else if(!active)collapse()});
document.querySelector('#programme-search').addEventListener('submit',()=>{if(query.value.trim())expand()});
})();
