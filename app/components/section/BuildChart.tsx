"use client";
import { useState } from "react";
import { calculatedChartData } from "../../types/horoscope";
import ChartForm from "../block/ChartForm";
import SvgChart from "../block/SvgChart";

const BuildChart = () => {
  const [chartData, setChartData] = useState<calculatedChartData | null>(null);
  return (
    <section
      id="build-chart"
      className="flex flex-col h-full min-h-svh gap-6 md:row-span-2 md:col-span-2 2xl:col-span-1 py-5 lg:py-0">
      <h1 className="mb-2 text-2xl font-metana">Build chart</h1>
      {!chartData && (
        <ChartForm
          value={chartData}
          onChange={setChartData}
        />
      )}
      {chartData && <SvgChart calculatedData={chartData} />}
    </section>
  );
};

export default BuildChart;
