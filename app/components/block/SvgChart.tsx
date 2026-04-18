import { useRef, useEffect, useState } from "react";
import { drawNatalChart, reversePlanetSelection } from "../../lib/draw";
import { calculatedChartData } from "../../types/horoscope";
import { popupControls } from "../../types/draw";
import ChartPopup from "../ui/ChartPopup";

type Props = {
  calculatedData: calculatedChartData;
};

const SvgChart = ({ calculatedData }: Props) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const [isPopupOpen, setIsPopupOpen] = useState(false);
  const openPopup = () => setIsPopupOpen(true);
  const closePopup = () => {
    setIsPopupOpen(false);
    reversePlanetSelection();
  };

  const [popupControls, setPopupControls] = useState<popupControls>({
    storedData: null,
    open: openPopup,
    close: closePopup,
    aspects: null,
    zodiac: null,
    aspectsSymbols: null,
  });

  useEffect(() => {
    if (svgRef.current) {
      const width = svgRef.current.clientWidth;
      drawNatalChart(
        calculatedData,
        svgRef.current,
        width,
        popupControls,
        setPopupControls,
      );
    }
  }, [calculatedData]);

  return (
    <div className="flex flex-col w-full grow">
      <svg
        ref={svgRef}
        className="flex w-full grow aspect-[1/1.05]"
        id="natalChart"></svg>
      {isPopupOpen && <ChartPopup popupControls={popupControls} />}
    </div>
  );
};

export default SvgChart;
