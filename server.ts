import express from 'express';
import { createServer as createViteServer } from 'vite';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// In-memory database stores with initial seed data
let users = [
  {
    id: 'u-admin-1',
    studentId: 'ADM001',
    name: 'Sisco Admin',
    email: 'admin@siscomediaschool.com',
    phone: '8089412111',
    passwordHash: 'admin123', // Demo plaintext for simplicity
    role: 'admin',
    status: 'active',
    createdAt: new Date().toISOString()
  },
  {
    id: 'u-student-1',
    studentId: 'SMS2026001',
    name: 'Rahul Kumar',
    email: 'rahul@gmail.com',
    phone: '9876543210',
    passwordHash: 'student123',
    role: 'student',
    status: 'active',
    courseId: 'c-diploma-1',
    campus: 'Calicut',
    dateOfBirth: '2003-05-12',
    profilePhoto: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
    createdAt: new Date().toISOString()
  },
  {
    id: 'u-student-2',
    studentId: 'SMS2026002',
    name: 'Fathima Mehha',
    email: 'fathima@gmail.com',
    phone: '9123456780',
    passwordHash: 'student123',
    role: 'student',
    status: 'active',
    courseId: 'c-diploma-1',
    campus: 'Perinthalmanna',
    dateOfBirth: '2004-09-18',
    profilePhoto: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=300&q=80',
    createdAt: new Date().toISOString()
  }
];

let courses = [
  {
    id: 'c-diploma-1',
    title: '8-Month Full Stack AI Digital Marketing & Multimedia Diploma',
    description: 'Sisco Media School’s flagship diploma designed for students who want to build careers in modern digital media, advertising, marketing, design, video production and AI.',
    duration: '8 Months',
    learningMode: 'Practical-Oriented Training',
    focus: 'AI + Digital Marketing + Multimedia + Creative Media',
    featured: true,
    modules: [
      { title: 'Graphic Designing', topics: ['Adobe Photoshop', 'Adobe Illustrator', 'Photo manipulation', 'Social media creatives', 'Advertising posters', 'Branding', 'Typography'] },
      { title: 'UI/UX Designing & Figma', topics: ['UI design fundamentals', 'UX principles', 'Wireframing', 'Prototyping', 'Website & Mobile app interface', 'Design systems', 'Figma'] },
      { title: 'Professional Video Production', topics: ['Camera fundamentals', 'Composition & Framing', 'Gimbal operation', 'Professional & Product lighting', 'Drone basics'] },
      { title: 'Video Editing & Color Grading', topics: ['Adobe Premiere Pro', 'After Effects', 'DaVinci Resolve', 'Timeline management', 'Motion graphics', 'Color correction & grading'] },
      { title: 'VFX & Motion Graphics', topics: ['Green screen', 'Chroma keying', 'Compositing', 'Text animation', 'Object tracking'] },
      { title: 'AI Filmmaking & AI Creative Production', topics: ['AI story development', 'Script writing', 'Image generation', 'Video concepts', 'Voice & audio workflows', 'AI marketing'] },
      { title: '30+ AI Tools', topics: ['Graphic design AI', 'Video creation AI', 'Content marketing AI', 'Research & Copywriting automation'] },
      { title: 'Vibe Coding', topics: ['AI-assisted coding', 'Landing page creation', 'Website prototypes', 'Workflow automation'] },
      { title: 'Full-Stack Digital Marketing', topics: ['Meta Ads', 'Google Ads', 'SEO', 'LinkedIn Marketing', 'E-commerce Marketing', 'Email Marketing'] },
      { title: 'Freelancing', topics: ['Portfolio development', 'Client communication', 'Proposal writing', 'Project pricing', 'Personal branding'] }
    ]
  },
  {
    id: 'c-cert-1',
    title: 'Professional Certificate in AI & Digital Marketing',
    description: 'Master AI-powered marketing, Meta Ads, Google Ads, SEO, and social media campaigns.',
    duration: '3 Months',
    learningMode: 'Practical Hands-on',
    focus: 'Performance Marketing & AI',
    featured: false,
    modules: [{ title: 'Modules', topics: ['AI marketing automation', 'Meta & Google Ads', 'SEO strategies', 'Content creation'] }]
  },
  {
    id: 'c-cert-2',
    title: 'Professional Certificate in Video Production & Editing',
    description: 'Advanced training in cinematic camera operation, Premiere Pro, After Effects, and DaVinci Resolve color grading.',
    duration: '3 Months',
    learningMode: 'Studio Training',
    focus: 'Cinematography & Post-Production',
    featured: false,
    modules: [{ title: 'Modules', topics: ['Cinematic cameras', 'Gimbal & lighting', 'Premiere Pro', 'DaVinci Resolve color grading'] }]
  },
  {
    id: 'c-cert-3',
    title: 'Professional Certificate in Graphic Designing',
    description: 'Master Photoshop, Illustrator, branding, social media design, and AI-assisted design workflows.',
    duration: '3 Months',
    learningMode: 'Creative Labs',
    focus: 'Branding & Visual Design',
    featured: false,
    modules: [{ title: 'Modules', topics: ['Photoshop & Illustrator', 'Branding & UI fundamentals', 'AI design tools'] }]
  }
];

