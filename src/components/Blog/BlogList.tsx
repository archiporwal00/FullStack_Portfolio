import { BlogCard } from "./BlogCard"

export const BlogList = () => {
  return (
    <div className="flex flex-col gap-y-6">
            <BlogCard
                desc={<p>Selected participant in <strong>Smart India Hackathon - SIH 2024</strong> as part of <strong>Team Cultivators</strong>, contributing as a <strong>Frontend Developer</strong>. We developed <strong>Krashak Setu</strong>, an AI-powered solution to empower farmers through smart crop management, price prediction, and direct market connectivity.</p>}
                image="https://drive.google.com/file/d/1Su1xdtbfk1_1UTcuMJ-ZsNcSJBgrF09d/view?usp=sharing"
                title="Smart India Hackathon -2024 Finalist(Among top 6)"
            />

            <BlogCard
                desc={<p>Certified Oracle Generative AI Professional, skilled in applying Oracle Cloud’s AI tools for developing and deploying generative AI models, prompt engineering, and automation-driven applications.</p>}
                image="https://drive.google.com/file/d/1yk4b6WSigSQJgEgkSAdvqPwvx0EIvJ4O/view?usp=sharing"
                title="Certified in Oracle - Generative AI Professional"
            />

            <BlogCard
                desc={<p>Awarded a Certificate of Appreciation by Poornima University for exceptional contribution in the domain of Tech & Innovation, recognizing consistent dedication, creativity, and impactful work in technology-driven initiatives.</p>}
                image="https://drive.google.com/file/d/1Lmd2VGYPBLNiuoYPpqvZBW7qt4le2-l9/view?usp=sharing"
                title="University Appretiation"
            />
            
    </div>
  )
}
