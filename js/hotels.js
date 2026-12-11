document.addEventListener("DOMContentLoaded", function () {
  const makkahSection = document.getElementById("makkah-hotels");
  const madinahSection = document.getElementById("madinah-hotels");
  const filterButtons = document.querySelectorAll(".btn_filter");

  // وظيفة لفرض تنسيق الشبكة وإظهار الصور
  function applyGridAndImages(section) {
      if (!section) return;
      
      // إجبار القسم على العرض كشبكة 3 أعمدة
      section.style.setProperty("display", "grid", "important");
      section.style.setProperty("grid-template-columns", "repeat(3, 1fr)", "important");
      section.style.setProperty("gap", "20px", "important");
      section.style.setProperty("width", "100%", "important");

      // ضبط الكروت والصور بداخلها
      const articles = section.querySelectorAll("article");
      articles.forEach(article => {
          article.style.setProperty("display", "block", "important");
          article.style.setProperty("max-width", "100%", "important");
          article.style.setProperty("margin", "0", "important");

          // التعامل مع السلايدر والصور
          const slider = article.querySelector(".hotel-slider");
          if (slider) {
              slider.style.setProperty("display", "flex", "important");
              slider.style.setProperty("flex-direction", "row", "important");
              slider.style.setProperty("overflow-x", "auto", "important");
              slider.style.setProperty("width", "100%", "important");
              slider.scrollLeft= 0;
          }

          const images = article.querySelectorAll("img");
          images.forEach(img => {
              img.style.setProperty("display", "block", "important");
              img.style.setProperty("width", "100%", "important");
              img.style.setProperty("height", "320px", "important");
              img.style.setProperty("object-fit", "cover", "important");
              img.style.setProperty("visibility", "visible", "important");
              img.style.setProperty("flex-shrink", "0", "important");
          });
      });
  }

  // تطبيق التنسيق الأولي على القسمين
  applyGridAndImages(makkahSection);
  applyGridAndImages(madinahSection);

  // تفعيل أزرار الفلترة
  filterButtons.forEach(button => {
      button.addEventListener("click", function () {
          filterButtons.forEach(btn => btn.classList.remove("active"));
          this.classList.add("active");

          const text = this.textContent.trim();

          if (text.includes("مكة") || text.includes("مكه")) {
              if (makkahSection) {
                  makkahSection.style.setProperty("display", "grid", "important");
                  applyGridAndImages(makkahSection);
              }
              if (madinahSection) {
                  madinahSection.style.setProperty("display", "none", "important");
              }
          } else if (text.includes("المدينة")) {
              if (makkahSection) {
                  makkahSection.style.setProperty("display", "none", "important");
              }
              if (madinahSection) {
                  madinahSection.style.setProperty("display", "grid", "important");
                  applyGridAndImages(madinahSection);
              }
          } else {
              // حالة الكل
              if (makkahSection) {
                  makkahSection.style.setProperty("display", "grid", "important");
                  applyGridAndImages(makkahSection);
              }
              if (madinahSection) {
                  madinahSection.style.setProperty("display", "grid", "important");
                  applyGridAndImages(madinahSection);
              }
          }
      });
  });

  // تفعيل أزرار احجز الآن
  const bookButtons = document.querySelectorAll(".btn_book");
  bookButtons.forEach(btn => {
      btn.addEventListener("click", function () {
          const card = this.closest("article");
          const hotelName = card ? card.querySelector("h3").innerText : "الفندق";
          alert("تم اختيار: " + hotelName);
      });
  });
});// فورس إظهار الصور وحجمها في أقسام الفنادق
document.addEventListener("DOMContentLoaded", function() {
    const images = document.querySelectorAll('#makkah-hotels img, #madinah-hotels img');
    images.forEach(img => {
        img.style.setProperty('display', 'block', 'important');
        img.style.setProperty('visibility', 'visible', 'important');
        img.style.setProperty('opacity', '1', 'important');
    });
});// ظبط اتجاه السلايدر عشان الصور ما تهربش بره الكارت
document.querySelectorAll('.hotel-slider').forEach(slider => {
    slider.style.setProperty('direction', 'ltr', 'important');
    slider.scrollLeft = 0;
});
