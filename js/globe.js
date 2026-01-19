var globeRadius = 2;

// Geometry

var countriesPoints = new THREE.Object3D;
countriesPoints.layers.enable(5);

var globGeo = new THREE.SphereGeometry(globeRadius, 64, 64);
var innerGlobGeo = new THREE.SphereGeometry(globeRadius - 0.06, 32, 32);

var icoSphere = new THREE.IcosahedronGeometry(globeRadius - 0.05, 3);
var ringGeo1 = new THREE.RingGeometry(0.2, 0.25, 72, 3);
var ringGeo2 = new THREE.RingGeometry(0.2, 0.25, 72, 3);
var ringGeo3 = new THREE.RingGeometry(globeRadius + 2.0, globeRadius + 2.1, 72, 3);

// Materials         

var loader = new THREE.TextureLoader();
var mapTexture = loader.load('data/worldMap.png');
mapTexture.anisotropy = 16;

var mapGray = loader.load('data/worldMap.jpg');
var mapBump = loader.load('data/worldMap_bump.jpg');

var lineMat = new THREE.LineBasicMaterial({
    color: 0xdce4f2,
    transparent: true,
    opacity: 0.4,
    depthTest: true,
    alphaTest: 0.3,
    linewidth : 4,
    blending : THREE.AdditiveBlending
});

var confirmedMat = new THREE.MeshPhongMaterial({
    color: 0xdce4f2,
    //opacity: 0.5,
    //transparent: true,
    //depthTest: true,
    //flatShading:true
    //side: THREE.DoubleSide
});

var deathsdMat = new THREE.MeshPhongMaterial({
    //color: 0xF60058,
    color: 0xE4FF00,
    //color: 0xFF463B,
    //opacity: 0.5,
    //transparent: true,
    //depthTest: true,
    //flatShading:true
    //side: THREE.DoubleSide
});

var recoveredMat = new THREE.MeshPhongMaterial({
    //color: 0xd4d9dd,
    color: 0x545a6b,
    //opacity: 0.5,
    //transparent: true,
    //depthTest: true,
    //flatShading:true
    //side: THREE.DoubleSide
});

var transMat = new THREE.MeshPhongMaterial({
    //color: 0xd4d9dd,
    //emissive : 0x545a6b,
    color: 0x545a6b,
    opacity: 0.2,
    alphaTest: 0.1,
    transparent: true,
    depthTest: true,
    side: THREE.DoubleSide,
    blending : THREE.AdditiveBlending
});

var transMat1 = new THREE.MeshPhongMaterial({
    //color: 0xd4d9dd,
    //emissive : 0x545a6b,
    color: 0x545a6b,
    opacity: 0.2,
    alphaTest: 0.1,
    transparent: true,
    depthTest: true,
    side: THREE.DoubleSide,
    blending : THREE.AdditiveBlending
});

var invisibleMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    visible : false,
    side: THREE.DoubleSide,

});

var wireMat = new THREE.MeshPhongMaterial({
    color: 0x9FADBF,
    wireframe: true,
    transparent: true,
    depthTest: true,
    alphaTest: 0,
    opacity: 0.05,
    blending : THREE.AdditiveBlending

});

var globeMat1 = new THREE.MeshPhongMaterial({
    color: 0x9FADBF,
    alphaMap: mapTexture,
    map: mapGray,
    bumpMap: mapBump,
    bumpScale: 0.005,
    side: THREE.FrontSide,
    transparent: false,
    depthTest: true,
    alphaTest: 0.5,
    opacity: 0.6
});

var globeMat2 = new THREE.MeshPhongMaterial({
    color: 0x252935,
    alphaMap: mapTexture,    
    side: THREE.BackSide,
    transparent: false,
    depthTest: true,
    alphaTest: 0.5,
    opacity: 0.6
});

var root = new THREE.Object3D();
var globe1 = new THREE.Mesh(globGeo, globeMat1);
var globe2 = new THREE.Mesh(globGeo, globeMat2);
var wireGlob = new THREE.Mesh(icoSphere, wireMat);
var innerGlob = new THREE.Mesh(innerGlobGeo, invisibleMat)
innerGlob.name = "inner";

var ring1 = new THREE.Mesh(ringGeo1, transMat);
var ring2 = new THREE.Mesh(ringGeo2, transMat);
var ring3 = new THREE.Mesh(ringGeo3, transMat1);

ring1.position.y = 2.3;
ring2.position.y = -2.3;

ring1.rotation.x = Math.PI / 2;
ring2.rotation.x = Math.PI / 2;
ring3.rotation.x = Math.PI / 2;
globe1.rotation.x = Math.PI / 180 * 23;

addLines();

