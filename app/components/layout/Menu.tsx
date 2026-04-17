"use client";
import Link from "next/link";

const today = new Date().toLocaleDateString();

const Menu = () => {
  return (
    <div
      className="md:absolute z-10 -bottom-full right-10 md:bottom-30 md:right-10 overflow-hidden h-0 w-0 flex self-end"
      data-ref="nav">
      <div className="md:rounded-tl-[45px] md:rounded-tr-[15px] md:rounded-br-[45px] md:rounded-bl-[15px] rounded-tl-[30px] rounded-tr-[30px] rounded-br-none rounded-bl-none bg-[#2b2b2b] w-fit flex flex-col h-full gap-4 px-4 md:px-10 py-10 md:mt-0 shadow-xl lg:shadow-none ">
        <nav>
          <Link
            href="/"
            className="cursor-pointer">
            <div>
              <h3>Home</h3>
              <p>News, blog articles, about app etc.</p>
            </div>
            <div>
              <p className="link">/</p>
              <p className="rand">lat: nn,m7, lon: -ii,12</p>
            </div>
          </Link>
          <Link
            href="/"
            className="cursor-pointer">
            <div>
              <h3>Charts</h3>
              <p>List of saved charts</p>
            </div>
            <div>
              <p className="link">/charts</p>
              <p className="rand">n = 3</p>
            </div>
          </Link>
          <Link
            href="/"
            className="cursor-pointer">
            <div>
              <h3>Get positions</h3>
              <p>Get planets position for any moment</p>
            </div>
            <div>
              <p className="link">/position</p>
              <p className="rand">{today}</p>
            </div>
          </Link>
          <Link
            href="/"
            className="cursor-pointer">
            <div>
              <h3>Transits</h3>
              <p>Get current transits</p>
            </div>
            <div>
              <p className="link">/transits</p>
              <p className="rand">
                moon <span className="opposition">&#x2A3B;</span> venus
              </p>
            </div>
          </Link>
          <Link
            href="/"
            className="cursor-pointer">
            <div>
              <h3>Test page</h3>
              <p>During testing UI</p>
            </div>
            <div>
              <p className="link">/transits</p>
              <p className="rand">
                moon <span className="opposition">&#x2A3B;</span> venus
              </p>
            </div>
          </Link>
        </nav>
      </div>
    </div>
  );
};

export default Menu;
