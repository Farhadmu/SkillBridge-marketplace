import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from './models/User';
import Service from './models/Service';
import Review from './models/Review';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/skillbridge';

const img = (seed: string) => `https://picsum.photos/seed/${seed}/800/600`;

async function seed() {
  await mongoose.connect(MONGODB_URI);
  console.log('Connected to MongoDB for seeding...');

  await Promise.all([
    User.deleteMany({}),
    Service.deleteMany({}),
    Review.deleteMany({}),
  ]);

  const passwordHash = await bcrypt.hash('Demo@123', 10);

  const [demoUser, demoAdmin, mina, aiden, liam, sara] = await User.create([
    { name: 'Demo User', email: 'demo.user@skillbridge.com', password: passwordHash, role: 'user' },
    { name: 'Demo Admin', email: 'demo.admin@skillbridge.com', password: passwordHash, role: 'admin' },
    { name: 'Mina Clarke', email: 'mina.clarke@skillbridge.com', password: passwordHash, role: 'user' },
    { name: 'Aiden Brooks', email: 'aiden.brooks@skillbridge.com', password: passwordHash, role: 'user' },
    { name: 'Liam Ortiz', email: 'liam.ortiz@skillbridge.com', password: passwordHash, role: 'user' },
    { name: 'Sara Chen', email: 'sara.chen@skillbridge.com', password: passwordHash, role: 'user' },
  ]);

  const servicesData = [
    {
      title: 'Brand Identity & Logo Design',
      category: 'Design',
      shortDescription: 'A complete visual identity package including logo, color system, and brand guidelines.',
      fullDescription:
        'I design cohesive brand identities for startups and small businesses. The package includes primary and secondary logo variations, a full color and typography system, and a concise brand guideline document so your team can apply the identity consistently across every touchpoint.',
      price: 180,
      deliveryTime: '5 days',
      experienceLevel: 'Expert',
      skills: ['Figma', 'Illustrator', 'Branding'],
      image: img('brand-identity'),
      images: [img('brand-identity'), img('brand-identity-2'), img('brand-identity-3')],
      portfolio: 'https://dribbble.com',
      rating: 4.9,
      freelancerId: mina._id,
    },
    {
      title: 'Full-Stack Web Application Development',
      category: 'Development',
      shortDescription: 'End-to-end web app development using React, Node.js, and MongoDB.',
      fullDescription:
        'I build production-ready full-stack applications from scratch: responsive React frontends, secure Node.js/Express APIs, and MongoDB data modeling. Every project includes authentication, testing, and deployment support so you can launch with confidence.',
      price: 650,
      deliveryTime: '14 days',
      experienceLevel: 'Expert',
      skills: ['React', 'Node.js', 'MongoDB', 'TypeScript'],
      image: img('webdev'),
      images: [img('webdev'), img('webdev-2'), img('webdev-3')],
      portfolio: 'https://github.com',
      rating: 4.8,
      freelancerId: aiden._id,
    },
    {
      title: 'SEO Growth Strategy & Audit',
      category: 'Marketing',
      shortDescription: 'A data-backed SEO audit and 90-day growth roadmap for organic traffic.',
      fullDescription:
        'I analyze your site structure, content, and backlink profile, then deliver a prioritized action plan covering technical fixes, on-page optimization, and content opportunities. You get a clear roadmap plus monthly reporting templates to track progress.',
      price: 220,
      deliveryTime: '7 days',
      experienceLevel: 'Expert',
      skills: ['SEO', 'Google Analytics', 'Content Strategy'],
      image: img('seo'),
      images: [img('seo'), img('seo-2')],
      portfolio: 'https://semrush.com',
      rating: 5.0,
      freelancerId: liam._id,
    },
    {
      title: 'Mobile App UI/UX Design',
      category: 'Design',
      shortDescription: 'Polished, user-tested mobile app interfaces designed in Figma.',
      fullDescription:
        'I craft mobile-first interfaces that balance visual appeal with usability. Deliverables include wireframes, high-fidelity mockups, an interactive prototype, and a component library ready to hand off to your development team.',
      price: 340,
      deliveryTime: '10 days',
      experienceLevel: 'Intermediate',
      skills: ['Figma', 'Prototyping', 'User Research'],
      image: img('mobile-ui'),
      images: [img('mobile-ui'), img('mobile-ui-2')],
      portfolio: 'https://behance.net',
      rating: 4.7,
      freelancerId: sara._id,
    },
    {
      title: 'Technical Blog Writing & Editing',
      category: 'Writing',
      shortDescription: 'In-depth technical articles and documentation written by an engineer.',
      fullDescription:
        'I write clear, well-researched technical content for developer audiences: tutorials, product documentation, and long-form blog posts. Every piece is fact-checked, SEO-aware, and edited for readability before delivery.',
      price: 120,
      deliveryTime: '4 days',
      experienceLevel: 'Intermediate',
      skills: ['Technical Writing', 'SEO', 'Editing'],
      image: img('writing'),
      images: [img('writing'), img('writing-2')],
      portfolio: 'https://medium.com',
      rating: 4.6,
      freelancerId: mina._id,
    },
    {
      title: 'Product Explainer Video Production',
      category: 'Video',
      shortDescription: 'Short-form explainer videos that turn features into a clear story.',
      fullDescription:
        'I produce polished explainer videos for SaaS and product launches, covering scripting, storyboarding, motion graphics, and sound design. Final delivery includes multiple export formats optimized for web and social.',
      price: 480,
      deliveryTime: '12 days',
      experienceLevel: 'Expert',
      skills: ['After Effects', 'Scriptwriting', 'Motion Design'],
      image: img('video'),
      images: [img('video'), img('video-2')],
      portfolio: 'https://vimeo.com',
      rating: 4.9,
      freelancerId: aiden._id,
    },
    {
      title: 'E-commerce Store Setup (Shopify)',
      category: 'Development',
      shortDescription: 'A fully configured Shopify storefront ready to accept orders.',
      fullDescription:
        'I set up complete Shopify stores including theme customization, product catalog structure, payment and shipping configuration, and essential apps. You receive a launch checklist and a short training session to manage the store yourself.',
      price: 390,
      deliveryTime: '9 days',
      experienceLevel: 'Intermediate',
      skills: ['Shopify', 'Liquid', 'E-commerce'],
      image: img('ecommerce'),
      images: [img('ecommerce'), img('ecommerce-2')],
      portfolio: 'https://shopify.com',
      rating: 4.7,
      freelancerId: liam._id,
    },
    {
      title: 'Social Media Content Calendar',
      category: 'Marketing',
      shortDescription: 'A month of on-brand social content, captions, and posting schedule.',
      fullDescription:
        'I plan and design a full month of social content across Instagram, LinkedIn, and X, including graphics, captions, and hashtag research. Delivered as a ready-to-schedule content calendar tailored to your brand voice.',
      price: 210,
      deliveryTime: '6 days',
      experienceLevel: 'Intermediate',
      skills: ['Canva', 'Copywriting', 'Social Strategy'],
      image: img('social'),
      images: [img('social'), img('social-2')],
      portfolio: 'https://later.com',
      rating: 4.5,
      freelancerId: sara._id,
    },
    {
      title: 'React Native Cross-Platform App',
      category: 'Development',
      shortDescription: 'A single codebase mobile app for iOS and Android using React Native.',
      fullDescription:
        'I build cross-platform mobile apps with React Native and TypeScript, covering navigation, state management, native module integration, and app store submission guidance. Ideal for startups needing one codebase for both platforms.',
      price: 720,
      deliveryTime: '18 days',
      experienceLevel: 'Expert',
      skills: ['React Native', 'TypeScript', 'Firebase'],
      image: img('reactnative'),
      images: [img('reactnative'), img('reactnative-2')],
      portfolio: 'https://github.com',
      rating: 4.8,
      freelancerId: aiden._id,
    },
    {
      title: 'Podcast Editing & Show Notes',
      category: 'Video',
      shortDescription: 'Clean, well-paced podcast episode edits with show notes included.',
      fullDescription:
        'I edit long-form podcast recordings into polished episodes: noise reduction, pacing, intro/outro music, and chapter markers. Every episode ships with searchable show notes and a short highlight clip for social promotion.',
      price: 95,
      deliveryTime: '3 days',
      experienceLevel: 'Intermediate',
      skills: ['Audio Editing', 'Audition', 'Show Notes'],
      image: img('podcast'),
      images: [img('podcast'), img('podcast-2')],
      portfolio: 'https://soundcloud.com',
      rating: 4.6,
      freelancerId: sara._id,
    },
    {
      title: 'Landing Page Copywriting',
      category: 'Writing',
      shortDescription: 'Conversion-focused copy for SaaS and product landing pages.',
      fullDescription:
        'I write landing page copy grounded in your customer research: headline systems, benefit-led sections, and calls to action built to convert. Includes one round of revisions and an A/B testing suggestion sheet.',
      price: 160,
      deliveryTime: '5 days',
      experienceLevel: 'Expert',
      skills: ['Copywriting', 'Conversion Design', 'A/B Testing'],
      image: img('copywriting'),
      images: [img('copywriting'), img('copywriting-2')],
      portfolio: 'https://copyhackers.com',
      rating: 4.9,
      freelancerId: liam._id,
    },
    {
      title: 'Dashboard & Data Visualization UI',
      category: 'Design',
      shortDescription: 'Clean analytics dashboard interfaces built for clarity at a glance.',
      fullDescription:
        'I design dashboard interfaces for SaaS products, focusing on information hierarchy, chart selection, and responsive layouts. Deliverables include a component-based Figma file ready for engineering handoff.',
      price: 300,
      deliveryTime: '8 days',
      experienceLevel: 'Expert',
      skills: ['Figma', 'Data Visualization', 'Design Systems'],
      image: img('dashboard-ui'),
      images: [img('dashboard-ui'), img('dashboard-ui-2')],
      portfolio: 'https://dribbble.com',
      rating: 4.8,
      freelancerId: mina._id,
    },
  ];

  const services = await Service.create(servicesData);

  const reviewsData = [
    { serviceIndex: 0, userId: demoUser._id, rating: 5, comment: 'Beautiful brand identity, delivered ahead of schedule.' },
    { serviceIndex: 0, userId: sara._id, rating: 5, comment: 'Mina understood our vision immediately. Highly recommend.' },
    { serviceIndex: 1, userId: demoUser._id, rating: 5, comment: 'Clean code, clear communication throughout the build.' },
    { serviceIndex: 1, userId: liam._id, rating: 4, comment: 'Great work overall, a couple of revisions needed.' },
    { serviceIndex: 2, userId: aiden._id, rating: 5, comment: 'Our organic traffic grew noticeably within a month.' },
    { serviceIndex: 3, userId: demoUser._id, rating: 4, comment: 'Solid UX work, prototype was easy to test with users.' },
    { serviceIndex: 6, userId: mina._id, rating: 5, comment: 'Store was ready to sell in under two weeks.' },
    { serviceIndex: 8, userId: liam._id, rating: 5, comment: 'App performs smoothly on both iOS and Android.' },
  ];

  await Review.create(
    reviewsData.map((r) => ({
      serviceId: services[r.serviceIndex]._id,
      userId: r.userId,
      rating: r.rating,
      comment: r.comment,
    }))
  );

  console.log('Seed complete!');
  console.log('----------------------------------------');
  console.log('Demo user  -> demo.user@skillbridge.com  / Demo@123');
  console.log('Demo admin -> demo.admin@skillbridge.com / Demo@123');
  console.log('----------------------------------------');

  await mongoose.disconnect();
  process.exit(0);
}

seed().catch((error) => {
  console.error('Seeding failed:', error);
  process.exit(1);
});
