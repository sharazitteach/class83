import Image from "next/image";

export default function About() {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-green-600">About Us</h1>
      <p className="text-lg mb-8">
        At Nature's Haven, we are dedicated to preserving and celebrating the natural world.
        Our mission is to provide a sanctuary for wildlife and a place for people to reconnect with nature.
      </p>
      <div className="flex justify-center mb-8">
        <Image
          className="rounded-lg ring-2 ring-green-600"
          src="/next.svg"
          alt="Nature icon"
          width={200}
          height={200}
          priority
        />
      </div>
      <p className="text-center">
        Learn more about our conservation efforts and how you can help.
      </p>
    </div>
  );
}