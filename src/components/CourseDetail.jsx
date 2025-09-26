import React from "react";
import { useParams, Link } from "react-router-dom";

// Import course images
import plumbingImg from "../assets/plumbing.jpg";
import electricalImg from "../assets/electrical.jpg";
import carpentryImg from "../assets/carpentry.jpg";
import automobileImg from "../assets/automobile.jpg";
import tailoringImg from "../assets/tailoring.jpg";
import masonryImg from "../assets/masonry.jpg";
import computerImg from "../assets/computer.jpg";
import hospitalityImg from "../assets/hospitality.jpg";
import weldingImg from "../assets/welding.jpg";
import agricultureImg from "../assets/agriculture.jpg";

export default function CourseDetail() {
  const { id } = useParams();

  const courses = {
    1: {
      name: "Plumbing Basics",
      duration: "6 weeks",
      progress: "50%",
      image: plumbingImg,
      description:
        "Learn the fundamentals of plumbing including pipe fitting, leak repair, water systems, and safety practices. This course is designed for beginners who want to enter the plumbing trade.",
    },
    2: {
      name: "Basic Electrical Wiring",
      duration: "8 weeks",
      progress: "70%",
      image: electricalImg,
      description:
        "This course introduces the principles of electrical circuits, residential wiring, safety measures, and installation practices. Ideal for students looking to build a career in electrical maintenance.",
    },
    3: {
      name: "Carpentry & Woodwork",
      duration: "10 weeks",
      progress: "30%",
      image: carpentryImg,
      description:
        "Gain hands-on experience in wood cutting, furniture making, and construction carpentry. Learn to use essential tools and follow safety protocols for real-world projects.",
    },
    4: {
      name: "Automobile Servicing",
      duration: "12 weeks",
      progress: "10%",
      image: automobileImg,
      description:
        "Understand automobile components, basic maintenance, repair techniques, and diagnostics. This course helps learners develop technical expertise in automotive workshops.",
    },
    5: {
      name: "Tailoring & Garment Making",
      duration: "8 weeks",
      progress: "20%",
      image: tailoringImg,
      description:
        "Master tailoring skills such as stitching, measurement, and fashion design basics. Suitable for individuals who want to start a tailoring business or work in garment factories.",
    },
    6: {
      name: "Masonry & Construction",
      duration: "6 weeks",
      progress: "40%",
      image: masonryImg,
      description:
        "Learn bricklaying, plastering, tiling, and other essential masonry techniques. This course is aimed at learners interested in construction and civil engineering fields.",
    },
    7: {
      name: "Computer Hardware & Networking",
      duration: "10 weeks",
      progress: "15%",
      image: computerImg,
      description:
        "Build knowledge in computer assembly, hardware troubleshooting, and networking basics. Designed for students aiming for IT support and networking careers.",
    },
    8: {
      name: "Hospitality & Food Service",
      duration: "8 weeks",
      progress: "25%",
      image: hospitalityImg,
      description:
        "This course covers food preparation, hygiene, housekeeping, and customer service in the hospitality industry. Ideal for careers in hotels and catering.",
    },
    9: {
      name: "Welding & Fabrication",
      duration: "12 weeks",
      progress: "35%",
      image: weldingImg,
      description:
        "Learn various welding techniques including arc welding, gas welding, and fabrication. Students gain practical training for careers in manufacturing and construction.",
    },
    10: {
      name: "Agriculture & Farming Basics",
      duration: "14 weeks",
      progress: "60%",
      image: agricultureImg,
      description:
        "Understand modern farming practices, crop management, soil preparation, and sustainable agriculture. Suitable for learners from rural areas aiming to improve farming efficiency.",
    },
  };

  const course = courses[id];

  if (!course) {
    return (
      <div className="p-6">
        <h2 className="text-2xl font-bold">Course Not Found</h2>
        <Link to="/" className="text-blue-600 underline mt-4 block">
          ⬅ Back to Dashboard
        </Link>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="bg-white shadow-lg rounded-lg overflow-hidden">
        <img src={course.image} alt={course.name} className="w-full h-64 object-cover" />
        <div className="p-6">
          <h1 className="text-3xl font-bold mb-2">{course.name}</h1>
          <p className="text-gray-600 mb-4">{course.description}</p>
          <div className="flex items-center space-x-6 mb-4">
            <p>⏳ <span className="font-semibold">{course.duration}</span></p>
            <p>📊 Progress: <span className="font-semibold">{course.progress}</span></p>
          </div>
          <Link
            to="/"
            className="inline-block bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            ⬅ Back to Dashboard
          </Link>
          <button className="ml-4 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700">
            🚀 Get Started
          </button>
        </div>
      </div>
    </div>
  );
}