let materials = [
  {
    id: 'm-1',
    title: 'Complete Adobe Photoshop & Illustrator Masterclass Notes',
    description: 'Comprehensive guide covering tools, masking, vector illustration, and typography for designers.',
    category: 'Text Books',
    courseId: 'c-diploma-1',
    fileUrl: '/assets/docs/photoshop-illustrator-notes.pdf',
    fileType: 'PDF',
    fileSize: '14.2 MB',
    uploadedBy: 'Sisco Admin',
    createdAt: '2026-02-10T10:00:00Z',
    published: true
  },
  {
    id: 'm-2',
    title: 'Advanced Meta & Google Ads Blueprint 2026',
    description: 'Step-by-step framework for running high-converting ad campaigns and ROAS optimization.',
    category: 'Marketing Resources',
    courseId: 'c-diploma-1',
    fileUrl: '/assets/docs/meta-google-ads-blueprint.pdf',
    fileType: 'PDF',
    fileSize: '8.5 MB',
    uploadedBy: 'Sisco Admin',
    createdAt: '2026-02-12T11:30:00Z',
    published: true
  },
  {
    id: 'm-3',
    title: 'AI Prompt Engineering for Creative Media Production',
    description: 'Curated collection of 500+ prompts for Midjourney, Stable Diffusion, and Sora video generation.',
    category: 'Course Materials',
    courseId: 'c-diploma-1',
    fileUrl: '/assets/docs/ai-prompt-engineering.pdf',
    fileType: 'PDF',
    fileSize: '5.1 MB',
    uploadedBy: 'Sisco Admin',
    createdAt: '2026-02-15T09:15:00Z',
    published: true
  },
  {
    id: 'm-4',
    title: 'UI/UX Wireframing & Figma Component Library',
    description: 'Design system tokens, UI kits, and wireframe templates for mobile and web apps.',
    category: 'Design Resources',
    courseId: 'c-diploma-1',
    fileUrl: '/assets/docs/figma-ui-ux-kit.fig',
    fileType: 'FIG',
    fileSize: '24.0 MB',
    uploadedBy: 'Sisco Admin',
    createdAt: '2026-02-18T14:00:00Z',
    published: true
  }
];

let examMarks = [
  {
    id: 'em-1',
    studentId: 'SMS2026001',
    subject: 'Graphic Designing & Branding',
    examName: 'Mid-Term Practical Assessment',
    marksObtained: 92,
    maximumMarks: 100,
    published: true
  },
  {
    id: 'em-2',
    studentId: 'SMS2026001',
    subject: 'Full-Stack Digital Marketing',
    examName: 'Meta & Google Ads Campaign Test',
    marksObtained: 88,
    maximumMarks: 100,
    published: true
  },
  {
    id: 'em-3',
    studentId: 'SMS2026002',
    subject: 'Graphic Designing & Branding',
    examName: 'Mid-Term Practical Assessment',
    marksObtained: 95,
    maximumMarks: 100,
    published: true
  }
];

let vivaMarks = [
  {
    id: 'vm-1',
    studentId: 'SMS2026001',
    module: 'Professional Video Production & Lighting',
    marksObtained: 46,
    maximumMarks: 50,
    status: 'Passed',
    published: true
  },
  {
    id: 'vm-2',
    studentId: 'SMS2026001',
    module: 'AI Filmmaking & Prompt Engineering',
    marksObtained: 48,
    maximumMarks: 50,
    status: 'Passed',
    published: true
  },
  {
    id: 'vm-3',
    studentId: 'SMS2026002',
    module: 'Professional Video Production & Lighting',
    marksObtained: 45,
    maximumMarks: 50,
    status: 'Passed',
    published: true
  }
];

