import { motion } from "framer-motion";
import heroImage from "../../assets/Rectangle 1 (1).png";
import imageOne from "../../assets/Rectangle 1 (2).png";
import imageTwo from "../../assets/Rectangle 2.png";
import imageThree from "../../assets/Frame 33.png";


interface ImageArray {
  image: string;
  description: string;
  amount: string;
}

const HeroComponent = () => {
  const StatsArray: ImageArray[] = [
    {
      image: imageOne,
      description: "IHSAN",
      amount: "#80,500",
    },
    {
      image: imageTwo,
      description: "IHSAN",
      amount: "#80,500",
    },
    {
      image: imageThree,
      description: "IHSAN",
      amount: "#80,500",
    },
  ];
  return (
    <div>
      <div className="w-full">
        <div className="relative w-full h-125 sm:h-150 md:h-175 lg:h-217.5">
          {/* Hero Image */}
          <img
            src={heroImage}
            alt="Nayra fashion"
            className="w-full h-full object-cover"
          />

          {/* Hero Text */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center text-center px-4"
          >
            <div className="text-white font-sans ">
              <h1 className="font-semibold  font-stretch-expanded text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-7xl">
                Soft Pieces for a
              </h1>

              <h2 className="font-semibold font-stretch-expanded text-3xl leading-tight sm:text-4xl md:text-5xl lg:text-7xl">
                purposeful life.
              </h2>

              <p className="mt-3 font-stretch-expanded italic text-xs sm:text-sm md:text-base lg:text-lg">
                modesty designed with intention.
              </p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-24 sm:mt-32 md:mt-40 lg:mt-50 px-5 sm:px-8 md:px-12"
        >
          <div className="flex flex-col gap-3 sm:gap-4 items-center justify-center text-center">
            <motion.span
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-[#5c4033] font-serif text-sm sm:text-base md:text-xl lg:text-2xl"
            >
              AS WORN & LOVED BY HAYABEAUTS
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-serif font-stretch-expanded"
            >
              OUR BEST SELLERS
            </motion.h1>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-10 sm:mt-12 md:mt-15 px-5 sm:px-8 md:px-12 lg:px-20 xl:px-25"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3  gap-x-8 sm:gap-x-10 ">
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
                className="w-full h-auto mx-auto sm:mx-0"
              >
                {/* Image */}
                <div className="w-full h-100">
                  <img
                    src={item.image}
                    alt=""
                    className="w-full  h-full object-cover rounded-[25px]"
                  />
                </div>

                {/* Description */}
                <div className="flex justify-between items-center">
                  <div>
                    <p className="mt-4 text-left sm:text-base font-light  text-[#5c4033]">
                      {item.description}
                    </p>

                    {/* Amount / Title */}
                    <h3 className="mt-2 text-black text-left text-3xl sm:text-2xl font-semibold">
                      {item.amount}
                    </h3>
                  </div>

                  <div className="flex gap-2">
                    <div className="size-5 rounded-full bg-[#c78583] p-2"></div>
                    <div className="size-5 rounded-full bg-[#410209] p-2"></div>
                    <div className="size-5 rounded-full bg-[#e7dcce] p-2"></div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
      <div className="flex items-center justify-center mt-5">
       <button className="p-4 border border-light text-xl rounded-lg">
        View all Products
       </button>
      </div>
    </div>
  );
};

export default HeroComponent;
