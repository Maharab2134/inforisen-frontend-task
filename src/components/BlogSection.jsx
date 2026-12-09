import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { blogPostsData } from '../data/landingData';
import {
  SectionHeader,
  StaggerContainer,
  StaggerItem,
  RevealSection,
  GlowButton,
} from './MotionPrimitives';
import blogBrain from '../assets/blog-brain.jpg';
import blogCubes from '../assets/blog-cubes.jpg';
import blogCrystal from '../assets/blog-crystal.jpg';

const blogImages = {
  1: blogBrain,
  2: blogCubes,
  3: blogCrystal,
};

export default function BlogSection() {
  return (
    <section id="blog" className="relative py-20 sm:py-24 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-14 relative z-10">
        <RevealSection className="mb-12">
          <SectionHeader
            badge="Our Blogs"
            title="Recently Posted"
            highlight="Blog"
            subtitle="This section addresses frequently asked questions to help you better understand our services, timelines, and how we deliver consistent, high-quality results."
          />
        </RevealSection>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {blogPostsData.map((post) => (
            <StaggerItem key={post.id}>
              <motion.article
                whileHover={{ y: -5 }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                className="group flex flex-col h-full"
              >
                <div className="relative aspect-[16/10] rounded-xl overflow-hidden border border-white/10 mb-4 bg-[#121216]">
                  <img
                    src={blogImages[post.id]}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute right-3 bottom-3 px-2.5 py-1 rounded-md bg-white/95 text-[#FF6B00] text-[10px] font-semibold shadow">
                    {post.category}
                  </span>
                </div>

                <p className="text-[11px] font-medium text-[#FF7A18] mb-1.5">
                  {post.date}
                </p>

                <h3 className="text-sm sm:text-[15px] font-bold text-white leading-snug mb-2 group-hover:text-[#FF7A18] transition-colors">
                  {post.title}
                </h3>

                <p className="text-xs text-[#9CA3AF] leading-relaxed mb-4 flex-1">
                  {post.excerpt}
                </p>

                <a
                  href="#blog"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF7A18] hover:text-[#FF9E52] transition-colors w-fit"
                >
                  <span>Read More</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </motion.article>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <RevealSection delay={0.15} className="mt-10 text-center">
          <GlowButton href="#blog">View Our All Blog Post</GlowButton>
        </RevealSection>
      </div>
    </section>
  );
}
