document.getElementById('year').textContent=new Date().getFullYear();
var m=document.getElementById('claimModal');
function openM(){m.classList.add('open');m.setAttribute('aria-hidden','false')}
function closeM(){m.classList.remove('open');m.setAttribute('aria-hidden','true')}
document.getElementById('makeMineBtn').addEventListener('click',openM);
document.getElementById('closeModal').addEventListener('click',closeM);
document.getElementById('closeModalBtn').addEventListener('click',closeM);
m.addEventListener('click',function(e){if(e.target===m)closeM()});
