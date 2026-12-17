
// ===================================
// ANANYA INFRAA WEBSITE JAVASCRIPT
// ===================================


// 1. MOBILE NAVIGATION

const menuButton = document.getElementById("menuButton");
const navMenu = document.getElementById("navMenu");

if (menuButton && navMenu) {
    menuButton.addEventListener("click", function () {
        navMenu.classList.toggle("active");
    });
}


// 2. CLOSE MENU AFTER CLICKING LINK

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        if (navMenu) {
            navMenu.classList.remove("active");
        }
    });
});


// 3. SERVICE DETAILS DATA

const serviceDetails = {

    system: {
        title: "System Windows",
        description: "Ananya Infraa provides modern aluminium system window solutions designed to improve the appearance, comfort and functionality of buildings.",
        features: [
            "Modern aluminium window designs",
            "Durable and quality materials",
            "Smooth operation",
            "Suitable for modern architectural spaces"
        ]
    },

    spider: {
        title: "Spider Glass",
        description: "Spider glass systems create elegant and modern glass facades using special fittings to achieve a clean and transparent appearance.",
        features: [
            "Frameless glass appearance",
            "Modern architectural design",
            "Special spider fittings",
            "Suitable for commercial buildings"
        ]
    },

    dry: {
        title: "Dry Cladding",
        description: "Dry cladding offers a modern exterior finish using mechanical fixing systems for an attractive building elevation.",
        features: [
            "Modern exterior appearance",
            "Different cladding finish options",
            "Mechanical fixing system",
            "Suitable for building exteriors"
        ]
    },

    facade: {
        title: "Facade Glazing",
        description: "Facade glazing gives buildings a contemporary appearance with elegant glass surfaces and modern architectural design.",
        features: [
            "Modern glass facade systems",
            "Attractive building elevations",
            "Natural light and visibility",
            "Suitable for commercial projects"
        ]
    },

    slim: {
        title: "Slim Series Windows",
        description: "Slim series aluminium windows offer minimal frame designs for elegant spaces and contemporary architecture.",
        features: [
            "Slim aluminium profiles",
            "Minimalist appearance",
            "Modern window designs",
            "Suitable for contemporary buildings"
        ]
    },

    acp: {
        title: "ACP Cladding",
        description: "ACP cladding provides stylish panel finishes for modern building exteriors and selected interior applications.",
        features: [
            "Modern panel appearance",
            "Multiple colour and finish options",
            "Suitable for exterior applications",
            "Contemporary architectural look"
        ]
    }

};


// 4. CREATE SERVICE POPUP

const serviceModal = document.createElement("div");

serviceModal.className = "service-modal";

serviceModal.style.cssText = `
    display: none;
    position: fixed;
    z-index: 9999;
    left: 0;
    top: 0;
    width: 100%;
    height: 100%;
    background: rgba(0,0,0,0.75);
    justify-content: center;
    align-items: center;
    padding: 20px;
`;

serviceModal.innerHTML = `
    <div class="service-modal-content"
        style="
            background: white;
            max-width: 550px;
            width: 100%;
            padding: 35px;
            border-radius: 12px;
            position: relative;
            max-height: 85vh;
            overflow-y: auto;
        ">

        <button id="closeServiceModal"
            style="
                position: absolute;
                right: 18px;
                top: 12px;
                border: none;
                background: none;
                font-size: 28px;
                cursor: pointer;
                color: #b90d3c;
            ">×</button>


<img id="serviceModalImage"
    src=""
    alt="Service Image"
    style="
        width: 100%;
        height: 230px;
        object-fit: cover;
        border-radius: 8px;
        margin-bottom: 20px;
    ">

<h2 id="serviceModalTitle"
    style="color: #b90d3c; margin-bottom: 18px;">
</h2>


        <p id="serviceModalDescription"
            style="line-height: 1.8; color: #555;">
        </p>

        <h3 style="margin-top: 22px; color: #222;">
            Key Features
        </h3>

        <ul id="serviceModalFeatures"
            style="line-height: 2; color: #555; padding-left: 22px;">
        </ul>

    </div>
`;

document.body.appendChild(serviceModal);


// 5. OPEN SERVICE POPUP

function openService(serviceName) {

    const service = serviceDetails[serviceName];

    if (!service) {
        return;
    }
    const serviceImage = document.getElementById("serviceModalImage");

    const imageNames = {
        system: "system-windows.jpg",
        spider: "spider-glass.jpg",
        dry: "dry-cladding.jpg",
        facade: "facade-glazing.jpg",
        slim: "slim-windows.jpg",
        acp: "acp-cladding.jpg"
    };

    serviceImage.src = "images/" + imageNames[serviceName];
    serviceImage.alt = service.title;
    document.getElementById("serviceModalTitle").textContent =
        service.title;

    document.getElementById("serviceModalDescription").textContent =
        service.description;

    const featureList =
        document.getElementById("serviceModalFeatures");

    featureList.innerHTML = "";

    service.features.forEach(function (feature) {

        const li = document.createElement("li");

        li.textContent = feature;

        featureList.appendChild(li);

    });

    serviceModal.style.display = "flex";

    document.body.style.overflow = "hidden";
}


// 6. CLOSE SERVICE POPUP

function closeService() {

    serviceModal.style.display = "none";

    document.body.style.overflow = "";

}

document.getElementById("closeServiceModal").addEventListener(
    "click",
    closeService
);

serviceModal.addEventListener("click", function (event) {

    if (event.target === serviceModal) {
        closeService();
    }

});

document.addEventListener("keydown", function (event) {

    if (event.key === "Escape") {
        closeService();
    }

});


// 7. CONTACT SECTION

const contactSection = document.getElementById("contact");

function contactUs() {

    if (contactSection) {
        contactSection.scrollIntoView({
            behavior: "smooth"
        });
    }

}


// ===================================
// WHATSAPP ENQUIRY FORM
// ===================================

const enquiryForm = document.getElementById("enquiryForm");

if (enquiryForm) {

    enquiryForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();

        const phone = document.getElementById("customerPhone").value.trim();

        const service = document.getElementById("selectedService").value;

        const message = document.getElementById("customerMessage").value.trim();

        if (!name || !phone || !service || !message) {
            alert("Please fill all the fields.");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Please enter a valid 10-digit phone number.");
            return;
        }

        const whatsappNumber = "919289345222";

        const whatsappMessage =
            "Hello Ananya Infraa!\n\n" +
            "I want to make an enquiry.\n\n" +
            "Name: " + name + "\n" +
            "Phone: " + phone + "\n" +
            "Service: " + service + "\n" +
            "Message: " + message;

        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(whatsappMessage);

        window.open(whatsappURL, "_blank");

    });

}



// 8. FOOTER CURRENT YEAR

const footer = document.querySelector("footer");

if (footer) {

    footer.innerHTML =
        "<p>© " + new Date().getFullYear() +
        " Ananya Infraa. All Rights Reserved.</p>";

}


// 9. WEBSITE LOADED MESSAGE

window.addEventListener("load", function () {

    console.log("Ananya Infraa Website Loaded Successfully!");

});
