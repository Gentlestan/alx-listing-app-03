import React from "react";
import Layout from "@/components/layout/Layout";
import { PROPERTYLISTINGSAMPLE } from "@/constants";
import { PropertyProps } from "@/interfaces";
import Image from "next/image";
import { HERO_IMAGE } from "@/constants";

// simple Pill component
const Pill: React.FC<{ label: string }> = ({ label }) => (
  <button className="px-4 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm hover:bg-indigo-200">
    {label}
  </button>
);

const filters = [
  "Top Villa",
  "Self Checkin",
  "Beachfront",
  "Luxury",
  "Mountain View",
];

export default function HomePage() {
  return (
    <Layout>
    <div>
      {/* Hero Section */}
      <section className="relative w-full h-[80vh]">
  {/* Background image */}
  <Image
    src={HERO_IMAGE}
    alt="Hero background"
    fill
    className="object-cover"
    priority
  />

  {/* Overlay text */}
  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-lg">
      Find your favorite place here!
    </h1>
    <p className="text-lg md:text-2xl text-white drop-shadow-md">
      The best prices for over 2 million properties worldwide.
    </p>
  </div>
</section>


      {/* Filter Section */}
      <section className="max-w-7xl mx-auto px-4 py-8 flex flex-wrap gap-3 justify-center">
        {filters.map(f => (
          <Pill key={f} label={f} />
        ))}
      </section>

      {/* Listing Section */}
      <section className="max-w-7xl mx-auto px-4 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {PROPERTYLISTINGSAMPLE.map((property: PropertyProps, idx: number) => (
          <div
            key={idx}
            className=" rounded-lg overflow-hidden shadow hover:shadow-lg transition"
          >
            <Image
              src={property.image}
              alt={property.name}
              width={600}
              height={400}
              className="h-48 w-full object-cover"
            />
            <div className="p-4">
              <div className="flex justify-between items-center">
              <h3 className="text-lg font-semibold">{property.name}</h3>
               <span className="text-yellow-500 font-medium">
                  ⭐ {property.rating}
                </span>
              </div>
              <p className="text-gray-500 text-sm">{property.address.state}, {property.address.city}, {property.address.country}</p>
              <div className="flex justify-between items-center mt-2">
                <span className="text-indigo-600 font-bold">
                  ${property.price}
                </span>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
    </Layout>
  );
}


