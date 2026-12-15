 const menuToggle = document.querySelector(".menu-toggle");

 const navigation = document.querySelector(".navigation");

 const hero = document.querySelector(".hero");

 const navItems = document.querySelectorAll(".nav-item");

 const closeToggle = document.querySelector(".close-toggle");
 menuToggle.addEventListener("click", function () {
    navigation.classList.add("active");
    menuToggle.style.display = "none";
    closeToggle.style.display = "block";
    hero.style.visibility = "hidden";
 }); 


 closeToggle.addEventListener("click", function (){
    closeToggle.style.display = "none";
    menuToggle.style.display = "block";
    navigation.classList.remove("active");
    hero.style.visibility = "visible";
 });


 navItems.forEach(function (item) {
    const link = item.querySelector(":scope > a");

    link.addEventListener("click", function (event) {
        event.preventDefault();
        item.classList.toggle("open");
        console.log(item.classList.contains("open"));
    });
 });