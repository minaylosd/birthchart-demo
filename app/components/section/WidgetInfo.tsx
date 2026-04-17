"use client";
import Link from "next/link";

const WidgetInfo = () => {
  return (
    <div
      data-ref="widget"
      className="hidden md:flex flex-col gap-10 text-right col-start-3">
      <div className="flex flex-col gap-2">
        <h4 className="text-3xl font-metana">Moscow, Russia</h4>
        <p className="text-lg">2024-06-12 16:37, Wednesday</p>
        <p className="text-lg">Sun is in Gemini</p>
        <p className="mb-8 text-lg">Moon is 79% Waxing</p>
      </div>

      <div className="flex flex-col gap-5">
        <Link
          href="/"
          className="text-3xl uppercase font-metana relative overflow-hidden">
          <p>Build Chart →</p>
        </Link>
        <Link
          href="/"
          className="text-3xl uppercase font-metana relative overflow-hidden">
          <p>My Charts →</p>
        </Link>
        <Link
          href="/"
          className="mb-5 text-3xl uppercase font-metana relative overflow-hidden">
          <p>Transits →</p>
        </Link>
      </div>
    </div>
  );
};

export default WidgetInfo;
