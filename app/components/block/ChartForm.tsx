"use client";
import { useState, useEffect } from "react";
import { ChartFormState } from "../../types/chartForm";
import DateInput from "../ui/DateInput";
import Timeinput from "../ui/TimeInput";
import CityInput from "../ui/CityInput";
import ChartFormInfoDisplay from "../ui/CityFormInfoDisplay";

const ChartForm = () => {
  const [form, setForm] = useState<ChartFormState>({
    date: "",
    time: "",
    latitude: "",
    longitude: "",
    timezone: "",
  });
  const [isFormFilled, setIsFormFilled] = useState(false);
  const [isCityFilled, setIsCityFilled] = useState(false);

  const handleCitySelect = (cityData: { latitude: string; longitude: string; timezone: string }) => {
    setForm((prev: ChartFormState) => ({
      ...prev,
      latitude: cityData.latitude,
      longitude: cityData.longitude,
      timezone: cityData.timezone,
    }));
    console.log("Selected city data:", cityData);
  }

  useEffect(() => {
    const { date, time, latitude, longitude, timezone } = form;
    setIsFormFilled(!!date && !!time && !!latitude && !!longitude && !!timezone);
    setIsCityFilled(!!latitude && !!longitude && !!timezone);
    console.log("Form state updated:", form);
  }, [form]);

  return (
    <form className="flex flex-col justify-between gap-4 grow">
      {/* <div className="field date flex flex-col gap-px relative w-full py-2 px-2 transition-colors duration-300 ease-out bg-[#9B89FF] rounded-full border border-white">
        <label
          htmlFor="birth-date"
          className="text-[0.625rem] font-display text-left py-0 px-2">
          Date
        </label>
        <input
          className="bg-transparent color-white font-main border border-none outline-none rounded-3xl text-sm py-0 px-2"
          id="birth-date"
          name="birth-date"
          type="date"
          required
          value={dateRef}
          onChange={(e) => setDateRef(e.target.value)}
        />
      </div>

      <div className="field date flex flex-col gap-px relative w-full py-2 px-2 transition-colors duration-300 ease-out bg-[#9B89FF] rounded-full border border-white">
        <label
          htmlFor="birth-time"
          className="text-[0.625rem] font-display text-left py-0 px-2">
          Time
        </label>
        <input
          className="bg-transparent color-white font-main border border-none outline-none rounded-3xl text-sm py-0 px-2"
          id="birth-time"
          name="birth-time"
          type="time"
          required
          value={timeRef}
          onChange={(e) => setTimeRef(e.target.value)}
        />
      </div>

      <div className="col-span-2">
        <CityInput />
      </div> */}
      <DateInput value={form.date} onChange={(value) => setForm((prev) => ({ ...prev, date: value }))} />
      <Timeinput value={form.time} onChange={(value) => setForm((prev) => ({ ...prev, time: value }))} />
      <CityInput onCitySelect={handleCitySelect} />
      
      {isCityFilled && <ChartFormInfoDisplay {...form} />}
      <div className="grow"></div>
      {isFormFilled && <button className="bg-[#9B89FF] text-white py-2 px-4 rounded-full mt-4 w-full">Submit</button>}
    </form>
  );
};

export default ChartForm;