let notifications = [
  {
    id: 'n-1',
    title: 'Upcoming AI Filmmaking Masterclass',
    message: 'Join the live specialized masterclass on generative AI video workflows this Friday at 10:00 AM in the main auditorium.',
    targetCourse: 'All Courses',
    targetCampus: 'All Campuses',
    createdBy: 'Sisco Admin',
    createdAt: '2026-03-01T08:00:00Z',
    published: true
  },
  {
    id: 'n-2',
    title: 'New Study Materials Uploaded',
    message: 'The Advanced Meta & Google Ads Blueprint 2026 has been added to your Study Materials portal.',
    targetCourse: '8-Month Full Stack AI Digital Marketing & Multimedia Diploma',
    targetCampus: 'All Campuses',
    createdBy: 'Sisco Admin',
    createdAt: '2026-02-28T14:30:00Z',
    published: true
  },
  {
    id: 'n-3',
    title: 'Semester Final Examination Schedule',
    message: 'Final practical and viva examinations for Diploma Batch 2026 will commence from April 15, 2026.',
    targetCourse: '8-Month Full Stack AI Digital Marketing & Multimedia Diploma',
    targetCampus: 'All Campuses',
    createdBy: 'Sisco Admin',
    createdAt: '2026-02-25T10:00:00Z',
    published: true
  }
];

let vlogs = [
  {
    id: 'v-1',
    title: 'How AI is Transforming Digital Marketing and Advertising in 2026',
    slug: 'how-ai-is-transforming-digital-marketing-2026',
    excerpt: 'Discover how generative AI tools, predictive analytics, and automated ad optimization are reshaping career opportunities in digital marketing.',
    content: `Generative AI has fundamentally shifted how brands approach digital marketing and advertising. From automated hyper-personalized ad copy to real-time predictive analytics, marketers today are leveraging over 30+ AI tools to scale campaigns faster than ever.\n\nAt Sisco Media School, our 8-month diploma ensures students don't just learn traditional SEO and Meta Ads—they master AI-assisted creative production, programmatic advertising, and prompt engineering. Whether you're targeting audiences in Calicut, Perinthalmanna, or globally, AI literacy is now the baseline for high-paying marketing careers.`,
    featuredImage: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80',
    category: 'AI Tools',
    author: 'Sisco Editorial Team',
    metaTitle: 'AI in Digital Marketing 2026 | Sisco Media School',
    metaDescription: 'Learn how artificial intelligence is reshaping digital marketing, SEO, and advertising careers in Kerala.',
    publishedAt: '2026-03-01',
    status: 'published'
  },
  {
    id: 'v-2',
    title: 'Cinematic Video Production: Essential Lighting Techniques for Beginners',
    slug: 'cinematic-video-production-lighting-techniques',
    excerpt: 'Master the three-point lighting setup, product lighting, and interview lighting to elevate your video production quality instantly.',
    content: `Great video production isn't just about owning an expensive camera—it's entirely about lighting and composition. In our professional video production module at Sisco Media School, students get hands-on experience with 4K cinema cameras, gimbals, and studio lighting rigs.\n\nKey lighting principles like key light, fill light, and backlight separation create professional depth and dimension that sets amateur smartphone videos apart from commercial-grade production.`,
    featuredImage: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=800&q=80',
    category: 'Video Editing',
    author: 'Media Faculty',
    metaTitle: 'Cinematic Video Production Lighting Tips | Sisco',
    metaDescription: 'Explore professional video production and lighting techniques taught at Sisco Media School.',
    publishedAt: '2026-02-24',
    status: 'published'
  },
  {
    id: 'v-3',
    title: 'UI/UX Design Trends 2026: Designing for Next-Gen Web & Mobile Apps',
    slug: 'ui-ux-design-trends-2026-figma',
    excerpt: 'Explore the top Figma design systems, micro-interactions, dark mode aesthetics, and AI-driven UX workflows.',
    content: `UI/UX design continues to evolve with a strong emphasis on speed, accessibility, and immersive user experiences. Using Figma, our students build comprehensive design systems and interactive prototypes.\n\nFrom responsive grid layouts to seamless micro-animations, mastering UI/UX opens doors to top-tier tech startups and digital agencies across India and abroad.`,
    featuredImage: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=800&q=80',
    category: 'UI/UX',
    author: 'Design Faculty',
    metaTitle: 'UI/UX Design Trends & Figma Mastery | Sisco',
    metaDescription: 'Discover top UI/UX design trends and Figma training at Sisco Media School, Kerala.',
    publishedAt: '2026-02-18',
    status: 'published'
  }
];

