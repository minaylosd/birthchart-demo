"use client";
import { ChartFormState } from "../../types/chartForm";

const ChartFormInfoDisplay = (form: ChartFormState) => {
  return (
    <div className="flex flex-col w-full gap-2">
      <p className="flex w-full items-center justify-between gap-8">
        <span>Latitude</span>
        <span className="text-2xl font-metana">{form.latitude}</span>
      </p>
      <p className="flex w-full items-center justify-between gap-8">
        <span>Longitude</span>
        <span className="text-2xl font-metana">{form.longitude}</span>
      </p>
      <p className="flex w-full items-center justify-between gap-8">
        <span>Timezone</span>
        <span className="text-2xl font-metana">{form.timezone}</span>
      </p>
      <p className="text-sm text-white/50">
        * Please consider to double-check the timezone because in some cases
        related to seasonal changes it might not be accurate, and therefore may
        affect the results. If it's incorrect - please manually update the time
        to compensate for any discrepancies. Automatic timezone detection with
        historical values is currently in development.
      </p>
    </div>
  );
};

export default ChartFormInfoDisplay;
