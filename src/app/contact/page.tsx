import Image from "next/image";

export default function Contact() {
  return (
    <div className="container mx-auto p-8">
      <h1 className="text-4xl font-bold text-center mb-8 text-green-600">Contact Us</h1>
      <p className="text-lg mb-8 text-center">
        Get in touch with us to learn more about our work or to get involved.
      </p>
      <div className="flex justify-center mb-8">
        <Image
          className="rounded-lg ring-2 ring-green-600"
          src="/globe.svg"
          alt="Contact icon"
          width={200}
          height={200}
          priority
        />
      </div>
      <div className="text-center">
        <p>Email: info@natureshaven.com</p>
        <p>Phone: (123) 456-7890</p>
        <p>Address: 123 Nature Lane, Green Valley, CA</p>
      </div>
    </div>
  );
}