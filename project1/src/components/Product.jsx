import React, { useState } from 'react';

export default function ProductLineup() {
  const products = [
    {
      id: 1,
      name: "Vintage Graphic Tee",
      price: "$29.99",
      stars: "⭐⭐⭐⭐⭐",
      desc: "100% premium heavy cotton vintage washed fit t-shirt.",
      img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 2,
      name: "Floral Summer Dress",
      price: "$49.99",
      stars: "⭐⭐⭐⭐⭐",
      desc: "Lightweight, breathable luxury linen casual dress.",
      img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 3,
      name: "Classic White T-Shirt",
      price: "$19.99",
      stars: "⭐⭐⭐⭐⭐",
      desc: "Minimalist everyday essential crewneck combed cotton tee.",
      img: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 4,
      name: "Evening Cocktail Dress",
      price: "$89.99",
      stars: "⭐⭐⭐⭐⭐",
      desc: "Elegant slim fit party wear satin silk blend wrap dress.",
      img: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 5,
      name: "Oversized Streetwear Tee",
      price: "$34.99",
      stars: "⭐⭐⭐⭐⭐",
      desc: "Drop-shoulder aesthetic urban streetwear heavy jersey knit.",
      img: "https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&w=400&q=80"
    },
    {
      id: 6,
      name: "Boho Maxi Midi Dress",
      price: "$59.99",
      stars: "⭐⭐⭐⭐⭐",
      desc: "Vibrant bohemian style tiered flowy beach party dress.",
      img: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=400&q=80"
    }
  ];

  return (
    <section className="w-full bg-slate-50 py-6 overflow-hidden">
      <div className="w-full max-w-[100vw] mx-auto px-4 sm:px-8 space-y-4">
        
        {/* COMPACT TOP HEADLINE */}
        <div className="px-2">
          <h2 className="text-xl font-black text-slate-900 tracking-tight">Best Selling Products</h2>
          <p className="text-xs text-slate-400">Hover over images to zoom in and check details.</p>
        </div>

        {/* 6 CARDS FORCED ON A SINGLE HORIZONTAL LINE */}
        <div className="flex flex-nowrap gap-4 overflow-x-auto pb-3 scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
          {products.map((product) => (
            <div 
              key={product.id}
              className="w-[200px] sm:w-[220px] shrink-0 bg-white border border-slate-200 rounded-xl p-3 shadow-xs hover:shadow-md transition-shadow duration-300 flex flex-col justify-between"
            >
              
              {/* IMAGE WINDOW WITH ZOOM IN / ZOOM OUT HOVER EFFECT */}
              <div className="w-full h-40 bg-slate-100 rounded-lg overflow-hidden relative group cursor-pointer mb-2.5">
                <img 
                  src={product.img} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out transform group-hover:scale-125"
                />
              </div>

              {/* CARD DETAILS LAYER */}
              <div className="space-y-1 flex-1 flex flex-col justify-between">
                <div>
                  {/* Stars Rating line */}
                  <div className="text-[10px] tracking-tight">{product.stars}</div>
                  
                  {/* Product Name Head */}
                  <h3 className="text-xs font-bold text-slate-800 tracking-tight line-clamp-1">
                    {product.name}
                  </h3>

                  {/* Context P Tag */}
                  <p className="text-[10px] text-slate-400 line-clamp-2 leading-tight mt-0.5">
                    {product.desc}
                  </p>
                </div>

                {/* Pricing & CTA Button Alignment */}
                <div className="flex items-center justify-between pt-2 mt-1 border-t border-slate-100">
                  <span className="text-xs font-black text-blue-600">{product.price}</span>
                  
                  <button className="bg-slate-900 hover:bg-blue-600 text-white text-[9px] font-extrabold px-2.5 py-1.5 rounded transition-colors uppercase">
                    Buy Now
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}