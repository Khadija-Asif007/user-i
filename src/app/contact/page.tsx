import Image from "next/image";

// rafce
const Contact = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-6">Contact Us</h2>
      <p className="text-lg text-gray-700 mb-6">
        Have questions or want to work with us? Feel free to reach out. We are
        always open to discussing new projects, creative ideas, or
        opportunities.
      </p>
      <Image
        src="/contact.jpg"
        alt="Contact"
        width={800}
        height={400}
        className="rounded-lg shadow-md mx-auto"
      />
    </div>
  );
};

export default Contact;
