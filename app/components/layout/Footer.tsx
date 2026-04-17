"use client";

const Footer = () => {
  return (
    <footer className="items-center justify-between hidden px-4 pt-5 md:flex md:px-10">
      <div className="flex flex-col gap-2 text-lg tracking-[2px]">
        <p>Current place: Moscow, Russia</p>
        <div className="flex items-center gap-4">
          <p>lat: 55.32542</p>
          <p>long: 37.5437</p>
        </div>
        <p>Time: 15:20</p>
      </div>
      <h3 className="text-right uppercase text-7xl font-metana">Agency</h3>
    </footer>
  );
};

export default Footer;
