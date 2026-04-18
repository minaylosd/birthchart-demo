import type { popupControls } from "../../types/draw";
import { useEffect } from "react";

type Props = {
  popupControls: popupControls;
};

const ChartPopup = ({ popupControls }: Props) => {
  const returnSecondPlanet = (aspect: Element) => {
    const planets = aspect.attributes[2].value
      .split(" ")
      .map((p) => p.trim())
      .filter(Boolean);

    return planets.find((p) => p !== popupControls.storedData.name);
  };

  useEffect(() => {
    console.log(popupControls);
  }, [popupControls]);

  return (
    <div className="w-full flex flex-col gap-4 px-0 md:px-10 py-10 md:mt-0">
      <div className="info-heading flex flex-col gap-2">
        <h3 className="info-h3 flex gap-2 items-center">
          {popupControls.storedData?.name}
          <img
            src={`/icons/planets/${popupControls.storedData?.name}.svg`}
            alt=""
            className="info-planet-icon"
          />
          in
          <img
            src={`/icons/zodiac-signs/${popupControls.zodiac}.svg`}
            alt=""
            className="info-zodiac-icon"
          />
          {popupControls.zodiac}
        </h3>
        <p className="info-deg">
          {popupControls.storedData?.position.degrees}°
          {popupControls.storedData?.position.minutes}′
          {popupControls.storedData?.position.seconds}″
        </p>
        <p className="info-type">type: {popupControls.storedData?.type}</p>
        {popupControls.storedData?.retrograde && (
          <div className="info-retrograde">retrograde</div>
        )}
      </div>

      <div className="info-scroll overflow-y-auto">
        {popupControls.aspects &&
          popupControls.aspects.length > 0 &&
          Array.from(popupControls.aspects).map((aspect: Element, index: number) => (
            <p
              key={index}
              className="info-aspect flex gap-2 items-center h-8">
              {aspect.attributes[3].value} {popupControls.storedData.name}
              <img
                src={`/icons/planets/${popupControls.storedData.name}.svg`}
                alt=""
                className="info-aspect-icon"
              />
              <span
                className={
                  aspect.attributes[3].value === "trigone"
                    ? "leading-4"
                    : "aspect-type-font-big leading-4"
                }>
                {popupControls.aspectsSymbols?.[aspect.attributes[3].value]}
              </span>
              <img
                src={`/icons/planets/${returnSecondPlanet(aspect)}.svg`}
                alt=""
                className="info-aspect-icon"
              />
              {returnSecondPlanet(aspect)}
            </p>
          ))}
      </div>

      <div
        className="absolute top-8 right-8"
        onClick={popupControls.close}>
        &#10005;
      </div>
    </div>
  );
};

export default ChartPopup;
