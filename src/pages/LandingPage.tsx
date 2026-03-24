import React, { useState } from "react";

const LandingPage = () => {
  const [dark, setDark] = useState(false);

  const menu = [
    {
      name: "Espresso",
      price: "$3",
      img: "https://images.unsplash.com/photo-1510707577719-ae7c14805e23",
    },
    {
      name: "Cappuccino",
      price: "$4",
      img: "https://images.unsplash.com/photo-1534778101976-62847782c213",
    },
    {
      name: "Latte",
      price: "$4.5",
      img: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735",
    },
  ];
  return (
    <div className={dark ? "dark" : ""}>
      {/* Menu */}
      <section id="menu" className="px-8 md:px-20 py-24">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-semibold text-center mb-12">Our Menu</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {menu.map((item, index) => (
              <div
                key={index}
                className="bg-neutral-100 dark:bg-neutral-700 rounded-xl overflow-hidden"
              >
                <img
                  src={item.img}
                  alt={item.name}
                  className="w-full h-48 object-cover"
                />
                <div className="p-6">
                  <h4 className="font-semibold text-lg">{item.name}</h4>

                  <p className="mt-3 text-sm text-neutral-500">
                    Freshly brewed specialty coffee.
                  </p>

                  <div className="flex justify-between items-center mt-6">
                    <span className="font-medium">{item.price}</span>

                    <button className="text-sm px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black hover:opacity-80">
                      Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section
        id="about"
        className="px-8 md:px-20 py-24 bg-white dark:bg-neutral-800"
      >
        <div className="max-w-3xl mx-auto text-center">
          <h3 className="text-3xl font-semibold">Our Philosophy</h3>

          <p className="mt-6 text-neutral-600 dark:text-neutral-400 leading-relaxed">
            We believe coffee should be simple and honest. Every cup we serve is
            made from carefully sourced beans roasted to highlight their natural
            character.
          </p>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 md:px-20 py-24">
        <div className="max-w-xl mx-auto text-center">
          <h3 className="text-3xl font-semibold">Visit Our Cafe</h3>

          <p className="mt-4 text-neutral-600 dark:text-neutral-400">
            Jl. Coffee Street No.12
          </p>

          <p className="text-neutral-600 dark:text-neutral-400">
            Open Daily • 08:00 - 22:00
          </p>

          <button className="mt-8 px-6 py-3 bg-black text-white dark:bg-white dark:text-black rounded-xl hover:opacity-80">
            Get Directions
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="text-center py-10 text-sm text-neutral-500">
        © 2026 Minimal Coffee — Crafted with passion
      </footer>
    </div>
  );
};

export default LandingPage;