let projects = [
  {
    id: 'p-1',
    title: 'Cyberpunk Brand Identity & Poster Series',
    category: 'Branding',
    description: 'Futuristic branding concept created using Adobe Illustrator and Midjourney AI generation.',
    image: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80',
    studentName: 'Rahul Kumar',
    createdAt: '2026-02-20'
  },
  {
    id: 'p-2',
    title: 'Commercial E-Commerce Fashion Video',
    category: 'Video',
    description: 'Cinematic 4K fashion promotional video edited in Premiere Pro with DaVinci Resolve color grading.',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=600&q=80',
    studentName: 'Fathima Mehha',
    createdAt: '2026-02-19'
  },
  {
    id: 'p-3',
    title: 'Fintech Mobile App UI/UX Design System',
    category: 'UI/UX',
    description: 'Complete mobile banking app design system and interactive prototype built in Figma.',
    image: 'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?auto=format&fit=crop&w=600&q=80',
    studentName: 'Student Team Calicut',
    createdAt: '2026-02-15'
  },
  {
    id: 'p-4',
    title: 'AI Generated Fantasy World Concept Art',
    category: 'AI Creations',
    description: 'Visual concept art created using advanced AI text-to-image workflows and Photoshop retouching.',
    image: 'https://images.unsplash.com/photo-1634017839464-5c339ebe3cb4?auto=format&fit=crop&w=600&q=80',
    studentName: 'Rahul Kumar',
    createdAt: '2026-02-10'
  }
];

let enquiries: any[] = [];

