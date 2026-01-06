import num2 from "../photos/num2.avif";
import num3 from "../photos/5.avif";
import num4 from "../photos/4.jpg";

const posts = [
  {
    id: 1,
    title: "The Power of Data Science",
    href: "https://www.ibm.com/topics/data-science",
    description: "How data science is shaping the future of industries and decision-making.",
    imageUrl: num2,  // ✅ استخدم المتغير مباشرة بدون {}
    date: "Jan 5, 2024",
    duration: "5 min read",
  },
  {
    id: 2,
    title: "Why Data Analysis Matters",
    href: "https://towardsdatascience.com/data-analysis",
    description: "The key role of data analysis in uncovering patterns and insights.",
    imageUrl: num3, // ✅ صورة أخرى من photos
    date: "Feb 15, 2024",
    duration: "7 min read",
  },
  {
    id: 3,
    title: "Mastering Data Visualization",
    href: "https://www.tableau.com/learn/articles/data-visualization",
    description: "Unlock the power of data visualization for better decision-making.",
    imageUrl: num4, // ✅ صورة أخرى من photos
    date: "Mar 10, 2024",
    duration: "6 min read",
  },
];

export default function BlogCards() {
  return (
    <div className="bg-white py-20">
            <hr className="border-black max-w-7xl mb-32 mx-auto" />
      <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
        <h1 className="text-5xl font-medium tracking-tight text-gray-900 sm:text-3xl">
          The Impact of Data Science & Analytics
        </h1>
        <p className="mt-4 text-lg text-gray-600">
          How data science, analysis, and visualization are transforming industries.
        </p>

        {/* شبكة المقالات */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {posts.map((post) => (
            <div key={post.id} className="group relative overflow-hidden rounded-3xl shadow-lg transition-all duration-500 hover:shadow-2xl hover:scale-[1.03]">
              <div className="relative w-full h-[450px]">
                <img
                  src={post.imageUrl}
                  alt={post.title}
                  className="absolute inset-0 w-full h-full object-cover transition-all duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-6 transition-all duration-500 group-hover:bg-black/50">
                  <div className="flex justify-between items-center text-gray-300 text-sm mb-2">
                    <h3 className="text-lg font-semibold text-white transition-all duration-300 group-hover:text-blue-400">
                      <a href={post.href} target="_blank" rel="noopener noreferrer">
                        {post.title}
                      </a>
                    </h3>
                    <span className="text-gray-400">{post.date}</span>
                  </div>
                  <p className="mt-2 text-gray-300 text-sm">{post.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
