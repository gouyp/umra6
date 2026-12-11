// MOBILE MENU

const menuToggle = document.getElementById("menuToggle");

const navLinks = document.getElementById("navLinks");

if (menuToggle && navLinks)
{
    menuToggle.addEventListener("click", function ()
    {
        navLinks.classList.toggle("open");

        const isOpen = navLinks.classList.contains("open");

        menuToggle.setAttribute("aria-expanded", isOpen);
    });
}


// SCROLL REVEAL

const revealElements = document.querySelectorAll(
    ".section, .service-card, .hotel-card, .feature-card, .about"
);

if ("IntersectionObserver" in window)
{
    const observer = new IntersectionObserver(function (entries)
    {
        entries.forEach(function (entry)
        {
            if (entry.isIntersecting)
            {
                entry.target.classList.add("show");
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(function (element)
    {
        element.classList.add("reveal");
        observer.observe(element);
    });
}