const contatbuton=document.getElementById('contact');
const emailparagraph=document.getElementById('email');
contatbuton.addEventListener('click',() =>{
    if(emailparagraph.style.display==='none'||emailparagraph.style.display==='true'){
  emailparagraph.style.display='block';
    }
else
  {
    emailparagraph.style.display='none';
  }
})