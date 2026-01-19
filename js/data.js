// data

var covidData = [];
var countriesData = [];
var countriesObjs = [];
var dataDays = [];

var covidDataRead = false;
var countriesDataRead = false;
var dataRead = false;
var objReady = false;

var totalCases = 0;
var totalDeaths = 0;
var totalRecovered = 0;
var lastUpdate = '';



/////////////////////////////// Data reading ////////////////////////////////

async function getCountriesData() {
    let response = await fetch(`data/countries.json`);
    let data = await response.json()
    return data;
}


async function getCovidData() {
    // let response = await fetch(`https://pomber.github.io/covid19/timeseries.json`);
    let response = await fetch(`data/timeseries.json`);
    let data = await response.json()
    return data;
}

getCovidData()
    .then(data => {

        Object.keys(data).forEach(function (index, item) {
            covidData[index] = data[index];
        })

        //console.log("Covid19 data read: " + Object.keys(covidData).length);
        covidDataRead = true;
    });


getCountriesData()
    .then(data => {

        Object.keys(data).forEach(function (index, item) {
            countriesData[index] = data[index];
            //console.log(countriesData[index].name);
        })

        //console.log("Countries data read: " + Object.keys(countriesData).length);
        countriesDataRead = true;

    });

/////////////////////////////// Data consolidating ////////////////////////////////

function dataConsolidation() {

    Object.keys(covidData).forEach(function (index, item) {
        var country = new Country();

        for (i = 0; i < countriesData.length; i++) {
            if (countriesData[i].name == index) {

                country.latitude = countriesData[i].latlng[0];
                country.longitude = countriesData[i].latlng[1];

            };
        }
        country.countryName = index;

        for (dat = 0; dat < Object.keys(covidData[index]).length; dat++) {

            country.dates[dat] = covidData[index][Object.keys(covidData[index])[dat]].date;
            globalDataObj.dates[dat] = country.dates[dat];
            country.confirmed[dat] = covidData[index][Object.keys(covidData[index])[dat]].confirmed;

            if (globalDataObj.confirmed[dat] != undefined) globalDataObj.confirmed[dat] += country.confirmed[dat];
            else globalDataObj.confirmed[dat] = country.confirmed[dat];

            country.recovered[dat] = covidData[index][Object.keys(covidData[index])[dat]].recovered;

            if (globalDataObj.recovered[dat] != undefined) globalDataObj.recovered[dat] += country.recovered[dat];
            else globalDataObj.recovered[dat] = country.recovered[dat];

            country.death[dat] = covidData[index][Object.keys(covidData[index])[dat]].deaths;
            if (globalDataObj.death[dat] != undefined) globalDataObj.death[dat] += country.death[dat];
            else globalDataObj.death[dat] = country.death[dat];
        }

        countriesObjs.push(country);
        totalCases += country.confirmed[country.confirmed.length - 1];
        totalDeaths += country.death[country.death.length - 1];
        totalRecovered += country.recovered[country.recovered.length - 1];
        lastUpdate = covidData[index][Object.keys(covidData[index]).length - 1].date;
    });

    objReady = true;

}

function dataCheck() {
    if (covidDataRead && countriesDataRead) {
        dataRead = true;
        covidDataRead = false;
        countriesDataRead = false;
        console.log("Covid-19 data read: " + Object.keys(covidData).length);
        console.log("Countries data read: " + Object.keys(countriesData).length);
        console.log("data ready!");
        dataConsolidation();
        objReady = true;
        addCylinders();
    }
}