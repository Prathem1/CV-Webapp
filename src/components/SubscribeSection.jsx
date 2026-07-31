import React from 'react';

const SubscribeSection = () => {
  return (
    <section
      className="bg-gradient-to-b from-[#6c54fc] to-[#d051fa] py-10 px-4 text-center rounded-xl max-w-xl mx-auto font-jost mt-10 shadow-[0_2px_4px_rgba(0,0,0,0.2)]"
    >
      <h2 className="text-2xl font-bold mb-4 text-white">
        Subscribe for News Updates
      </h2>

      <p className="text-black mb-6">
        Stay updated with our latest news and articles.
      </p>

      <form
        action="https://api.web3forms.com/submit"
        method="POST"
        className="flex flex-col sm:flex-row gap-4 justify-center items-center"
      >
        {/* Required Access Key */}
        <input
          type="hidden"
          name="access_key"
          value="b0bb1ae7-96e1-43b6-b4be-ddd6a89c8e04"
        />

        {/* Optional Fields */}
        <input
          type="hidden"
          name="subject"
          value="New Subscriber via Website"
        />
        <input
          type="hidden"
          name="from_name"
          value="Your Website Name"
        />

        <input
          type="email"
          name="email"
          required
          placeholder="Enter your Gmail"
          pattern="[a-zA-Z0-9._%+-]+@gmail\.com$"
          title="Please enter a valid Gmail address (e.g., username@gmail.com)"
          className="px-4 py-2 rounded-3xl border bg-white hover:ring hover:ring-1 hover:ring-black focus:outline-none w-full sm:w-2/3"
        />

        <button
          type="submit"
          className="bg-black text-white font-semibold px-6 py-2 rounded-3xl transition-shadow duration-1000 ease-in-out hover:shadow-none cursor-pointer shadow-[0_4px_6px_rgba(0,0,0,0.7)]"
        >
          Subscribe
        </button>
      </form>

      <p className="text-sm text-white mt-4">
        Your email is safe. We don’t spam.
      </p>
    </section>
  );
};

export default SubscribeSection;