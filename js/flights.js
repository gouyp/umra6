// البحث عن الرحلات
function searchFlights() {

    let from = document.getElementById("from").value;
    let to = document.getElementById("to").value;
    let date = document.getElementById("date").value;

    if (from === "" || to === "" || date === "") {
        alert("من فضلك ادخلي جميع بيانات البحث");
        return;
    }

    let rows = document.querySelectorAll("#flightsTable tbody tr");
    let found = false;

    rows.forEach(function(row) {

        let text = row.innerText;

        if (text.includes(from) && text.includes(to)) {
            row.style.display = "";
            found = true;
        } else {
            row.style.display = "none";
        }

    });

    if (found) {
        alert("تم العثور على الرحلة");
    } else {
        alert("لا توجد رحلة مطابقة للبحث");
    }
}


// عرض تفاصيل الرحلة
function showDetails(flightNumber) {

    if (flightNumber === "MS-777") {
        alert("رحلة MS-777 - القاهرة إلى السعودية");
    }

    else if (flightNumber === "SV-320") {
        alert("رحلة SV-320 - القاهرة إلى الرياض");
    }

}


// تأكيد الحجز
function confirmBooking() {

    alert("تم تسجيل طلب الحجز بنجاح");

}