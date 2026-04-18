import * as d3 from "d3";
import {
  calculatedChartData,
  zodiacSign,
  calculatedAstros,
  calculatedAxes,
  calculatedPositionSign,
} from "../types/horoscope";
import { radiuses, nodes } from "../types/draw";
import { popupControls } from "../types/draw";

const aspectsColors = {
  conjunction: "#6D1DBA",
  sextile: "#F1FF48",
  semisextile: "#F1FF48",
  quadrature: "#F56EBD",
  trigone: "#12D861",
  opposition: "#FF8A22",
  quincunx: "#6D1DBA",
};

const aspectsSymbols = {
  conjunction: "☌",
  sextile: "⚹",
  semisextile: "⚺",
  quadrature: "□",
  trigone: "△",
  opposition: "☍",
  quincunx: "⚻",
};

function drawCircle(
  svg: d3.Selection<SVGSVGElement, unknown, null, undefined>,
  cx: number,
  cy: number,
  r: number,
  type: string,
) {
  const fill = "#0f1216";
  const stroke = "#ffffff";
  svg
    .append("circle")
    .attr("cx", cx)
    .attr("cy", cy)
    .attr("r", r)
    .attr("type", type)
    .attr("fill", fill)
    .attr("stroke", stroke)
    .style("transform-origin", "center");
}

function drawScaleLines(
  svg: d3.Selection<SVGSVGElement, unknown, null, undefined>,
  ascPos: number,
  radiuses: radiuses,
) {
  // Append scale lines
  for (let angle = ascPos, i = 0; i < 360; angle++, i++) {
    const adjustedAngle = angle % 360; // Ensure the angle stays within the range of 0 to 359
    const line = svg
      .append("line")
      .attr("x1", radiuses.CX)
      .attr("y1", radiuses.CY - radiuses.planetR)
      .attr("x2", radiuses.CX)
      .attr(
        "y2",
        radiuses.CY -
          radiuses.planetR +
          (i % 5 === 0 ? 12 : i % 10 === 0 ? 15 : 6),
      ) // Longer lines for every 5th degree, thicker lines for every 10th degree
      .attr("stroke", "rgba(255, 255, 255, 0.5)")
      .attr("longitude", i)
      .attr("stroke-width", i % 5 === 0 ? 1 : 0.5); // Thicker lines for every 5th degree
    // Rotate the line to the current angle
    line.attr(
      "transform",
      `rotate(${adjustedAngle}, ${radiuses.CX}, ${radiuses.CY})`,
    );
  }
}

function drawZodiac(
  svg: d3.Selection<SVGSVGElement, unknown, null, undefined>,
  zodiac: zodiacSign[],
  radiuses: radiuses,
) {
  if (!zodiac || !Array.isArray(zodiac)) {
    return;
  }
  zodiac.forEach((sign) => {
    const endAngle = sign.start + 30;
    const midpointAngle = (endAngle + sign.start) / 2;
    const radians = (sign.start - 90) * (Math.PI / 180);

    // here instead of zodiacR use full screen width
    const x = radiuses.CX - (radiuses.width / 2 - 8) * Math.cos(radians);
    const y = radiuses.CY + (radiuses.width / 2 - 8) * Math.sin(radians);

    // zodiac icons offset to sector center
    const iconX =
      radiuses.CX -
      radiuses.zodiacR * Math.cos((midpointAngle + 90) * (Math.PI / 180));
    const iconY =
      radiuses.CY +
      radiuses.zodiacR * Math.sin((midpointAngle + 90) * (Math.PI / 180));

    svg
      .append("line")
      .attr("x1", radiuses.CX)
      .attr("y1", radiuses.CY)
      .attr("x2", x)
      .attr("y2", y)
      .attr("stroke-width", 0.5)
      .style("stroke", "#ffffff");

    d3.xml(`/icons/zodiac-signs/${sign.name}.svg`).then((data) => {
      const icon = data.documentElement;
      // Append the loaded SVG to the chart
      svg.node()?.appendChild(icon);

      d3.select(icon)
        .attr("width", 28)
        .attr("height", 28)
        .attr("x", iconX - 28 / 2)
        .attr("y", iconY - 28 / 2)
        .attr("data-zodiac-sign", sign.name);
    });
  });
}

