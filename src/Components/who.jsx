import { Link } from "react-router-dom";
import img5 from "../photos/AHMED.jpg";
import img1 from "../photos/ahlam.jpg";
import img2 from "../photos/esaam.jpg";
import img3 from "../photos/nora.jpg";
import img4 from "../photos/shihab.jpg";
import img6 from "../photos/saad.jpg";
const people = [
  {
    name: "Ahmed Mahmoud",
    role: "Co-Founder / CEO",
    imageUrl: img5,
  },
  {
    name: "Ahlam Mohamed",
    role: "Tech Lead / Co-Founder",
    imageUrl:
      img1,
  },
  {
    name: "Hager Saad",
    role: "ML Developer",
    imageUrl:
      img6,
  },
  {
    name: "Nouran Mahmoud",
    role: "Data Scientist",
    imageUrl:
      img3,
  },
  {
    name: "Hager Essam",
    role: "ML Developer",
    imageUrl:
      img2,
  },
  {
    name: "Shihab",
    role: "Front End Developer",
    imageUrl:
      img4,
  },
];

export default function AboutUs() {
  return (
    <div className="bg-white py-24 sm:py-32">
            <hr className="border-black max-w-7xl mb-40 mx-auto" />
      <div className="mx-auto grid max-w-7xl gap-20 px-6 lg:px-8 xl:grid-cols-3 items-center">
        
        {/* ✅ قسم النصوص مع الزر المحسن */}
        <div className="max-w-xl">
          <h2 className="text-3xl font-semibold tracking-tight text-gray-900 sm:text-4xl">
            Meet Our Leadership
          </h2>
          <p className="mt-6 text-lg text-gray-600">
            We're a dynamic group of individuals who are passionate about what we do and dedicated to delivering the
            best results for our clients.
          </p>
          <hr className="border-black max-w-7xl mt-3 mx-auto" />
          {/* ✅ العبارة التشجيعية */}
          <p className="mt-4 text-md font-medium text-gray-700 italic">
            Be a part of our journey and help us build innovative solutions for the future.
          </p>

          {/* ✅ تحسين شكل زر "Join Us" */}
          <Link
            to="/about-us"
            className="mt-6 inline-block bg-indigo-600 text-white font-semibold py-3 px-8 rounded-full shadow-md transition-all duration-300 hover:bg-indigo-700 hover:scale-105 hover:shadow-lg"
          >
            Join Us →
          </Link>
        </div>

        {/* ✅ قسم أعضاء الفريق */}
        <ul role="list" className="grid gap-x-8 gap-y-12 sm:grid-cols-2 sm:gap-y-16 xl:col-span-2">
          {people.map((person) => (
            <li key={person.name}>
              <div className="flex items-center gap-x-6">
                <img alt={person.name} src={person.imageUrl} className="size-16 rounded-full border-2 border-gray-300" />
                <div>
                  <h3 className="text-base font-semibold tracking-tight text-gray-900">{person.name}</h3>
                  <p className="text-sm font-semibold text-indigo-600">{person.role}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}