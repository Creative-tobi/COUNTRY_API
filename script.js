let allCountriesData = [];

async function fetchData() {
  try {
    const response = await fetch("./data.json");
    const data = await response.json();
    allCountriesData = data;

    let regionList = document.getElementById("region");
    const display = document.getElementById("country-display");

    const regions = [
      ...new Set(data.map((item) => item.region).filter(Boolean)),
    ];
    regionList.innerHTML = `<option value="">All regions</option>`;
    regions.forEach((region) => {
      regionList.innerHTML += `<option value="${region}">${region}</option>`;
    });

    renderCountries(data);

    localStorage.setItem("allcountries", JSON.stringify(data));
  } catch (error) {
    console.log(error);
  }
}

function renderCountries(data) {
  const display = document.getElementById("country-display");
  let countrycard = "";

  data.forEach((country, index) => {
    countrycard += `
      <div class="one-card bg-white dark:bg-gray-800 rounded-md shadow-md" style="max-width: 400px;" data-id=${index}>
          <img src="${country.flags.png}" alt="" class="w-full">
          <div class="px-6 py-4">
              <h1 class="text-lg font-semibold">${country.name}</h1>
              <p class="font-normal">Population: <span class="text-grey-100 font-light">${country.population}</span></p>
              <p class="font-normal">Region: <span class="text-grey-100 font-light">${country.region}</span></p>
              <p class="font-normal">Capital: <span class="text-grey-100 font-light">${country.capital}</span></p>
          </div>
      </div>
    `;
  });

  display.innerHTML = countrycard;

  const cards = document.querySelectorAll(".one-card");
  cards.forEach((div) => {
    div.addEventListener("click", function () {
      const id = div.dataset.id;
      const selected = allCountriesData[id];
      localStorage.setItem("selectedCountry", JSON.stringify(selected));
      window.location.href = "./country.html";
    });
  });
}

function filterCountries() {
  const searchValue = document.getElementById("search").value.toLowerCase();
  const regionValue = document.getElementById("region").value;

  const filtered = allCountriesData.filter((country) => {
    const matchName = country.name.toLowerCase().includes(searchValue);
    const matchRegion = regionValue ? country.region === regionValue : true;
    return matchName && matchRegion;
  });

  renderCountries(filtered);
}

document.getElementById("search").addEventListener("input", filterCountries);
document.getElementById("region").addEventListener("change", filterCountries);

fetchData();

const root = document.documentElement;
function toggleTheme() {
  root.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    root.classList.contains("dark") ? "dark" : "light"
  );
}