function drawHouses(
  svg: d3.Selection<SVGSVGElement, unknown, null, undefined>,
  houses: calculatedPositionSign[],
  radiuses: radiuses,
) {
  const houseNameR = (radiuses.aspectR + radiuses.houseR) / 2;
  const strokeColor = "#ffffff";
  for (let i = 0; i < houses.length; i++) {
    const nextIndex = (i + 1) % houses.length;
    let longitude = houses[i].position.drawingLongitude;
    let nextLongitude = houses[nextIndex].position.drawingLongitude;

    if (longitude > nextLongitude) {
      nextLongitude += 360;
    }

    const midpointAngle = (nextLongitude + longitude) / 2;
    const radians = (longitude - 90) * (Math.PI / 180);

    const x = radiuses.CX + radiuses.houseR * Math.cos(radians);
    const y = radiuses.CY - radiuses.houseR * Math.sin(radians);

    const txtX =
      radiuses.CX +
      houseNameR * Math.cos((midpointAngle - 90) * (Math.PI / 180));
    const txtY =
      radiuses.CY -
      houseNameR * Math.sin((midpointAngle - 90) * (Math.PI / 180));

    // Append the line
    svg
      .append("line")
      .attr("x1", radiuses.CX)
      .attr("y1", radiuses.CY)
      .attr("x2", x)
      .attr("y2", y)
      .attr("long", longitude)
      .attr("stroke-width", 1.3)
      .style("stroke", strokeColor);

    //   house numeration
    svg
      .append("text")
      .style("text-anchor", "middle")
      .attr("x", txtX - 1 * Math.cos((midpointAngle - 90) * (Math.PI / 180)))
      .attr("y", txtY + 1 * Math.sin((midpointAngle - 90) * (Math.PI / 180)))
      .text(i + 1)
      .attr("fill", strokeColor)
      .attr("font-family", "Metamorphous")
      .attr("font-size", "10px");
  }
}

function drawAxes(
  svg: d3.Selection<SVGSVGElement, unknown, null, undefined>,
  axes: calculatedAxes,
  radiuses: radiuses,
) {
  const strokeColor = "#ffffff";

  for (let axisKey in axes) {
    let axis = axes[axisKey as keyof calculatedAxes];

    const radians = (axis.position.drawingLongitude - 90) * (Math.PI / 180);

    const x = radiuses.CX + radiuses.planetR * Math.cos(radians);
    const y = radiuses.CY - radiuses.planetR * Math.sin(radians);

    // Define the marker
    svg
      .append("defs")
      .append("marker")
      .attr("id", "arrow")
      .attr("markerWidth", 10)
      .attr("markerHeight", 10)
      .attr("refX", 10)
      .attr("refY", 3)
      .attr("orient", "auto")
      .append("path")
      .attr("d", "M0,0 L0,6 L9,3 z")
      .style("fill", strokeColor);

    // Append the line with arrow marker
    svg
      .append("line")
      .attr("x1", radiuses.CX)
      .attr("y1", radiuses.CY)
      .attr("x2", x)
      .attr("y2", y)
      .attr("axis", axisKey)
      .attr("stroke-width", 1.3)
      .style("stroke", strokeColor)
      .attr("marker-end", "url(#arrow)");

    svg
      .append("text")
      .style("text-anchor", "middle")
      .attr("x", x - 15 * Math.cos(radians))
      .attr("y", y + 15 * Math.sin(radians))
      .text(axisKey)
      .attr("fill", strokeColor)
      .attr("font-family", "Metamorphous")
      .attr("font-size", "10px");
  }
}

function drawPlanetMark(
  svg: d3.Selection<SVGSVGElement, unknown, null, undefined>,
  cx: number,
  cy: number,
  r: number,
  planet: string,
  longitude: number,
  radians: number,
) {
  const x1 = cx + r * Math.cos(radians);
  const y1 = cy - r * Math.sin(radians);
  const x2 = cx + (r - 6) * Math.cos(radians);
  const y2 = cy - (r - 6) * Math.sin(radians);
  const line = svg
    .append("line")
    .attr("x1", x1)
    .attr("y1", y1)
    .attr("x2", x2)
    .attr("y2", y2)
    .attr("stroke", "rgba(255, 255, 255, 1)")
    .attr("long", longitude)
    .attr("mark-planet", planet)
    .attr("stroke-width", 2);
}

