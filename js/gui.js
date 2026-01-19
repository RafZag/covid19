class grafPoint {
    constructor(x, y, val) {
        this.posx = x;
        this.posy = y;
    }
}

const guiLeftMargin = 80;
const guiRightMargin = 180;
var days = [];
var nums = [];
var weeks = 20;
var ySpaceDivider = weeks * 7;

var grafDeathPoinst = [];
var grafConfPoinst = [];
var grafRecPoinst = [];

var leftBarValues = {
    confirmed: 0,
    death: 0,
    recovered: 0
};

var leftBarConfirmed;
var leftBarDeath;
var leftBarRecovered;
var leftBarBaseHeight = 30;
var rightGraphWidth = 300;

var tweenTime = 1;
let globalCasesScale;

const leftBar = new PIXI.Graphics();
const rightGraph = new PIXI.Graphics();


const dataInfo = new PIXI.Text('Data source: COVID-19 Data Repository by the Center for Systems Science and Engineering (CSSE) at Johns Hopkins University', {
    fontFamily: 'Source Code Pro',
    fontSize: 12,
    fill: 0x545A6B
});

const scaleInfo = new PIXI.Text('* graphics in logaritmic scale', {
    fontFamily: 'Source Code Pro',
    fontWeight: 200,
    fontSize: 12,
    fill: 0x545A6B
});

const timeline = new PIXI.Text('past ' + weeks + ' weeks', {
    fontFamily: 'Source Code Pro',
    fontSize: 14,
    fill: 0xDCE4F2
});

timeline.x = window.innerWidth - guiRightMargin;
timeline.y = 75;


dataInfo.x = guiLeftMargin;

const mainTitle = new PIXI.Text('covid-19', {
    fontFamily: 'Source Code Pro',
    fontWeight: 700,
    fontSize: 44,
    fill: 0xF4FB0D
});

mainTitle.x = guiLeftMargin;
mainTitle.y = 75;

const mainSubTitle = new PIXI.Text('data visualisation v 1.0', {
    fontFamily: 'Source Code Pro',
    fontSize: 14,
    fill: 0xDCE4F2
});
mainSubTitle.x = guiLeftMargin;
mainSubTitle.y = 120;

const style = new PIXI.TextStyle({
    fontFamily: 'Source Code Pro',
    fontSize: 24,
    fill: '#ffffff', // gradient
    wordWrap: true,
    wordWrapWidth: 440,
});


const countryName = new PIXI.Text('Global cases', {
    fontFamily: 'Source Code Pro',
    fontWeight: 600,
    fontSize: 32,
    fill: 0xDCE4F2
});
countryName.x = guiLeftMargin;

const statsTxt = new PIXI.Text(' ', {
    fontFamily: 'Source Code Pro',
    fontSize: 18,
    fill: 0xDCE4F2
});
statsTxt.x = guiLeftMargin;


const confirmedTxt = new PIXI.Text('confirmed', {
    fontFamily: 'Source Code Pro',
    fontWeight: 100,
    fontSize: 18,
    fill: 0xDCE4F2
});
confirmedTxt.x = guiLeftMargin + 80;

const deathTxt = new PIXI.Text('death', {
    fontFamily: 'Source Code Pro',
    fontWeight: 100,
    fontSize: 18,
    fill: 0xDCE4F2
});
deathTxt.x = guiLeftMargin + 80;

const recoveredTxt = new PIXI.Text('recovered', {
    fontFamily: 'Source Code Pro',
    fontWeight: 100,
    fontSize: 18,
    fill: 0xDCE4F2
});
recoveredTxt.x = guiLeftMargin + 80;

const dateTxt = new PIXI.Text('', {
    fontFamily: 'Source Code Pro',
    fontWeight: 200,
    fontSize: 14,
    fill: 0xDCE4F2
});

dateTxt.x = guiLeftMargin;


