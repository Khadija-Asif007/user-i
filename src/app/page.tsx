import Image from "next/image";

// rafce
const Home = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-6">Welcome to My Website</h2>
      <p className="text-lg text-gray-700 mb-6">
        This website is built with Next.js 15 and styled using Tailwind CSS.
        Here you can explore our work, learn more about us, and get in touch
        easily.
      </p>
      <Image
        src="/home.jpg"
        alt="Technology"
        width={800}
        height={400}
        className="rounded-lg shadow-md mx-auto"
      />
    </div>
  );
};

export default Home;
