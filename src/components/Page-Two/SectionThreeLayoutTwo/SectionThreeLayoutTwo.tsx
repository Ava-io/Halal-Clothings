import { motion } from "framer-motion";
import videopng from "../../../assets/frame6Video.png";
import video from "../../../assets/frameVideo.mp4";
import { useState, useRef } from "react";
import landscape from "../../../assets/image 56 (1).png";

interface ReviewArray {
  icon: string;
  review: string;
  name: string;
}

const SectionThreeLayoutTwo = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    const vid = videoRef.current;
    if (!vid) return;

    if (!isPlaying) {
      vid.play();
    } else {
      vid.pause();
    }
    setIsPlaying(!isPlaying);
  };

  const Review: ReviewArray[] = [
    {
      icon: "⭐️⭐️⭐️⭐️⭐️",
      review:
        "The quality is amazing for the price. I ordered one for Eid and got so many compliments. It drapes beautifully and the stitching feels premium. Already planning my next order!",
      name: "MARYAM • SAKAN ABAYA",
    },
    {
      icon: "⭐️⭐️⭐️⭐️⭐️",
      review:
        "Finally an abaya brand that understands modest fashion without compromising on style. Fast shipping, true to size, and the colors are even prettier in person. Highly recommend to every hijabi out there",
      name: "LUJAIN • WARDA ABAYA",
    },
    {
      icon: "⭐️⭐️⭐️⭐️⭐️",
      review:
        "I've bought abayas from so many brands, but nothing compares to NAYRA. The fabric is so soft and the fit is perfect not too heavy, not too sheer. I genuinely feel like a habibti wearing it!",
      name: "AFRA • IHSAN ABAYA",
    },
  ];

  return (
    <div>
      <div className="px-5 sm:px-8 md:px-12 lg:px-20 xl:px-25 py-4 sm:py-5 mt-16 sm:mt-20 md:mt-25">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="items-center flex flex-col gap-3 sm:gap-4 justify-center text-center"
        >
          <span className="font-lufga text-sm sm:text-base md:text-lg lg:text-xl tracking-widest text-[#5C4033CC]">
            REVIEWS FROM OUR MUSES
          </span>
          <span className="text-black text-[32px] sm:text-[40px] md:text-[50px] font-semibold font-lufga tracking-normal">
            Testimonials
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-10 sm:mt-12 md:mt-15"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-5 sm:gap-x-8 lg:gap-x-12 gap-y-8 sm:gap-y-10">
            {Review.map((item, index) => (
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
                className="w-full mx-auto border rounded-[20px] sm:rounded-[25px] py-6 sm:py-8 px-5 sm:px-6"
              >
                <div className="flex flex-col gap-2">
                  <div className="text-base sm:text-lg">{item.icon}</div>
                  <div className="pt-3 sm:pt-4">
                    <motion.p
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.6, delay: 0.1 }}
                      className="text-sm sm:text-base md:text-lg leading-relaxed text-gray-600 font-light font-lufga tracking-wide"
                    >
                      {item.review}
                    </motion.p>
                  </div>
                  <div className="pt-3 sm:pt-4 font-lufga text-sm sm:text-base md:text-lg">
                    {item.name}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      <div className="bg-[#F3F2F2] px-5 sm:px-8 md:px-12 lg:px-20">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="mt-16 sm:mt-20 md:mt-25 py-10 px-4 rounded-[25px]"
        >
          <div className="flex flex-col md:flex-row gap-6 md:gap-2">
            {/* text div */}
            <div className="flex flex-col gap-3 py-8 md:py-20 px-4 md:pl-7 md:flex-1">
              <span className="font-lufga tracking-widest text-[#5C4033CC] text-base sm:text-lg md:text-[20px]">
                OUR STORY
              </span>
              <span className="text-3xl sm:text-4xl md:text-5xl font-lufga font-semibold">
                Made for the
              </span>
              <span className="text-3xl sm:text-4xl md:text-5xl font-semibold font-lufga">
                international women.
              </span>
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="max-w-xl text-sm sm:text-base md:text-lg leading-relaxed text-gray-600 font-light font-lufga tracking-wide"
              >
                NAYRA is a brand that create abayas that reflect who we are,
                women who want to honor our faith without compromising on
                comfort, quality, or self-expression. Every piece is
                thoughtfully designed with the everyday habibti in mind, from
                the fabric we choose to the way each abaya drapes and moves.
                What started as a small, personal vision has grown into a
                community of women who wear their faith with confidence and
                grace.
              </motion.p>

              <div className="mt-4">
                <button className="py-3 sm:py-4 px-5 sm:px-6 border-black bg-black text-white rounded-[10px] border-2 text-base sm:text-lg md:text-xl tracking-wider">
                  EXPLORE THE LOOKS
                </button>
              </div>
            </div>

            {/* video right div */}
            <div className="md:flex-1 pr-0 md:pr-3 relative self-stretch">
              <video
                ref={videoRef}
                poster={videopng}
                src={video}
                className="w-full h-[700px] aspect-[4/5] md:aspect-auto object-cover rounded-2xl md:rounded-[25px]"
                onClick={togglePlay}
                onEnded={() => setIsPlaying(false)}
                playsInline
              />
              {!isPlaying && (
                <button
                  onClick={togglePlay}
                  aria-label="Play video"
                  className="absolute inset-0 flex items-center justify-center"
                >
                  <span className="flex items-center justify-center size-14 sm:size-16 md:size-20 rounded-full bg-white/80 hover:bg-white transition-colors">
                    <svg
                      viewBox="0 0 24 24"
                      fill="black"
                      className="w-6 h-6 sm:w-7 sm:h-7 md:w-8 md:h-8 ml-1"
                    >
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </span>
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="mt-16 sm:mt-20 md:mt-30 relative"
      >
        <div className="w-full h-100 sm:h-112.5 md:h-125">
          <img src={landscape} alt="" className="w-full h-full object-cover" />
        </div>
        <div className="absolute inset-0 flex flex-col gap-4 items-center justify-center px-4 text-center">
          <div className="flex flex-col gap-1 sm:gap-2 items-center justify-center">
            <span className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium font-lufga tracking-wide">
              Be the First to Shop
            </span>
            <span className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-medium font-lufga tracking-wide">
              Our New Arrivals
            </span>
          </div>

          <div className="mt-4 flex flex-col sm:flex-row w-full max-w-md sm:max-w-lg gap-3 sm:gap-0">
            <input
              type="email"
              placeholder="Email address"
              className="p-3 sm:p-4 md:p-6 border text-white font-lufga text-sm sm:text-base md:text-xl rounded-lg sm:rounded-r-none flex-1 min-w-0"
            />
            <button className="bg-white hover:bg-white/15 text-black hover:text-gray-300 py-3 sm:py-4 md:py-6 px-6 sm:px-8 md:px-15 rounded-lg sm:rounded-l-none text-sm sm:text-base md:text-xl font-lufga">
              Sign Up
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default SectionThreeLayoutTwo;
