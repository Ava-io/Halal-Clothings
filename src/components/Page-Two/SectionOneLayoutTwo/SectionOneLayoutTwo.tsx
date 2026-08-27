import { motion, type Variants } from "framer-motion";
import img1 from "../../../assets/Page2Image1.png";
import img2 from "../../../assets/Page2Image2.png";
import img3 from "../../../assets/Page2Image3.png";
import img4 from "../../../assets/Page2Image4.png";
import { FaShoppingCart } from "react-icons/fa";

const SectionOneLayoutTwo = () => {
  const images = [img1, img2, img3, img4];

  const imageVariants: Variants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 1.05,
    },
    visible: (index: number) => ({
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.8,
        delay: index * 0.15,
        ease: [0.22, 1, 0.36, 1],
      },
    }),
  };

  return (
    <div className="w-full overflow-hidden">
      {/* HERO TEXT */}
      <div className="px-5 sm:px-8 md:px-12 lg:px-20 xl:px-25 pt-20 sm:pt-24 md:pt-28 lg:pt-36 xl:pt-40 pb-8 sm:pb-10 md:pb-12">
        <div className="flex flex-col items-center justify-center text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="text-black font-sans"
          >
            <h1 className="font-normal font-stretch-expanded text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl">
              Soft Pieces for a
            </h1>

            <h2 className="font-normal font-stretch-expanded text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-7xl xl:text-8xl">
              purposeful life.
            </h2>

            <p className="mt-3 font-stretch-expanded italic text-xs sm:text-sm md:text-base lg:text-2xl xl:text-3xl">
              modesty designed with intention.
            </p>
          </motion.div>

          {/* HERO BUTTON */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mt-6 sm:mt-7 md:mt-8"
          >
            <button className="rounded-xl bg-black px-10 py-3 text-sm font-medium text-white transition-all duration-300 hover:scale-105 hover:bg-[#B4511F] sm:px-12 sm:py-4 sm:text-base md:px-16 md:py-5 md:text-lg lg:px-20 lg:text-xl">
              Shop Now
            </button>
          </motion.div>
        </div>
      </div>

      {/* IMAGE SECTION */}
      <section className="relative w-full overflow-hidden">
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <clipPath id="canoe-arch" clipPathUnits="objectBoundingBox">
              <path d="M0,0.15 C0.25,0.31 0.75,0.31 1,0.15 L1,0.90 C0.75,0.69 0.25,0.69 0,0.90 Z" />
            </clipPath>
          </defs>
        </svg>

        <motion.div
          className="-mt-8 sm:-mt-12 md:-mt-16 lg:-mt-20 xl:-mt-24 grid grid-cols-2 lg:grid-cols-4 gap-1.5 sm:gap-2 md:gap-3 lg:gap-4 xl:gap-5 h-150 sm:h-175 md:h-200 lg:h-225 xl:h-262.5 w-full"
          style={{ clipPath: "url(#canoe-arch)" }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {images.map((image, index) => (
            <motion.div
              key={index}
              className="relative h-full w-full overflow-hidden"
              custom={index}
              variants={imageVariants}
            >
              <img
                src={image}
                alt=""
                className="block h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
              />

              {index === images.length - 1 && (
                <motion.button
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6, delay: 0.7 }}
                  whileHover={{ scale: 1.08 }}
                  className="absolute top-1/2 left-1/2 z-20 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center whitespace-nowrap rounded-full bg-[#B4511F] px-4 py-2.5 text-xs font-medium text-white shadow-lg transition-colors duration-300 hover:bg-black sm:px-5 sm:py-3 sm:text-sm md:px-6 md:py-3.5 md:text-base lg:px-7 lg:py-4 lg:text-lg xl:px-8 xl:py-4 xl:text-xl"
                >
                  <span className="flex items-center gap-2">
                    <FaShoppingCart className="text-base sm:text-lg md:text-xl lg:text-2xl xl:text-3xl" />
                    <span>Checkout</span>
                  </span>
                </motion.button>
              )}
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default SectionOneLayoutTwo;
