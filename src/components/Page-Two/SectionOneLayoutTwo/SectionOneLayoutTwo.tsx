import { motion, type Variants } from "framer-motion";
import img1 from "../../../assets/Page2Image1.png";
import img2 from "../../../assets/Page2Image2.png";
import img3 from "../../../assets/Page2Image3.png";
import img4 from "../../../assets/Page2Image4.png";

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
    <div>
      <div className="px-5 sm:px-8 md:px-12 lg:px-20 xl:px-25 py-4 sm:py-5">
        <div className="justify-center flex items-center mt-40 flex-col">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className=" flex items-center justify-center text-center "
          >
            <div className="text-black font-sans ">
              <h1 className="font-normal  font-stretch-expanded text-3xl  sm:text-4xl md:text-5xl lg:text-8xl">
                Soft Pieces for a
              </h1>

              <h2 className="font-normal font-stretch-expanded text-3xl  sm:text-4xl md:text-5xl lg:text-8xl">
                purposeful life.
              </h2>

              <p className="mt-3 font-stretch-expanded italic text-xs sm:text-sm md:text-base lg:text-3xl">
                modesty designed with intention.
              </p>
            </div>
          </motion.div>

          <div className="flex items-center justify-center  mt-8">
            <button className="py-5 px-20 text-white bg-black border border-light text-xl rounded-2xl">
              Shop Now
            </button>
          </div>
        </div>
      </div>

      {/* <svg width="0" height="0" className="absolute">
        <defs>
          <clipPath id="canoe-arch" clipPathUnits="objectBoundingBox">
            <path d="M0,0.15 C0.25,0.31 0.75,0.31 1,0.15 L1,0.85 C0.75,0.69 0.25,0.69 0,0.85 Z" />
          </clipPath>
        </defs>
      </svg>

      <div
        className="-mt-30 grid grid-cols-4 gap-5 h-[1100px] "
        style={{ clipPath: "url(#canoe-arch)" }}
      >
        <div className=" h-full overflow-hidden ">
          <img
            src={img1}
            alt=""
            className="w-full h-full object-cover object-[center_20%]"
          />
        </div>
        <div className=" h-full overflow-hidden">
          <img
            src={img2}
            alt=""
            className="w-full h-full object-cover object-[center_20%]"
          />
        </div>
        <div className=" h-full overflow-hidden">
          <img
            src={img3}
            alt=""
            className="w-full h-full object-cover object-[center_20%]"
          />
        </div>
        <div className=" h-full overflow-hidden">
          <img
            src={img4}
            alt=""
            className="w-full h-full object-cover object-[center_20%]"
          />
        </div>
      </div> */}

      <section className="relative w-full overflow-hidden">
        {/* SVG Clip Path */}
        <svg width="0" height="0" className="absolute" aria-hidden="true">
          <defs>
            <clipPath id="canoe-arch" clipPathUnits="objectBoundingBox">
              <path
                d="
                M0,0.15
                C0.25,0.31 0.75,0.31 1,0.15
                L1,0.85
                C0.75,0.69 0.25,0.69 0,0.85
                Z
              "
              />
            </clipPath>
          </defs>
        </svg>

        {/* Image Section */}
        <motion.div
          className="
          -mt-10
          sm:-mt-16
          md:-mt-20
          lg:-mt-24
          xl:-mt-30

          grid
          grid-cols-2
          lg:grid-cols-4

          gap-2
          sm:gap-3
          md:gap-4
          lg:gap-5

          h-150
          sm:h-175
          md:h-200
          lg:h-237.5
          xl:h-275

          w-full
        "
          style={{
            clipPath: "url(#canoe-arch)",
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{
            once: true,
            amount: 0.2,
          }}
        >
          {images.map((image, index) => (
            <motion.div
              key={index}
              className="h-full w-full overflow-hidden"
              custom={index}
              variants={imageVariants}
            >
              <img
                src={image}
                alt=""
                className="
                block
                w-full
                h-full
                object-cover
                object-center

                transition-transform
                duration-700
                hover:scale-105
              "
              />
            </motion.div>
          ))}
        </motion.div>
      </section>
    </div>
  );
};

export default SectionOneLayoutTwo;
