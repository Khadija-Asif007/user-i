import Image from "next/image";

// rafce
const About = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-6">About Us</h2>
      <p className="text-lg text-gray-700 mb-6">
        We are passionate developers who love building modern, fast, and
        user-friendly web applications. Our goal is to create projects that
        combine functionality with beautiful design.
      </p>
      <Image
        src="/about.jpg"
        alt="Team Working"
        width={800}
        height={400}
        className="rounded-lg shadow-md mx-auto"
      />
    </div>
  );
};

export default About;
