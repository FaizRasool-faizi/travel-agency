import PackageCard from "./PackageCard";

export default function PackagesGrid() {
  const packages = [
    {
      title: "Dubai Corporate Trip",
      location: "Dubai, UAE",
      duration: "5 Days / 4 Nights",
      price: "$1,200",
      image: "/images/package-dubai.jpg",
    },
    {
      title: "Turkey Business Tour",
      location: "Istanbul, Turkey",
      duration: "7 Days / 6 Nights",
      price: "$1,800",
      image: "/images/package-turkey.jpg",
    },
    {
      title: "Malaysia Executive Travel",
      location: "Kuala Lumpur, Malaysia",
      duration: "6 Days / 5 Nights",
      price: "$1,500",
      image: "/images/package-malaysia.jpg",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
      {packages.map((pkg) => (
        <PackageCard key={pkg.title} {...pkg} />
      ))}
    </div>
  );
}