function drawPlanets(
  svg: d3.Selection<SVGSVGElement, unknown, null, undefined>,
  planets: calculatedAstros,
  radiuses: radiuses,
  popupControls: popupControls,
  setPopupControls: React.Dispatch<React.SetStateAction<popupControls>>,
  zodiacSigns: zodiacSign[],
) {
  const strokeColor = "#ffffff";
  const planetsOrbit = radiuses.CX * 0.92;
  const iconSize = 20;

  const nodes: nodes[] = [];

  for (let planetKey in planets) {
    let planet = planets[planetKey as keyof calculatedAstros];
    const radians = (planet.position.drawingLongitude - 90) * (Math.PI / 180);

    const idealX = radiuses.CX + planetsOrbit * Math.cos(radians);
    const idealY = radiuses.CY - planetsOrbit * Math.sin(radians);

    nodes.push({
      id: planetKey,
      planet,
      radians,
      idealX,
      idealY,
      x: idealX,
      y: idealY,
    });

    // draw mark on planet circle
    drawPlanetMark(
      svg,
      radiuses.CX,
      radiuses.CY,
      radiuses.planetR,
      planetKey,
      planet.position.drawingLongitude,
      radians,
    );

    // draw mark on aspects circle
    drawPlanetMark(
      svg,
      radiuses.CX,
      radiuses.CY,
      radiuses.aspectR,
      planetKey,
      planet.position.drawingLongitude,
      radians,
    );

    // x, y for planet svg
    const x = radiuses.CX + planetsOrbit * Math.cos(radians);
    const y = radiuses.CY - planetsOrbit * Math.sin(radians);

    // TO DO: prevent overlapping
  }
  renderPlanetIcons(svg, nodes, iconSize, radiuses, popupControls, setPopupControls, zodiacSigns);
}

function renderPlanetIcons(
  svg: d3.Selection<SVGSVGElement, unknown, null, undefined>,
  nodes: nodes[],
  iconSize: number,
  radiuses: radiuses,
  popupControls: popupControls,
  setPopupControls: React.Dispatch<React.SetStateAction<popupControls>>,
  zodiacSigns: zodiacSign[],
) {
  nodes.forEach((node) => {
    const { planet, id, x, y, idealX, idealY, radians } = node;

    // draw line from circle to planet icon
    svg
      .append("line")
      .attr("x1", x)
      .attr("y1", y)
      .attr("x2", radiuses.CX + radiuses.planetR * Math.cos(radians))
      .attr("y2", radiuses.CY - radiuses.planetR * Math.sin(radians))
      .attr("stroke", "#ffffff")
      .attr("stroke-width", 0.5)
      .attr("planet-line", id);

    // load svg icon
    d3.xml(`/icons/planets/${id}.svg`).then((data: Document) => {
      const icon = data.documentElement;
      svg.node()?.appendChild(icon);

      d3.select(icon)
        .attr("width", iconSize)
        .attr("height", iconSize)
        .attr("x", x - iconSize / 2)
        .attr("y", y - iconSize / 2)
        .attr("type", "planet")
        .attr("style", "cursor:pointer; pointer-events:all;")
        .attr("data-planet-info", JSON.stringify(planet));

      // show details on click
      icon.addEventListener("click", function () {
        // get planet data from attribute and save to popup controls
        const dataString = this.getAttribute("data-planet-info");
        if (!dataString) return;
        const storedData = JSON.parse(dataString);
        setPopupControls((prev) => ({ ...prev, storedData }));
        // Check if there are already selected planets and reverse their state
        reversePlanetSelection();

        // select aspects not related to planet and make them transparent
        d3.selectAll(`line[aspect-planets]:not([aspect-planets*="${id}"])`)
          .attr("hide", true)
          .transition()
          .style("opacity", 0.3);

        d3.select(this)
          .transition()
          .duration(300)
          .attr("width", 32)
          .attr("height", 32)
          .on("start", function () {
            const zodiacNum = storedData.sign - 1;
            const zodiac = zodiacSigns[zodiacNum].name;
            setPopupControls((prev) => ({ ...prev, zodiac }));

            const aspects = document.querySelectorAll(
              `[aspect-planets*="${storedData.name}"]`,
            );
            setPopupControls((prev) => ({ ...prev, aspects, aspectsSymbols }));
            popupControls.open();
          });
      });
    });
  });
}

