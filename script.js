async function fetchData() {
  try {
    const response = await fetch("./data.json");
    const data = await response.json();
    let regionList = document.getElementById("region");

    let country = document.getElementById("countries");
    let countrycard = "";

    data.forEach((country, index) => {
      const display = document.getElementById("country-display");
      // countrycard.setAttribute("data-id", index),
      countrycard += `
            <div class="one-card bg-white dark:bg-gray-800 rounded-md shadow-md " style="max-width: 400px;" data-id=${index} >
                <img src="${country.flags.png}"alt="" class="w-full">

                <div class="px-6 py-4">
                    <h1 class="text-lg font-semibold">${country.name}</h1>
                    <p class="font-normal">Population: <span class="text-grey-100 font-light">${country.population}</span></p>
                    <p class="font-normal">Region: <span class="text-grey-100 font-light">${country.region}</span></p>
                    <p class="font-normal">Capital: <span class="text-grey-100 font-light">${country.capital}</span></p>
                </div>
            </div>
            `;

      const regions = [
        ...new Set(data.map((item) => item.region).filter(Boolean)),
      ];

      regionList.innerHTML = `<option value="">All regions</option>`;
      regions.forEach((region) => {
        regionList.innerHTML += `<option value="${region}">${region}</option>`;
      });

      // display.innerHTML.appendChild(countrycard);

      display.innerHTML = countrycard;
    });

    const cards = document.querySelectorAll(".one-card");
    cards.forEach((div) => {
      div.addEventListener("click", function (e) {
        e.preventDefault();

        const id = div.dataset.id;
        const allcountries = JSON.parse(localStorage.getItem("allcountries"));

        if (allcountries && allcountries[id]) {
          const selected = allcountries[id];

          localStorage.setItem("selectedCountry", JSON.stringify(selected));

          window.location.href = "./country.html";
        }
      });
    });
    console.log(data);
    localStorage.setItem("allcountries", JSON.stringify(data));
  } catch (error) {
    console.log(error);
  }


  // function search(countries) {
  //   const input = document.getElementById("search").value.toLowerCase();
  //   const result = countries.filter((country) =>
  //     country.name.toLowerCase().includes(input)
  //   );

  //           display.innerHTML = result;
  // }


}


fetchData();

const root = document.documentElement;

function toggleTheme() {
  root.classList.toggle("dark");
  localStorage.setItem(
    "theme",
    root.classList.contains("dark") ? "dark" : "light"
  );
}