function buildGUI(apl) {

    apl.stage.addChild(leftBar);
    apl.stage.addChild(rightGraph);
    apl.stage.addChild(mainSubTitle);
    apl.stage.addChild(mainTitle);
    apl.stage.addChild(countryName);
    //apl.stage.addChild(statsTxt);
    apl.stage.addChild(dateTxt);
    apl.stage.addChild(dataInfo);
    apl.stage.addChild(scaleInfo);

    apl.stage.addChild(confirmedTxt);
    apl.stage.addChild(deathTxt);
    apl.stage.addChild(recoveredTxt);
    apl.stage.addChild(timeline);

    for (var d = 0; d < weeks + 1; d++) {

        var day = new PIXI.Text('00.00', {
            fontFamily: 'Source Code Pro',
            fontSize: 11,
            fill: 0x545A6B
        });

        day.text = '';
        apl.stage.addChild(day);
        days.push(day);
    }

    ////// scale numbers

    for (var s = 0; s < 10; s++) {

        var numInfo = new PIXI.Text(' ', {
            fontFamily: 'Source Code Pro',
            fontSize: 11,
            fill: 0xDCE4F2,            
        });

        numInfo.x = window.innerWidth - guiRightMargin - 20 * s;
        numInfo.y = 75;

        day.text = s;
        apl.stage.addChild(numInfo);
        nums.push(numInfo);
    }

}

function drawRightGraph() {


    timeline.x = window.innerWidth - guiRightMargin;
    rightGraph.clear();
    rightGraph.removeChildren();

    
    var spaceY = (window.innerHeight - 150 - 75) / ySpaceDivider;

    var dn = 0;

    for (var i = 0; i <= 7 * weeks; i++) {
        var len = 20;

        rightGraph.lineStyle(1, 0xDCE4F2, .2);

        rightGraph.moveTo(window.innerWidth - guiRightMargin, timeline.y + 40 + spaceY * i);

        if (i % 7 == 0) {
            rightGraph.lineStyle(1, 0xDCE4F2, .5);
            len = 40;

            days[dn].x = window.innerWidth - guiRightMargin + 50;
            days[dn].y = timeline.y + 40 + spaceY * i - 4;

            var d = globalDataObj.death[globalDataObj.dates.length - 1 - dn * 7];
            var c = globalDataObj.confirmed[globalDataObj.dates.length - 1 - dn * 7];
            var r = globalDataObj.recovered[globalDataObj.dates.length - 1 - dn * 7];

            if (d > 0) deathXOffset = Math.log10(d);
            else deathXOffset = 0;

            //console.log(Math.log10(d));

            var deathXOffset = Math.log10(d/1000);
            var confXOffset = Math.log10(c/1000);
            var recXOffset = Math.log10(r/1000);

            var dp = new grafPoint(

                window.innerWidth - guiRightMargin - deathXOffset * rightGraphWidth/globalCasesScale,
                days[dn].y + spaceY

            );

            var cp = new grafPoint(

                window.innerWidth - guiRightMargin - confXOffset * rightGraphWidth/globalCasesScale,
                days[dn].y + spaceY

            );

            var rp = new grafPoint(

                window.innerWidth - guiRightMargin - recXOffset * rightGraphWidth/globalCasesScale,
                days[dn].y + spaceY

            );


            grafConfPoinst[dn] = cp;
            grafRecPoinst[dn] = rp;
            grafDeathPoinst[dn] = dp;

            var t = globalDataObj.dates[globalDataObj.dates.length - 1 - dn * 7];
            days[dn].text = String(t).replace(/-/g, '.');

            if (dn < days.length) dn++;
        }

        rightGraph.lineTo(window.innerWidth - guiRightMargin + len, timeline.y + 40 + spaceY * i);

    }

    ////////////// death graf

    rightGraph.lineStyle(2, 0xF4FB0D, 1);
    rightGraph.moveTo(grafDeathPoinst[0].posx, grafDeathPoinst[0].posy);

    for (l = 1; l < grafDeathPoinst.length; l++) { // death graf      
        rightGraph.lineTo(grafDeathPoinst[l].posx, grafDeathPoinst[l].posy);
    }

    ////////////// recovered graf

    rightGraph.lineStyle(2, 0x545A6B, 1);
    rightGraph.moveTo(grafRecPoinst[0].posx, grafRecPoinst[0].posy);

    for (l = 1; l < grafRecPoinst.length; l++) { // death graf      
        rightGraph.lineTo(grafRecPoinst[l].posx, grafRecPoinst[l].posy);
    }

    ////////////// confirmed graf

    rightGraph.lineStyle(2, 0xDCE4F2, 1);
    rightGraph.moveTo(grafConfPoinst[0].posx, grafConfPoinst[0].posy);

    for (l = 1; l < grafConfPoinst.length; l++) { // death graf      
        rightGraph.lineTo(grafConfPoinst[l].posx, grafConfPoinst[l].posy);
    }

    //console.log(`total cases log 10 = ${Math.log10(totalCases)}`);

    globalCasesScale = Math.ceil(Math.log10(totalCases/1000));
    //console.log(`total scale = ${globalCasesScale}`);
    
    for (n = 0; n < globalCasesScale+1; n++) {

        nums[n].x = window.innerWidth - guiRightMargin - 50 - rightGraphWidth/globalCasesScale * n;
        nums[n].y = timeline.y;

        let val =  10 ** n;

        if (val < 1000) {
            val += 'k'; 
        }else{
            val /= 1000;
            val += 'M';
        }
        nums[n].text = val ;
        
    }


}