function reversePlanetSelection() {
  const scaledPlanets = d3.selectAll('svg[type="planet"][width="32"]');
  if (scaledPlanets.size() > 0) {
    // Scale down other scaled-up planet icons
    scaledPlanets.transition().attr("width", 24).attr("height", 24);
  }

  const hiddenAspects = d3.selectAll('line[aspect-planets][hide="true"]');
  if (hiddenAspects.size() > 0) {
    // Return opacity
    hiddenAspects.attr("hide", false);
    hiddenAspects.transition().style("opacity", 1);
  }
}

function drawAspects(
  svg: d3.Selection<SVGSVGElement, unknown, null, undefined>,
  data: calculatedChartData,
  radiuses: radiuses,
) {
  const aspects = data.aspects;

  for (let planetKey in aspects) {
    const aspectList = aspects[planetKey as keyof typeof aspects];
    if (aspectList.length > 0) {
      const planetName = planetKey;
      const longitude =
        data.astros[planetKey as keyof typeof data.astros].position
          .drawingLongitude;
      const radians1 = (longitude - 90) * (Math.PI / 180);
      const x1 = radiuses.CX + (radiuses.aspectR - 6) * Math.cos(radians1);
      const y1 = radiuses.CY - (radiuses.aspectR - 6) * Math.sin(radians1);

      // render aspect lines, save data to data attributes
      aspectList.forEach((aspect) => {
        const aspectName = aspect.name;
        const secondPlanet = aspect.second.name;
        const secondLongitude =
          data.astros[secondPlanet as keyof typeof data.astros].position
            .drawingLongitude;
        const radians2 = (secondLongitude - 90) * (Math.PI / 180);
        const x2 = radiuses.CX + (radiuses.aspectR - 6) * Math.cos(radians2);
        const y2 = radiuses.CY - (radiuses.aspectR - 6) * Math.sin(radians2);
        const line = svg
          .append("line")
          .attr("x1", x1)
          .attr("y1", y1)
          .attr("aspect-planets", `${planetName} ${secondPlanet}`)
          .attr("aspect-name", aspectName)
          .style(
            "stroke",
            aspectsColors[aspectName as keyof typeof aspectsColors],
          )
          .attr("x2", x2)
          .attr("y2", y2);
      });
    }
  }
}

function drawNatalChart(
  data: calculatedChartData,
  svgRef: SVGSVGElement,
  widthS: number | undefined,
  popupControls: popupControls,
  setPopupControls: React.Dispatch<React.SetStateAction<popupControls>>,
) {
  const width = widthS || window.innerWidth;
  const svg = d3.select(svgRef);
  const radiuses = {
    width: width,
    CX: width / 2,
    CY: width / 2,
    zodiacR: (width / 2) * 0.62,
    houseR: (width / 2) * 0.43,
    planetR: (width / 2) * 0.8,
    aspectR: (width / 2) * 0.32,
  };
  // draw planet circle
  drawCircle(svg, radiuses.CX, radiuses.CY, radiuses.planetR, "planet-circle");
  drawZodiac(svg, data.zodiac, radiuses);
  drawScaleLines(svg, data.axes.asc.position.longitude, radiuses);

  // draw houses circle covering inner space, prevent zodiac axes to mix with house axes
  drawCircle(svg, radiuses.CX, radiuses.CY, radiuses.houseR, "house-circle");
  drawHouses(svg, data.houses, radiuses);
  drawAxes(svg, data.axes, radiuses);

  // draw aspects circle to cover all axes and free up space for drawing aspects
  drawCircle(svg, radiuses.CX, radiuses.CY, radiuses.aspectR, "aspects-circle");
  drawPlanets(svg, data.astros, radiuses, popupControls, setPopupControls, data.zodiac);
  drawAspects(svg, data, radiuses);
}

export { drawNatalChart, reversePlanetSelection };
