export const metadata = {
  title: "About Us - MarketLearn",
  description: "Learn about our mission to empower businesses with marketing skills",
};

export default function AboutPage() {
  return (
    <div className="bg-white">
      <section className="py-20 bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">About MarketLearn</h1>
          <p className="text-xl text-blue-100">
            Empowering the next generation of marketing professionals
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="prose max-w-none">
            <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
            <p className="text-lg text-gray-600 mb-8">
              At MarketLearn, we believe that quality marketing education should be
              accessible to everyone. Our mission is to provide world-class digital
              marketing courses that help individuals and businesses grow and succeed
              in today&apos;s competitive marketplace.
            </p>

            <h2 className="text-3xl font-bold mb-6 mt-12">Our Vision</h2>
            <p className="text-lg text-gray-600 mb-8">
              We envision a world where every entrepreneur and professional has the
              marketing skills they need to thrive. Through innovative online learning
              experiences, we&apos;re making this vision a reality.
            </p>

            <h2 className="text-3xl font-bold mb-6 mt-12">Why Choose Us?</h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                { title: "Expert Instructors", desc: "Learn from industry professionals" },
                { title: "Practical Skills", desc: "Real-world applicable knowledge" },
                { title: "Flexible Learning", desc: "Study at your own pace" },
                { title: "Lifetime Access", desc: "Never lose access to your courses" },
              ].map((item, i) => (
                <div key={i} className="bg-gray-50 p-6 rounded-xl">
                  <h3 className="font-bold text-xl mb-2">{item.title}</h3>
                  <p className="text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
