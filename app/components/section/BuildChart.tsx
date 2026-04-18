"use client";
import { useState } from "react";
import ChartForm from "../block/ChartForm";
import { calculatedChartData } from "../../types/horoscope";

const BuildChart = () => {
  const [chartData, setChartData] = useState<calculatedChartData | null>(null);
  return (
    <section
      id="build-chart"
      className="flex flex-col h-full min-h-svh gap-6 md:row-span-2 md:col-span-2 2xl:col-span-1 py-5 lg:py-0">
      <h1 className="mb-2 text-2xl font-metana">Build chart</h1>
      {!chartData && <ChartForm value={chartData} onChange={setChartData} />}
    </section>
  );
};

export default BuildChart;
