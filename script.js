/* =========================================
   AQUA VOLT WEBSITE
========================================= */


/* ================= MOBILE MENU ================= */

const mobileMenu = document.querySelector(".mobile-menu");
const sidebar = document.querySelector(".sidebar");

if (mobileMenu) {

    mobileMenu.addEventListener("click", () => {

        sidebar.classList.toggle("open");

    });

}


/* ================= MENU ACTIVE STATE ================= */

const menuItems = document.querySelectorAll(".menu-item");

menuItems.forEach(item => {

    item.addEventListener("click", () => {

        menuItems.forEach(menu => {
            menu.classList.remove("active");
        });

        item.classList.add("active");

        /* Close mobile menu */

        sidebar.classList.remove("open");

    });

});


/* ================= DASHBOARD SIMULATION ================= */

function updateDashboard() {

    const temperature =
        (23 + Math.random() * 4).toFixed(1);

    const water =
        Math.floor(78 + Math.random() * 7);

    const energy =
        (32 + Math.random() * 8).toFixed(1);

    const efficiency =
        (89 + Math.random() * 5).toFixed(1);


    document.getElementById("temperature")
        .textContent = temperature + "°C";

    document.getElementById("waterLevel")
        .textContent = water + "%";

    document.getElementById("energyRecovered")
        .textContent = energy + "%";

    document.getElementById("efficiency")
        .textContent = efficiency + "%";
}


/* Update every 3 seconds */

setInterval(updateDashboard, 3000);


/* ================= CONTACT ================= */

function showMessage() {

    alert(
        "Thank you for your interest in Aqua Volt!\n\n" +
        "This prototype demonstrates a smart cooling " +
        "and energy recovery concept."
    );

}


/* ================= VIDEO ================= */

const video = document.getElementById("modelVideo");

if (video) {

    video.addEventListener("play", () => {

        console.log("Aqua Volt 3D model video started.");

    });

    video.addEventListener("pause", () => {

        console.log("Aqua Volt 3D model video paused.");

    });

}