async function startServer() {
  const app = express();
  app.use(express.json());

  // API Routes
  // Auth Login
  app.post('/api/auth/login', (req, res) => {
    const { emailOrStudentId, password } = req.body;
    const user = users.find(
      (u) => (u.email === emailOrStudentId || u.studentId === emailOrStudentId) && u.passwordHash === password
    );
    if (!user) {
      return res.status(401).json({ error: 'Invalid Student ID/Email or Password' });
    }
    if (user.status !== 'active') {
      return res.status(403).json({ error: 'Account is deactivated. Contact admin.' });
    }
    res.json({ success: true, user });
  });

  // Auth Register Student
  app.post('/api/auth/register', (req, res) => {
    const { name, email, phone, password, dateOfBirth, gender, address, courseId, campus, profilePhoto } = req.body;
    if (!email || !password || !name) {
      return res.status(400).json({ error: 'Name, email and password are required' });
    }
    const existing = users.find((u) => u.email === email);
    if (existing) {
      return res.status(400).json({ error: 'Email is already registered' });
    }
    const studentCount = users.filter((u) => u.role === 'student').length + 1;
    const studentId = `SMS2026${String(studentCount).padStart(3, '0')}`;
    const newUser = {
      id: `u-student-${Date.now()}`,
      studentId,
      name,
      email,
      phone: phone || '',
      passwordHash: password,
      role: 'student',
      status: 'active',
      courseId: courseId || 'c-diploma-1',
      campus: campus || 'Calicut',
      dateOfBirth: dateOfBirth || '2000-01-01',
      gender: gender || 'Not Specified',
      address: address || '',
      profilePhoto: profilePhoto || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      createdAt: new Date().toISOString()
    };
    users.push(newUser);
    res.json({ success: true, user: newUser });
  });

  // Courses
  app.get('/api/courses', (req, res) => {
    res.json(courses);
  });

  app.get('/api/courses/:id', (req, res) => {
    const course = courses.find((c) => c.id === req.params.id);
    if (!course) return res.status(404).json({ error: 'Course not found' });
    res.json(course);
  });

  // Students (Admin)
  app.get('/api/students', (req, res) => {
    const studentList = users.filter((u) => u.role === 'student');
    res.json(studentList);
  });

  app.post('/api/students', (req, res) => {
    const { name, email, phone, courseId, campus, status } = req.body;
    const studentCount = users.filter((u) => u.role === 'student').length + 1;
    const studentId = `SMS2026${String(studentCount).padStart(3, '0')}`;
    const newStudent = {
      id: `u-student-${Date.now()}`,
      studentId,
      name,
      email,
      phone: phone || '',
      passwordHash: 'student123',
      role: 'student',
      status: status || 'active',
      courseId: courseId || 'c-diploma-1',
      campus: campus || 'Calicut',
      createdAt: new Date().toISOString()
    };
    users.push(newStudent);
    res.json({ success: true, student: newStudent });
  });

  app.put('/api/students/:id', (req, res) => {
    const idx = users.findIndex((u) => u.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Student not found' });
    users[idx] = { ...users[idx], ...req.body };
    res.json({ success: true, student: users[idx] });
  });

  app.delete('/api/students/:id', (req, res) => {
    users = users.filter((u) => u.id !== req.params.id);
    res.json({ success: true });
  });

  // Materials
  app.get('/api/materials', (req, res) => {
    res.json(materials);
  });

  app.post('/api/materials', (req, res) => {
    const newMat = {
      id: `m-${Date.now()}`,
      ...req.body,
      createdAt: new Date().toISOString()
    };
    materials.push(newMat);
    res.json({ success: true, material: newMat });
  });

  app.delete('/api/materials/:id', (req, res) => {
    materials = materials.filter((m) => m.id !== req.params.id);
    res.json({ success: true });
  });

  // Exam Marks
  app.get('/api/exam-marks', (req, res) => {
    const { studentId } = req.query;
    if (studentId) {
      return res.json(examMarks.filter((em) => em.studentId === studentId));
    }
    res.json(examMarks);
  });

  app.post('/api/exam-marks', (req, res) => {
    const newMark = {
      id: `em-${Date.now()}`,
      ...req.body
    };
    examMarks.push(newMark);
    res.json({ success: true, mark: newMark });
  });

  app.put('/api/exam-marks/:id', (req, res) => {
    const idx = examMarks.findIndex((m) => m.id === req.params.id);
    if (idx === -1) return res.status(404).json({ error: 'Mark not found' });
    examMarks[idx] = { ...examMarks[idx], ...req.body };
    res.json({ success: true, mark: examMarks[idx] });
  });

  app.delete('/api/exam-marks/:id', (req, res) => {
    examMarks = examMarks.filter((m) => m.id !== req.params.id);
    res.json({ success: true });
  });

  // Viva Marks
  app.get('/api/viva-marks', (req, res) => {
    const { studentId } = req.query;
    if (studentId) {
      return res.json(vivaMarks.filter((vm) => vm.studentId === studentId));
    }
    res.json(vivaMarks);
  });

  app.post('/api/viva-marks', (req, res) => {
    const newViva = {
      id: `vm-${Date.now()}`,
      ...req.body
    };
    vivaMarks.push(newViva);
    res.json({ success: true, viva: newViva });
  });

  app.delete('/api/viva-marks/:id', (req, res) => {
    vivaMarks = vivaMarks.filter((v) => v.id !== req.params.id);
    res.json({ success: true });
  });

  // Notifications
  app.get('/api/notifications', (req, res) => {
    res.json(notifications);
  });

  app.post('/api/notifications', (req, res) => {
    const notif = {
      id: `n-${Date.now()}`,
      ...req.body,
      createdAt: new Date().toISOString()
    };
    notifications.unshift(notif);
    res.json({ success: true, notification: notif });
  });

  app.delete('/api/notifications/:id', (req, res) => {
    notifications = notifications.filter((n) => n.id !== req.params.id);
    res.json({ success: true });
  });

  // Vlogs
  app.get('/api/vlogs', (req, res) => {
    res.json(vlogs);
  });

  app.get('/api/vlogs/:slug', (req, res) => {
    const vlog = vlogs.find((v) => v.slug === req.params.slug);
    if (!vlog) return res.status(404).json({ error: 'Vlog post not found' });
    res.json(vlog);
  });

  app.post('/api/vlogs', (req, res) => {
    const vlog = {
      id: `v-${Date.now()}`,
      ...req.body,
      publishedAt: new Date().toISOString().split('T')[0]
    };
    vlogs.unshift(vlog);
    res.json({ success: true, vlog });
  });

  app.delete('/api/vlogs/:id', (req, res) => {
    vlogs = vlogs.filter((v) => v.id !== req.params.id);
    res.json({ success: true });
  });

  // Projects
  app.get('/api/projects', (req, res) => {
    res.json(projects);
  });

  app.post('/api/projects', (req, res) => {
    const proj = {
      id: `p-${Date.now()}`,
      ...req.body,
      createdAt: new Date().toISOString().split('T')[0]
    };
    projects.unshift(proj);
    res.json({ success: true, project: proj });
  });

  app.delete('/api/projects/:id', (req, res) => {
    projects = projects.filter((p) => p.id !== req.params.id);
    res.json({ success: true });
  });

  // Enquiries
  app.post('/api/enquiries', (req, res) => {
    const enquiry = {
      id: `enq-${Date.now()}`,
      ...req.body,
      createdAt: new Date().toISOString()
    };
    enquiries.push(enquiry);
    res.json({ success: true, message: 'Enquiry submitted successfully' });
  });

  app.get('/api/enquiries', (req, res) => {
    res.json(enquiries);
  });

  // Vite middleware in development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Sisco Media School server running on port ${port}`);
  });
}

startServer();
