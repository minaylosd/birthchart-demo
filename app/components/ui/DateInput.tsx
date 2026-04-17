"use client";

import { useState } from "react";

const DateInput = ({
  value,
  onChange,
}: {
  value: string;
  onChange: (value: string) => void;
}) => {
  const [date, setDate] = useState(value || "");
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setDate(e.target.value);
    onChange(e.target.value);
  };

  return (
    <div className="flex w-full items-center justify-between gap-8 cursor-pointer">
      <label htmlFor="birth-date">Date</label>

      <input
        type="date"
        id="birth-date"
        name="birth-date"
        required
        value={date}
        onChange={handleChange}
        className="text-2xl font-metana outline-none"
      />
    </div>
  );
};

export default DateInput;
