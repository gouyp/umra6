document.addEventListener("DOMContentLoaded", () => {
    const STORAGE_KEY = "omrahReservations_v1";
    const THEME_KEY = "darkMode";

    const defaultBookings = [
        {
            id: "BK-8421",
            type: "flight",
            title: "رحلة طيران إلى جدة",
            subtitle: "الخطوط السعودية • درجة اقتصادية",
            date: "14 رمضان 1447 هـ",
            location: "القاهرة → جدة",
            price: "4,200 ج.م",
            status: "مؤكد"
        },
        {
            id: "BK-8422",
            type: "hotel",
            title: "فندق ساعة مكة فيرمونت",
            subtitle: "إطلالة على الحرم • 4 ليالٍ",
            date: "14 - 18 رمضان 1447 هـ",
            location: "مكة المكرمة",
            price: "18,500 ج.م",
            status: "مؤكد"
        },
        {
            id: "BK-8423",
            type: "hotel",
            title: "فندق أنوار المدينة موفنبيك",
            subtitle: "قريب من المسجد النبوي • 3 ليالٍ",
            date: "18 - 21 رمضان 1447 هـ",
            location: "المدينة المنورة",
            price: "9,800 ج.م",
            status: "قيد المراجعة"
        },
        {
            id: "BK-8424",
            type: "flight",
            title: "رحلة عودة من جدة",
            subtitle: "مصر للطيران • رحلة مباشرة",
            date: "21 رمضان 1447 هـ",
            location: "جدة → القاهرة",
            price: "3,950 ج.م",
            status: "مؤكد"
        }
    ];

    function loadBookings() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (!saved) {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultBookings));
                return [...defaultBookings];
            }
            const parsed = JSON.parse(saved);
            return Array.isArray(parsed) && parsed.length ? parsed : [...defaultBookings];
        } catch {
            return [...defaultBookings];
        }
    }

    let bookings = loadBookings();
    let currentFilter = "all";
    let searchQuery = "";

    const listEl = document.getElementById("bookings-list");
    const searchEl = document.getElementById("search-box");

    function getBadgeText(type) {
        return type === "flight" ? "طيران" : "فندق";
    }

    function getIconClass(type) {
        return type === "flight" ? "fa-plane" : "fa-hotel";
    }

    function renderBookings() {
        if (!listEl) return;

        const q = searchQuery.trim().toLowerCase();
        const filtered = bookings.filter((item) => {
            const matchesType = currentFilter === "all" || item.type === currentFilter;
            const matchesSearch =
                !q ||
                item.title.toLowerCase().includes(q) ||
                item.subtitle.toLowerCase().includes(q) ||
                item.location.toLowerCase().includes(q) ||
                item.id.toLowerCase().includes(q);
            return matchesType && matchesSearch;
        });

        if (!filtered.length) {
            listEl.innerHTML = `
                <div class="booking-card empty-state" style="text-align:center; padding:2rem;">
                    <p>لا توجد حجوزات مطابقة للبحث أو الفلتر الحالي.</p>
                </div>
            `;
            return;
        }

        listEl.innerHTML = filtered
            .map(
                (item) => `
                <article class="booking-card" data-type="${item.type}">
                    <div class="booking-header">
                        <span class="booking-type">
                            <i class="fa-solid ${getIconClass(item.type)}"></i>
                            ${getBadgeText(item.type)}
                        </span>
                        <span class="booking-id">#${item.id}</span>
                    </div>
                    <h3 class="booking-title">${item.title}</h3>
                    <p class="booking-subtitle">${item.subtitle}</p>
                    <div class="booking-meta">
                        <span><i class="fa-solid fa-location-dot"></i> ${item.location}</span>
                        <span><i class="fa-solid fa-calendar-days"></i> ${item.date}</span>
                        <span><i class="fa-solid fa-circle-check"></i> ${item.status}</span>
                    </div>
                    <div class="booking-footer">
                        <strong class="booking-price">${item.price}</strong>
                        <button type="button" class="btn-cancel-booking" onclick="cancelBooking('${item.id}')">
                            إلغاء الحجز
                        </button>
                    </div>
                </article>
            `
            )
            .join("");
    }

    window.filterBookings = function () {
        searchQuery = searchEl ? searchEl.value : "";
        renderBookings();
    };

    window.setFilter = function (type, btnElement) {
        currentFilter = type;
        document.querySelectorAll(".filter-buttons .filter-btn").forEach((btn) => {
            btn.classList.remove("active");
        });
        if (btnElement) {
            btnElement.classList.add("active");
        }
        renderBookings();
    };

    window.cancelBooking = function (bookingId) {
        bookings = bookings.filter((item) => item.id !== bookingId);
        try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(bookings));
        } catch {}
        renderBookings();
    };

    function applySavedTheme() {
        const isDark = localStorage.getItem(THEME_KEY) === "true";
        document.body.classList.toggle("dark-mode", isDark);
    }

    window.toggleTheme = function () {
        document.body.classList.toggle("dark-mode");
        const isDark = document.body.classList.contains("dark-mode");
        try {
            localStorage.setItem(THEME_KEY, String(isDark));
        } catch {}
    };

    applySavedTheme();
    renderBookings();
});