import Slider from "react-slick";
import image1 from "../assets/logo.jpg";
import image2 from "../assets/logo1.jpg";
import image3 from "../assets/logo2.jpg";

const LogoCarousel = () => {
  const logos = [
    {
      id: 1,
      src: image1,
      alt: "University of Moratuwa",
    },
    {
      id: 2,
      src: image2,
      alt: "Cisco",
    },
    {
      id: 3,
      src: image3,
      alt: "University of Colombo",
    },
  ];

  const settings = {
    dots: false,
    infinite: true,
    speed: 2000,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    pauseOnHover: false,
    arrows: false,
    responsive: [
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <>
    <div className="w-full bg-blue-800 py-4">
      <div className=" mx-auto gap-2">
        <Slider {...settings}>
          {logos.map((logo) => (
            <div key={logo.id} className="px-4">
              <img
                src={logo.src}
                alt={logo.alt}
                className="h-24 object-contain mx-auto"
              />
            </div>
          ))}
        </Slider>
      </div>
      
    </div>
    <div class="bg-white  py-6 text-center">
  <h1 class="text-2xl md:text-3xl font-extrabold text-black  font-bell">
    - SHAPING THE FUTURE OF CPUS WITH MCS -
  </h1>
  <a href="#apply" class="text-red-600 underline font-semibold mt-2 inline-block font-bell ">
    Apply Now
  </a>
</div>

    
    </>
    
  );
};

export default LogoCarousel;
