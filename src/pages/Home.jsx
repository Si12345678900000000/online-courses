export default function Home() {
  return (
    <div className="min-h-screen bg-[#EFE6D8] text-[#2F1F1F]">

      
      <section className="max-w-7xl mx-auto px-6 py-28 text-center">
        <h1 className="text-5xl font-bold mb-6 leading-tight">
          Learn With Purpose.
          <br />
          Build With Confidence.
        </h1>

        <p className="text-lg text-[#5C4033] max-w-2xl mx-auto mb-10">
          Carefully crafted online courses for real-world skills
          and long-term growth.
        </p>

        <a
          href="/courses"
          className="inline-block bg-[#8B5E3C] text-white px-10 py-3 rounded-full font-semibold hover:bg-[#70452A] transition"
        >
          Explore Courses
        </a>
      </section>

      
      <section className="bg-[#D8C9B6] py-24">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-semibold mb-6">
            About Our Platform
          </h2>
          <p className="text-[#5C4033] leading-relaxed text-lg">
            We provide premium online courses in development, design,
            and modern technologies. Our focus is clarity, structure,
            and real career impact — not just theory.
          </p>
        </div>
      </section>

      
      <section className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center mb-16">
            Why Choose Us
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              "Expert Instructors",
              "Flexible Learning",
              "Career-Oriented Content",
            ].map((item) => (
              <div
                key={item}
                className="bg-[#E2D4C2] p-10 rounded-3xl shadow-sm 
                           hover:shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <h3 className="text-xl font-semibold mb-4">
                  {item}
                </h3>
                <p className="text-[#5C4033]">
                  Structured lessons designed to help you apply
                  knowledge immediately.
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      
      <section className="bg-[#D8C9B6] py-24">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-semibold text-center mb-16">
            Student Feedback
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              "A clean, focused platform with real value.",
              "Helped me move forward in my career.",
              "Elegant design and practical learning.",
            ].map((text, i) => (
              <div
                key={i}
                className="bg-[#E2D4C2] p-8 rounded-3xl shadow-sm 
                           hover:shadow-lg hover:scale-105 transition-transform duration-300"
              >
                <p className="text-[#5C4033] mb-4">
                  “{text}”
                </p>
                <span className="font-semibold">
                  — Student
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}