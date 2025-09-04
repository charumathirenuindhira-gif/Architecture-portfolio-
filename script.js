// Smooth Scrolling for Navbar Links

document.querySelectorAll("nav a").forEach(link => {

  link.addEventListener("click", e => {

    e.preventDefault();

    document.querySelector(link.getAttribute("href")).scrollIntoView({

      behavior: "smooth"

    });

  });

});