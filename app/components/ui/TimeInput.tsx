"use client";

import { useState } from "react";

const TimeInput = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) => {
  const [time, setTime] = useState(value || "");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setTime(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className="flex w-full items-center justify-between gap-8 cursor-pointer relative">
      <label htmlFor="birth-time">Time</label>

      <input
        type="time"
        id="birth-time"
        name="birth-time"
        required
        value={time}
        onChange={handleChange}
        className="text-2xl font-metana outline-none"
      />
    </div>
  );
};

export default TimeInput;
