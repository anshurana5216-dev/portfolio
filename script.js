console.log("script running...")
document.querySelector('.cross').Style.display = 'none';
document.querySelector('.img04').addEventListener("click", ()=>{
    document.querySelector('.sidebar').classList.toggle('sidebarGO');
    if( document.querySelector('.sidebar').classList.contains('sidebarGO')){
        document.querySelector('.bars').Style.display = 'inline'
        document.querySelector('.cross').Style.display = 'none'
    }
    else{
          document.querySelector('.bars').Style.display = 'none'
          setTimeout(() => {
              document.querySelector('.cross').Style.display = 'inline'


          } , 300);
       
    }
})


