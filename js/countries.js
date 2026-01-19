class Country {
    constructor(name, lat, long, conf, death, rec) {
        this.countryName = name;
        this.latitude = lat;
        this.longitude = long;
        this.confirmed = [];
        this.death = [];
        this.recovered = [];
        this.dates = [];
    }
}

var globalDataObj = new Country();
globalDataObj.countryName = "Global";
globalDataObj.latitude = 0;
globalDataObj.longitude = 0;
globalDataObj.confirmed = [0];
globalDataObj.death = [0];
globalDataObj.recovered = [0];

function globalPosition(lati, longi) {

    var globPos = new THREE.Vector3()

    //x=ρsinφcosθ 
    //y=ρsinφsinθ 
    //z=ρcosφ

    lati = 90 - lati;
    longi = -1 * longi;

    lati = lati * (Math.PI / 180);
    longi = longi * (Math.PI / 180);

    globPos.x = globeRadius * Math.sin(lati) * Math.cos(longi);
    globPos.z = globeRadius * Math.sin(lati) * Math.sin(longi);
    globPos.y = globeRadius * Math.cos(lati);


    return globPos;

}
