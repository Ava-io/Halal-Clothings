import frame1 from "../../../assets/Frame 29.png";
import frame2 from "../../../assets/image 57 (1).png";
import frame3 from "../../../assets/image 65 (1).png";
import frame4 from "../../../assets/image 67.png";
import { motion } from "framer-motion";
import frame5 from "../../../assets/image 68.png";

interface ImageArray {
  image: string;
  description: string;
  amount: string;
}

const SectionTwoLayoutTwo = () => {
  const StatsArray: ImageArray[] = [
    { image: frame1, description: "SAKAN", amount: "#80,500" },
    { image: frame2, description: "WARDA", amount: "#80,500" },
    { image: frame3, description: "AYRA", amount: "#80,500" },
    { image: frame4, description: "IHSAN", amount: "#80,500" },
  ];

  return (
    <div className="px-5 sm:px-8 md:px-12 lg:px-20 xl:px-25 py-4 sm:py-5">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="justify-center flex items-center flex-col gap-5 sm:gap-7 text-center"
      >
        <div>
          <span className="text-[#5C4033CC] text-sm sm:text-base md:text-lg lg:text-xl tracking-widest font-sans">
            AS WORN & LOVED BY THE NAYRA MUSE
          </span>
        </div>
        <div>
          <span className="text-[28px] sm:text-[36px] md:text-[42px] lg:text-[50px] font-normal font-lufga leading-tight">
            Timeless Abayas for every Season
          </span>
        </div>

        <div className="flex flex-wrap justify-center gap-2 sm:gap-3">
          <button className="border border-black/30 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-gray-500 bg-white text-sm sm:text-base md:text-lg lg:text-xl hover:text-white hover:bg-black">
            ALL
          </button>
          <button className="border border-black/30 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-gray-500 bg-white text-sm sm:text-base md:text-lg lg:text-xl hover:text-white hover:bg-black">
            BESTSELLERS
          </button>
          <button className="border border-black/30 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-gray-500 bg-white text-sm sm:text-base md:text-lg lg:text-xl hover:text-white hover:bg-black">
            NEW IN
          </button>
          <button className="border border-black/30 px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-gray-500 bg-white text-sm sm:text-base md:text-lg lg:text-xl hover:text-white hover:bg-black">
            MODEST FASHION
          </button>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mt-10 sm:mt-12 md:mt-15"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 sm:gap-x-8 lg:gap-x-12 gap-y-10">
          {StatsArray.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: "easeOut",
              }}
              className="w-full mx-auto"
            >
              {/* Image */}
              <div className="w-full aspect-3/4 max-w-125 mx-auto">
                <img
                  src={item.image}
                  alt=""
                  className="w-full h-full object-cover rounded-2xl sm:rounded-[20px] lg:rounded-[25px]"
                />
              </div>

              {/* Description */}
              <div className="flex flex-col">
                <div className="gap-2 flex flex-col">
                  <div className="flex gap-2 mt-4 sm:mt-5">
                    <div className="size-4 sm:size-5 rounded-full bg-[#c78583]"></div>
                    <div className="size-4 sm:size-5 rounded-full bg-[#410209]"></div>
                    <div className="size-4 sm:size-5 rounded-full bg-[#e7dcce]"></div>
                  </div>

                  <p className="text-left text-sm sm:text-base font-light tracking-widest text-[#5c4033]">
                    {item.description}
                  </p>
                </div>

                <div>
                  <h3 className="mt-2 text-black tracking-wider font-poppins text-left text-xl sm:text-2xl lg:text-3xl font-semibold">
                    {item.amount}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="items-center flex justify-center mt-12 sm:mt-16 md:mt-20"
      >
        <button className="py-3 sm:py-4 px-6 sm:px-8 border-black rounded-[10px] border-2 text-base sm:text-lg md:text-xl tracking-wider">
          View all Product
        </button>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mt-16 sm:mt-20 md:mt-25 bg-[#D5999333] py-10 px-4 rounded-[25px]"
      >
        <div className="flex flex-col md:flex-row gap-6 md:gap-2">
          {/* text div */}
          <div className="flex flex-col gap-3 py-8 md:py-20 px-4 md:pl-7 md:flex-1">
            <span className="font-lufga tracking-widest text-[#5C4033CC] text-base sm:text-lg md:text-[20px]">
              LOOK & DISCOVER
            </span>
            <span className="text-3xl sm:text-4xl md:text-5xl font-lufga font-semibold">
              THE NAYRAS
            </span>
            <span className="text-2xl sm:text-3xl md:text-4xl font-medium font-lufga">
              Lookbook
            </span>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="max-w-xs text-sm sm:text-[15px] leading-relaxed text-gray-600 font-light font-lufga tracking-wide"
            >
              Curated edits from our collections from minimalist everyday drapes
              to statement occasion pieces explore every abaya, styled the way
              our habibtys wear it
            </motion.p>

            <div className="mt-4">
              <button className="py-3 sm:py-4 px-5 sm:px-6 border-black bg-black text-white rounded-[10px] border-2 text-base sm:text-lg md:text-xl tracking-wider">
                EXPLORE THE LOOKS
              </button>
            </div>
          </div>

          {/* image right div */}
          <div className="md:flex-[1.5] pr-6">
            <img
              src={frame5}
              alt=""
              className="w-full aspect-4/5 md:aspect-auto md:h-full object-cover rounded-2xl md:rounded-[25px]"
            />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionTwoLayoutTwo;
