"use client";
import { useState, useEffect } from "react";
import { ChartFormState } from "../../types/chartForm";
import DateInput from "../ui/DateInput";
import Timeinput from "../ui/TimeInput";
import CityInput from "../ui/CityInput";
import ChartFormInfoDisplay from "../ui/CityFormInfoDisplay";
import { getHoroscope } from "../../lib/horoscopeApi";
import { calculatedChartData } from "@/app/types/horoscope";

const ChartForm = ({ value, onChange }: { value: calculatedChartData | null; onChange: (data: calculatedChartData | null) => void }) => {
  const [form, setForm] = useState<ChartFormState>({
    date: "",
    time: "",
    latitude: "",
    longitude: "",
    timezone: "",
  });
  const [isFormFilled, setIsFormFilled] = useState(false);
  const [isCityFilled, setIsCityFilled] = useState(false);
  const [fetchError, setFetchError] = useState<string | null>(null);

  const handleCitySelect = (cityData: { latitude: string; longitude: string; timezone: string }) => {
    setForm((prev: ChartFormState) => ({
      ...prev,
      latitude: cityData.latitude,
      longitude: cityData.longitude,
      timezone: cityData.timezone,
    }));
  }

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    getHoroscope(form)
      .then((data) => {
        console.log("Horoscope data:", data);
        onChange(data);
      })
      .catch((error) => {
        setFetchError(error.message || "An error occurred while fetching horoscope data.");
      });
  };

  useEffect(() => {
    const { date, time, latitude, longitude, timezone } = form;
    setIsFormFilled(!!date && !!time && !!latitude && !!longitude && !!timezone);
    setIsCityFilled(!!latitude && !!longitude && !!timezone);
    console.log("Form state updated:", form);
  }, [form]);

  return (
    <form onSubmit={handleSubmit} className="flex flex-col justify-between gap-4 grow">
      <DateInput value={form.date} onChange={(value) => setForm((prev) => ({ ...prev, date: value }))} />
      <Timeinput value={form.time} onChange={(value) => setForm((prev) => ({ ...prev, time: value }))} />
      <CityInput onCitySelect={handleCitySelect} />
      
      {isCityFilled && <ChartFormInfoDisplay {...form} />}

      {fetchError && <p className="text-red-500">{fetchError}</p>}
      
      <div className="grow"></div>
      {isFormFilled && <button type="submit" className="bg-[#9B89FF] text-white py-2 px-4 rounded-full mt-4 w-full">Submit</button>}
    </form>
  );
};

export default ChartForm;
