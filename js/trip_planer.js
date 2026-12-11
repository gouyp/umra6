let form = document.querySelector("form");

let button = document.querySelector("button");

button.addEventListener("click", function() {

    let inputs = form.querySelectorAll("input");

    let name = inputs[0].value;
    let destination = inputs[1].value;
    let arrival = inputs[2].value;
    let departure = inputs[3].value;
    let arrivalTime = inputs[4].value;
    let departureTime = inputs[5].value;
    let hotel = inputs[6].value;

    let transport = form.querySelector("select").value;

    if (name === "" || destination === "") {
        alert("من فضلك اكتبي اسم المسافر والوجهة");
    }

    else {
        alert(
            "تم تسجيل رحلتك بنجاح ❤️\n" +
            "اسم المسافر: " + name + "\n" +
            "الوجهة: " + destination + "\n" +
            "تاريخ الوصول: " + arrival + "\n" +
            "تاريخ المغادرة: " + departure + "\n" +
            "وقت الوصول: " + arrivalTime + "\n" +
            "وقت المغادرة: " + departureTime + "\n" +
            "وسيلة المواصلات: " + transport + "\n" +
            "اسم الفندق: " + hotel
        );
    }

});