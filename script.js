```javascript
// MOBILE NAVIGATION
const menuToggle = document.getElementById("menu-toggle");
const navigation = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");
    menuToggle.setAttribute("aria-expanded", isOpen);
});

// CLOSE MENU AFTER CLICKING A LINK
navigation.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        navigation.classList.remove("active");
        menuToggle.setAttribute("aria-expanded", "false");
    });
});

// AUTOMATIC FOOTER YEAR
document.getElementById("year").textContent =
    new Date().getFullYear();

// BOOKING ENQUIRY FORM
const bookingForm = document.getElementById("booking-form");
const checkIn = document.getElementById("check-in");
const checkOut = document.getElementById("check-out");
const bookingStatus = document.getElementById("booking-status");

// Get today's date using local time
function getLocalDate() {
    const date = new Date();
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
}

const today = getLocalDate();

checkIn.min = today;
checkOut.min = today;

// Prevent invalid checkout dates
checkIn.addEventListener("change", () => {
    checkOut.min = checkIn.value || today;

    if (checkOut.value && checkOut.value <= checkIn.value) {
        checkOut.value = "";
    }
});

// FORM SUBMISSION
bookingForm.addEventListener("submit", (event) => {
    event.preventDefault();

    if (checkOut.value <= checkIn.value) {
        bookingStatus.textContent =
            "Please choose a check-out date after your check-in date.";
        return;
    }

    bookingStatus.textContent =
        "Thank you! This is a demo website. No real booking or enquiry has been submitted.";

    bookingForm.reset();

    checkIn.min = today;
    checkOut.min = today;
});

// BACK TO TOP BUTTON
const topButton = document.getElementById("back-to-top");

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        topButton.classList.add("show");
    } else {
        topButton.classList.remove("show");
    }
});

topButton.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
```