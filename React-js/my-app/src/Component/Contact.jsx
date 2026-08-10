import { useState } from "react";

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleChange = (e) => {
    setForm({...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", form);
    alert("Message Sent!");
    setForm({ name: "", email: "", message: "" });
  };

  return (
    <section className="px-6 md:px-20 py-12">
      {/* Header */}
      <div className="max-w-4xl">
        <h1 className="text-4xl md:text-5xl font-extrabold">CONTACT US</h1>
        <p className="text-gray-600 mt-4">
          LET'S CONNECT: WE'RE HERE TO HELP, AND WE'D LOVE TO HEAR FROM YOU!
          WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT, YOU CAN
          REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR BY PHONE,
          EMAIL, OR SOCIAL MEDIA.
        </p>
      </div>

      {/* Contact Form + Image */}
      <div className="flex flex-col md:flex-row gap-12 mt-10">

        {/* Left: Form */}
        <div className="md:w-1/2">
          {/* Buttons */}
          <div className="flex gap-4">
            <button className="bg-black text-white px-6 py-2 rounded-md flex items-center gap-2 hover:bg-gray-800">
              💬 VIA SUPPORT CHAT
            </button>
            <button className="bg-black text-white px-6 py-2 rounded-md flex items-center gap-2 hover:bg-gray-800">
              📞 VIA CALL
            </button>
          </div>

          <button className="w-full border border-black py-2 rounded-md mt-4 flex items-center justify-center gap-2 hover:bg-gray-100">
            ✉️ VIA EMAIL FORM
          </button>

          {/* Form */}
          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="w-full border-gray-400 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium">E-Mail</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="w-full border border-gray-400 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium">Text</label>
              <textarea
                name="message"
                value={form.message}
                onChange={handleChange}
                rows="4"
                className="w-full border-gray-400 rounded-md px-3 py-2 mt-1 focus:outline-none focus:ring-2 focus:ring-red-500"
                required
              ></textarea>
            </div>

            <button
              type="submit"
              className="bg-black text-white px-6 py-2 rounded-md float-right hover:bg-gray-800"
            >
              SUBMIT
            </button>
          </form>
        </div>

        {/* Right: Image */}
        <div className="md:w-1/2 flex justify-center">
          <img
            src="c:\Users\BISWAJITA\AppData\Local\Temp\74326c8e-024a-4057-8580-9e024f98bd1e_twenty-four-service.zip.d1e\SL-080420-33360-29.jpg" // Replace with your Figma exported image
            alt="contact"
            className="w-[400px] md:w-[500px]"
          />
        </div>
      </div>
    </section>
  );
};
export default Contact;