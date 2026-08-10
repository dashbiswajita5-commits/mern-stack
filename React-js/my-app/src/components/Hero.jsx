const Hero = () => {
  return (
    <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 py-10">

      {/* Left Content */}
      <div className="md:w-1/2">
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight">
          YOUR FEET <br /> DESERVE <br /> THE BEST
        </h1>
        <p className="mt-6 text-gray-600 max-w-md">
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.
          YOUR FEET DESERVE THE BEST AND WE’RE HERE TO HELP YOU WITH OUR SHOES.
        </p>

        {/* Buttons */}
        <div className="mt-6 flex gap-4">
          <button className="bg-red-500 text-white px-6 py-3 rounded-md font-medium hover:bg-red-600">
            Shop Now
          </button>
          <button className="border border-gray-400 px-6 py-3 rounded-md font-medium hover:bg-gray-100">
            Category
          </button>
        </div>

        {/* Available On */}
        <div className="mt-6">
          <p className="text-sm text-gray-500">Also Available On</p>
          <div className="flex gap-4 mt-2">
            <img src="https://tse4.mm.bing.net/th/id/OIP.RH6B5bA4OtV54kFaybVENgHaHa?r=0&pid=Api&P=0&h=180" alt="flipkart" className="w-8" />
            <img src="" alt="amazon" className="w-8" />
          </div>
        </div>
      </div>

      {/* Right Image */}
      <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
        <img
          src="https://images.tv9hindi.com/wp-content/uploads/2026/05/virat-kohli-white-and-cricket-shoes.jpg"
          alt="shoe"
          className="w-[400px] md:w-[500px]"
        />
      </div>
    </section>
  );
};
export default Hero;