setTimeout(() =>{
    document.querySelector(".loader").style.display = "none";
    document.querySelector(".content").style.display = "block";
}, 1000)



// side nav

function openNav() {
    document.getElementById("mySidenav").style.width = "60vh";
  }
  
  function closeNav() {
    document.getElementById("mySidenav").style.width = "0";
  }
