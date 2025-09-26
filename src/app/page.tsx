import Image from "next/image";

export default function Home() {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-green-600">Welcome to Nature's Haven</h1>
      <p className="text-lg text-center mb-8">
        Discover the beauty of nature and find peace in our serene environment.
      </p>
      <div className="flex justify-center">
        <Image
          className="rounded-lg ring-2 ring-green-600"
          src="/shari.jpg"
          alt="Nature scene"
          width={600}
          height={400}
          priority
        />
      </div>
      <p className="text-center mt-8">
        Explore our pages to learn more about our mission and how to get in touch.
      </p>
    </div>
  );
}