globe1.add(globe2);
globe1.add(wireGlob);
countriesPoints.add(innerGlob);
globe1.add(countriesPoints);
globe1.add(ring1);
globe1.add(ring2);
root.add(ring3);

root.add(globe1);

function addCylinders() {

    for (i = 0; i < countriesObjs.length; i++) {

        var holder = new THREE.Object3D();

        var deaths = countriesObjs[i].death[countriesObjs[i].death.length - 1];
        var rec = countriesObjs[i].recovered[countriesObjs[i].recovered.length - 1];
        var conf = countriesObjs[i].confirmed[countriesObjs[i].confirmed.length - 1];
        holder.name = countriesObjs[i].countryName;
        
        conf = conf - rec - deaths;

        if (conf < 1) {
            conf = 0;
        } else {
            conf = Math.log10(conf) / 30
        };

        if (rec < 1) {
            rec = 0;
        } else {
            rec = Math.log10(rec) / 30;
        }

        if (deaths < 1) {
            deaths = 0;
        } else {
            deaths = Math.log10(deaths) / 30;
        }

        var deathGeo = new THREE.CylinderGeometry(.01, .01, deaths, 9);
        var deathCylinder = new THREE.Mesh(deathGeo, deathsdMat);

        var confGeo = new THREE.CylinderGeometry(.01, .01, conf, 9);
        var confCylinder = new THREE.Mesh(confGeo, confirmedMat);

        var recGeo = new THREE.CylinderGeometry(.01, .01, rec, 9);
        var recCylinder = new THREE.Mesh(recGeo, recoveredMat);

        holder.position.copy(globalPosition(countriesObjs[i].latitude, countriesObjs[i].longitude));
        var countryPos = globalPosition(countriesObjs[i].latitude, countriesObjs[i].longitude);
        holder.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), countryPos.clone().normalize());

        deathCylinder.position.y = deaths / 2;        
        recCylinder.position.y = deaths + rec / 2;
        confCylinder.position.y = deaths + rec + conf / 2;
        
        var invisibleGeo = new THREE.CylinderGeometry(.05, .05, deaths + rec + conf, 9);
        var invisibleCylinder = new THREE.Mesh(invisibleGeo, invisibleMat);
        invisibleCylinder.position.y = (deaths + rec + conf)/2;
        
        holder.add(invisibleCylinder);

        if (conf > 0) holder.add(confCylinder);
        if (deaths > 0) holder.add(deathCylinder);
        if (rec > 0) holder.add(recCylinder);
        countriesPoints.add(holder);

    }

}

function addLines() {

    var linesNo = 90;

    for (var i = 0; i < linesNo; i++) {

        var lineGeometry = new THREE.Geometry();

        var x = (globeRadius + 1.4) * Math.sin(i * Math.PI * 2 / linesNo);
        var z = (globeRadius + 1.4) * Math.cos(i * Math.PI * 2 / linesNo);

        lineGeometry.vertices.push(new THREE.Vector3(x, 0, z));

        var x = (globeRadius + 1.6) * Math.sin(i * Math.PI * 2 / linesNo);
        var z = (globeRadius + 1.6) * Math.cos(i * Math.PI * 2 / linesNo);
        lineGeometry.vertices.push(new THREE.Vector3(x, 0, z));

        var line = new THREE.Line(lineGeometry, lineMat);        
        globe1.add(line);


    }

    var linesNo = 4;

    for (var i = 0; i < linesNo; i++) {

        var lineGeometry = new THREE.Geometry();

        var x = (globeRadius + 1.0) * Math.sin(i * Math.PI * 2 / linesNo);
        var z = (globeRadius + 1.0) * Math.cos(i * Math.PI * 2 / linesNo);

        lineGeometry.vertices.push(new THREE.Vector3(x, 0, z));

        var x = (globeRadius + 3.0) * Math.sin(i * Math.PI * 2 / linesNo);
        var z = (globeRadius + 3.0) * Math.cos(i * Math.PI * 2 / linesNo);
        lineGeometry.vertices.push(new THREE.Vector3(x, 0, z));

        var line = new THREE.Line(lineGeometry, lineMat);
        //root.add(line);


    }

    var verticalAxis1 = new THREE.Geometry();
    verticalAxis1.vertices.push(new THREE.Vector3(0, -10, 0));
    verticalAxis1.vertices.push(new THREE.Vector3(0, -2.2, 0));
    
    var verticalAxis2 = new THREE.Geometry();
    verticalAxis2.vertices.push(new THREE.Vector3(0, 10, 0));
    verticalAxis2.vertices.push(new THREE.Vector3(0, 2.2, 0));
    
    var vaxis1 = new THREE.Line(verticalAxis1, lineMat);
    var vaxis2 = new THREE.Line(verticalAxis2, lineMat);
    
    globe1.add(vaxis1);
    globe1.add(vaxis2);


}
