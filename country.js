const country = JSON.parse(localStorage.getItem("selectedCountry"));

if (country) {
  const container = document.getElementById("selected-country");
  container.innerHTML = `
        <div class="md:flex md:gap-20" style="place-items: center;">
                
                <div>
                    <button id="return" onClick="call()" class="bg-white dark:bg-gray-800 rounded-lg 
                        shadow-md px-8 py-2" style="margin:4px 0 ;"><i class="fa-solid fa-arrow-left"></i>back</button>
                    <img src="${country.flags.png}" class="w-full">
                </div>

                <div>
                    <h1 class="text-lg font-semibold py-2">${country.name}</h1>
                <div class="md:flex md:gap-12">
                  <div>
                    <p class="font-normal">Native Name: <span class="text-grey-100 font-light">${country.nativeName}</span></p>
                    <p class="font-normal">Population: <span class="text-grey-100 font-light">${country.population}</span></p>
                    <p class="font-normal">Region: <span class="text-grey-100 font-light">${country.region}</span></p>
                    <p class="font-normal">Sub Region: <span class="text-grey-100 font-light">${country.subregion}</span></p>
                    <p class="font-normal">Capital: <span class="text-grey-100 font-light">${country.capital}</span></p>
                  </div>

                  <div>
                  <p class="font-normal">Top Level Domain: <span class="text-grey-100 font-light">${country.topLevelDomain}</span></p>
                  <p class="font-normal">Currencies: <span class="text-grey-100 font-light">${country.currencies[0].name}</span></p>
                  <p class="font-normal">Languages: <span class="text-grey-100 font-light">${country.languages[0].name}</span></p>
                  </div>
                </div>

                <div class="flex gap-2" style="place-items: center; margin-top: 4px;">
                    <p class="font-normal">Boarders:</p>
                    <button id="return" onClick="call()" class="bg-white dark:bg-gray-800 rounded-lg shadow-md md:px-10 px-2 py-2" >${country.borders[0]}</button>
                    <button id="return" onClick="call()" class="bg-white dark:bg-gray-800 rounded-lg shadow-md md:px-10 px-2 py-2" >${country.borders[1]}</button>
                    <button id="return" onClick="call()" class="bg-white dark:bg-gray-800 rounded-lg shadow-md md:px-10 px-2 py-2" >${country.borders[2]}</button>
                </div>
                </div>

        </div>
    `;
} else {
  document.getElementById(
    "selected-country"
  ).innerHTML = `<h3>No Country Selected</h3>`;
}

function call() {
  window.location.href = "./index.html";
}
