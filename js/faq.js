const container = document.querySelector(".container");
const items = document.querySelectorAll(".faq-item");

container.classList.add("accordion-ready");

items.forEach(function (item) {
  const question = item.querySelector(".faq-question");

  question.addEventListener("click", function () {
    const wasOpen = item.classList.contains("active");

    items.forEach(function (other) {
      other.classList.remove("active");
    });

    if (!wasOpen) {
      item.classList.add("active");
    }
  });
});

items[0].classList.add("active");
