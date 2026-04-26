function goPage(page){

document.body.style.opacity = "0";
document.body.style.transition = "0.3s";

setTimeout(()=>{
window.location.href = page;
},300);

}