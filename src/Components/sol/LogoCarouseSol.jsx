import React from 'react';
import Marquee from 'react-fast-marquee';

const images = [
  "https://tailwindcss.com/plus-assets/img/logos/158x48/transistor-logo-gray-900.svg",
  "https://tailwindcss.com/plus-assets/img/logos/158x48/reform-logo-gray-900.svg",
  "https://tailwindcss.com/plus-assets/img/logos/158x48/tuple-logo-gray-900.svg",
  "https://tailwindcss.com/plus-assets/img/logos/158x48/savvycal-logo-gray-900.svg",
  "https://tailwindcss.com/plus-assets/img/logos/158x48/statamic-logo-gray-900.svg",
  "https://tailwindcss.com/plus-assets/img/logos/158x48/tuple-logo-gray-900.svg",
  "https://tailwindcss.com/plus-assets/img/logos/158x48/savvycal-logo-gray-900.svg",
];

const LogoCarouselSol = React.memo(() => {
  return (
    <div className="mt-[100px] mb-[150px] text-center">
      <div className="mb-[50px]">
        <h1 className="text-5xl font-medium">Transform data into a competitive edge</h1>
      </div>

      <div className="mx-32 mt-36">
        <Marquee direction="right" speed={50} delay={0} key="marquee">
          {images.map((img, index) => (
            <div className="mx-[30px]" key={index}>
              <img src={img} alt={`Logo ${index + 1}`} className="w-[80%] h-auto" /> {/* Increased width to 80% */}
            </div>
          ))}
        </Marquee>
      </div>
    </div>
  );
});

export default LogoCarouselSol;