function drawLeftBar() {

    var tween = new TWEEN.Tween(leftBarValues)
        .to({
            confirmed: leftBarConfirmed,
            death: leftBarDeath,
            recovered: leftBarRecovered
        }, tweenTime)
        .easing(TWEEN.Easing.Quadratic.Out)
        .start();

    var h1 = Math.log10(leftBarValues.death) * leftBarBaseHeight;
    if (leftBarDeath > 0) {
        h1 = Math.log10(leftBarValues.death) * leftBarBaseHeight
    } else {
        leftBarValues.death = 0;
        h1 = 0;
    }
    if (leftBarRecovered > 0) {
        var h2 = Math.log10(leftBarValues.recovered) * leftBarBaseHeight;
    } else {
        leftBarValues.recovered = 0;
        h2 = 0;
    }
    if (leftBarConfirmed > 0) {
        var h3 = Math.log10(leftBarValues.confirmed - leftBarValues.recovered - leftBarValues.death) * leftBarBaseHeight;
    } else {
        leftBarValues.confirmed = 0;
        h3 = 0;
    }
    if (h1 < 0) h1 = 0;
    if (h2 < 0) h2 = 0;
    if (h3 < 0) h3 = 0;

    leftBar.clear();

    // Rectangle

    var top1 = countryName.y - 50 - h1;
    var top2 = countryName.y - 50 - h1 - h2;
    var top3 = countryName.y - 50 - h1 - h2 - h3;

    ///// Death
    if (leftBarDeath > 0) {
        leftBar.beginFill(0xF4FB0D);
        leftBar.drawRect(guiLeftMargin, top1, 14, h1);
        leftBar.endFill();

        deathTxt.y = top1 - deathTxt.height / 2;
        deathTxt.text = "Deaths\n" + Math.floor(leftBarValues.death).toLocaleString('pl-PL');

        leftBar.lineStyle(1, 0xDCE4F2, 1);
        leftBar.moveTo(guiLeftMargin + 36, top1);
        leftBar.lineTo(guiLeftMargin + 66, top1);
    } else {

        deathTxt.text = '';

    }

    leftBar.lineStyle(0);

    /// Recovered        

    if (leftBarRecovered > 0) {
        leftBar.beginFill(0x545A6B);
        leftBar.drawRect(guiLeftMargin, top2, 14, h2);
        leftBar.endFill();

        recoveredTxt.y = top2 - recoveredTxt.height / 2;
        recoveredTxt.text = "Recovered\n" + Math.floor(leftBarValues.recovered).toLocaleString('pl-PL');

        leftBar.lineStyle(1, 0xDCE4F2, 1);
        leftBar.moveTo(guiLeftMargin + 36, top2);
        leftBar.lineTo(guiLeftMargin + 66, top2);
    } else {

        recoveredTxt.text = '';
    }

    leftBar.lineStyle(0);

    //// Confirmed    

    if (leftBarConfirmed > 0) {
        leftBar.beginFill(0xDCE4F2);
        leftBar.drawRect(guiLeftMargin, top3, 14, h3);
        leftBar.endFill();

        confirmedTxt.y = top3 - confirmedTxt.height / 2;
        confirmedTxt.text = "Confirmed\n" + Math.floor(leftBarValues.confirmed).toLocaleString('pl-PL');

        leftBar.lineStyle(1, 0xDCE4F2, 1);
        leftBar.moveTo(guiLeftMargin + 36, top3);
        leftBar.lineTo(guiLeftMargin + 66, top3);
    } else {

        confirmedTxt.text = '';
    }

}

function updateGUI() {

    leftBarBaseHeight = (countryName.y - 200) / 30;
    drawLeftBar();
    drawRightGraph();
    countryName.y = window.innerHeight - 150;
    //statsTxt.y = countryName.y + countryName.height +10;
    dateTxt.y = countryName.y + countryName.height + 10;
    dateTxt.text = "Last update: " + lastUpdate.replace(/-/g, '.');

    dataInfo.y = window.innerHeight - 50;
    scaleInfo.y = window.innerHeight - 50;
    scaleInfo.x = window.innerWidth - scaleInfo.width - 50;


}