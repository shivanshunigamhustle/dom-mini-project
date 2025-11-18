

let main=document.querySelector('main')
let btn=document.querySelector('button')


let arr=["how are you","everything will be good","work hard","i am good"];

btn.addEventListener('click',()=>{
    var div=document.createElement('div')
    // div.style.height='50px'
    // div.style.width='50px'
    var c1=Math.floor(Math.random()*256)
    var c2=Math.floor(Math.random()*256)
    var c3=Math.floor(Math.random()*256)
    var x=Math.random()*100
    var y=Math.random()*100
    var r=Math.random()*360
   div.style.position='absolute'
   var a=arr[Math.floor(Math.random()*arr.length)]
   div.innerHTML=a;

    div.style.backgroundColor=`rgb(${c1},${c2},${c3})`
    div.style.left=x+'%'
    div.style.top=y +'%'
    div.style.rotate=r+'deg'




    main.appendChild(div)
})