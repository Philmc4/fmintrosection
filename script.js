const menuOpen = document.getElementById("menu-open");
const menuClose = document.getElementById("menu-close");
const menuContainer = document.getElementById("popup-container");
const features = document.getElementById("features-click");
const company = document.getElementById("company-click");
const featuresMenu = document.getElementById("features-menu");
const companyMenu = document.getElementById("company-menu");
const featuresIcon = document.getElementById("features-icon");
const companyIcon = document.getElementById("company-icon");
const mobileFeatures = document.getElementById("mobile-features");
const mobileFeaturesIcon = document.getElementById("mobile-features-icon");
const mobileFeaturesContainer = document.getElementById(
  "mobile-features-content"
);
const mobileCompany = document.getElementById("mobile-company");
const mobileCompanyIcon = document.getElementById("mobile-company-icon");
const mobileCompanyContainer = document.getElementById(
  "mobile-company-content"
);

function mobileCompanyClick() {
  mobileCompanyIcon.classList.toggle("icon-rotate");
  mobileCompanyContainer.classList.toggle("hidden");
}

mobileCompany.addEventListener("click", (e) => {
  mobileCompanyClick();
});

function mobileFeaturesClick() {
  mobileFeaturesIcon.classList.toggle("icon-rotate");
  mobileFeaturesContainer.classList.toggle("hidden");
}

mobileFeatures.addEventListener("click", (e) => {
  mobileFeaturesClick();
});

function featuresOpen() {
  featuresMenu.classList.toggle("hidden");
  companyMenu.classList.add("hidden");
  featuresIcon.classList.toggle("icon-rotate");
  companyIcon.classList.remove("icon-rotate");
}

function companyOpen() {
  companyMenu.classList.toggle("hidden");
  featuresMenu.classList.add("hidden");
  companyIcon.classList.toggle("icon-rotate");
  featuresIcon.classList.remove("icon-rotate");
}

features.addEventListener("click", (e) => {
  featuresOpen();
});

company.addEventListener("click", (e) => {
  companyOpen();
});
function openPopup() {
  menuContainer.classList.toggle("hidden");
}

function closePopup() {
  menuContainer.classList.add("hidden");
}

menuOpen.addEventListener("click", (e) => {
  openPopup();
});

menuClose.addEventListener("click", (e) => {
  closePopup();
});
