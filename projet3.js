const x=document.getElementsByClassName('question');
for(let i =0;i<x.length;i++){
    x[i].addEventListener('click',function(){
        this.classList.toggle('active');
    })
};