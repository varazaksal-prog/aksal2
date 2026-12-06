const backToTopButton = document.getElementById("backToTop");

window.addEventListener("scroll", () => {
    backToTopButton.classList.toggle("show", window.scrollY > 300);
});

backToTopButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
