const prices = {
    Goa: 7999,
    Kokan: 6999,
    Shimla: 14999,
    Ladakh: 24999,
    Puri: 11999,
    Kashmir: 19999,
    Manali: 14999,
    Kerala: 15999,
    Andaman: 24999,
    Jaipur: 12999
};

// Package Duration (Days)
const durations = {
    Goa: 4,
    Kokan: 3,
    Shimla: 4,
    Ladakh: 6,
    Puri: 4,
    Kashmir: 5,
    Manali: 4,
    Kerala: 5,
    Andaman: 5,
    Jaipur: 4
};

const destination = document.getElementById("destination");
const travellers = document.getElementById("travellers");
const travelDate = document.getElementById("travelDate");
const returnDate = document.getElementById("returnDate");

const price = document.getElementById("price");
const total = document.getElementById("total");

// Price Update
function updatePrice(){

    const place = destination.value;

    if(place===""){
        price.value="";
        total.value="";
        return;
    }

    const packagePrice = prices[place];
    const people = parseInt(travellers.value)||1;

    price.value="₹"+packagePrice.toLocaleString("en-IN");
    total.value="₹"+(packagePrice*people).toLocaleString("en-IN");
}

// Return Date Auto
function updateReturnDate(){

    if(destination.value==="" || travelDate.value===""){
        returnDate.value="";
        return;
    }

    const days = durations[destination.value];

    const date = new Date(travelDate.value);

    date.setDate(date.getDate() + (days-1));

    returnDate.value = date.toISOString().split("T")[0];

}

destination.addEventListener("change",function(){

    updatePrice();
    updateReturnDate();

});

travellers.addEventListener("input",updatePrice);

travelDate.addEventListener("change",updateReturnDate);


// Booking Save

document.getElementById("bookingForm").addEventListener("submit",function(e){

    e.preventDefault();

    const booking={

        name:document.getElementById("name").value,

        email:document.getElementById("email").value,

        phone:document.getElementById("phone").value,

        source:document.getElementById("source").value,

        destination:destination.value,

        travelDate:travelDate.value,

        returnDate:returnDate.value,

        travelMode:document.getElementById("travelMode").value,

        travellers:travellers.value,

        address:document.getElementById("address").value,

        paymentMethod:document.getElementById("paymentMethod").value,

        packagePrice:price.value,

        totalAmount:total.value,

        specialRequest:document.getElementById("request").value

    };

    localStorage.setItem("booking",JSON.stringify(booking));

    alert("🎉 Booking Successful!");

    window.location.href="booking.html";

});