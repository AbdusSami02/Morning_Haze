import React from 'react';

const Home = () => {
  return (
    <section id="home">
    <main className=" p-20 bg-[#FFF8F0] min-h-162.5">

      <section className="py-16 px-6 max-w-6xl mx-auto">
        <div className="grid gap-12">
          <div>
            <h2 className="text-2xl md:text-3xl mb-4">Our Story</h2>
            <p className="leading-relaxed text-[#5b4a42]">
              At Morning Haze, we source beans from ethical farms and roast them for a smooth, rich flavor.
              Enjoy breakfast pastries, espresso, and specialty lattes in a warm, welcoming setting.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              { title: 'Espresso & Lattes', text: 'Classic espresso drinks and creative signature lattes made to order.' },
              { title: 'Fresh Baked Goods', text: 'Croissants, muffins, and cookies baked daily to pair with your drink.' },
              { title: 'Relaxing Space', text: 'Comfortable seating, free wifi, and friendly service for work or catchups.' },
              { title: 'Relaxing Space', text: 'Comfortable seating, free wifi, and friendly service for work or catchups.' },
              { title: 'Relaxing Space', text: 'Comfortable seating, free wifi, and friendly service for work or catchups.' },
              { title: 'Relaxing Space', text: 'Comfortable seating, free wifi, and friendly service for work or catchups.' },
            ].map((item) => (
              <div key={item.title} className= " p-6 bg-[#558467] rounded-2xl shadow-[0_12px_30px_rgba(0,0,0,0.08)]">
                <h3 className="mb-3 text-black font-semibold">{item.title}</h3>
                <p className="m-0 leading-relaxed text-[#ffffff]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      </main>
      </section>
  );
};

export default Home;
