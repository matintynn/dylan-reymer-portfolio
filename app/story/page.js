export default function Story() {
  return (
    <div className="min-h-[550px] w-full py-54">
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 lg:px-0">

        {/* Journey Section */}
        <section className="mb-16">
          <div className="flex flex-col gap-1 pb-2">
            <h1 className="text-white font-semibold text-2xl">The Journey</h1>
            <span className="text-[#CECECE] text-sm">2018 - Present</span>
          </div>

          <p className="text-[#EDEDED] text-sm leading-relaxed max-w-3xl">
            My degree in computer science taught me an analytical way of thinking, but it didn’t take long for me to realize I was craving something more creative—something driven by emotion, rhythm, and story. That pull led me into film editing, where I found the perfect balance between logic and artistry. As I took on bigger and more demanding projects for clients like Moncler, the Canadian Olympic Committee, Apple, and Coca-Cola Co., I refined my talent for pacing, narrative, and visual storytelling, ultimately carving a path that brought me to the top editing company in North America. There, I continue to push my craft, collaborate with world-class teams, and bring stories to life with intention and impact.
          </p>
        </section>

        {/* Contact Section */}
        <section>
          <p className="text-[#CECECE] text-sm pb-2">Contact</p>
          <a
            href="mailto:Reymerdylan@gmail.com"
            className="text-white text-2xl hover:text-[#CECECE] transition-colors duration-300"
          >
            Reymerdylan@gmail.com
          </a>
        </section>

      </div>
    </div>
  );
}