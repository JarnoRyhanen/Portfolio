const withBaseUrl = (path) => `${import.meta.env.BASE_URL}${path}`;

const navLinks = [
  {
    name: "Work",
    link: "#work",
  },
  {
    name: "Experience",
    link: "#experience",
  },
  {
    name: "Skills",
    link: "#skills",
  },
  /* {
		name: 'Testimonials',
		link: '#testimonials',
	}, */
];

const words = [
  { text: "Ideas", imgPath: withBaseUrl("images/ideas.svg") },
  { text: "Concepts", imgPath: withBaseUrl("images/concepts.svg") },
  { text: "Designs", imgPath: withBaseUrl("images/designs.svg") },
  { text: "Code", imgPath: withBaseUrl("images/code.svg") },
  { text: "Ideas", imgPath: withBaseUrl("images/ideas.svg") },
  { text: "Concepts", imgPath: withBaseUrl("images/concepts.svg") },
  { text: "Designs", imgPath: withBaseUrl("images/designs.svg") },
  { text: "Code", imgPath: withBaseUrl("images/code.svg") },
];

const counterItems = [
  { value: 2, suffix: "+", label: "Years of Experience" },
  { value: 4.72, suffix: " / 5", label: "GPA" },
  { value: 5, suffix: "+", label: "Completed Projects" },
  { value: 147, suffix: "", label: "Credits out of 210" },
];

const logoIconsList = [
  {
    imgPath: withBaseUrl("images/logos/company-logo-1.png"),
  },
  {
    imgPath: withBaseUrl("images/logos/company-logo-2.png"),
  },
  {
    imgPath: withBaseUrl("images/logos/company-logo-3.png"),
  },
  {
    imgPath: withBaseUrl("images/logos/company-logo-4.png"),
  },
  {
    imgPath: withBaseUrl("images/logos/company-logo-5.png"),
  },
  {
    imgPath: withBaseUrl("images/logos/company-logo-6.png"),
  },
  {
    imgPath: withBaseUrl("images/logos/company-logo-7.png"),
  },
  {
    imgPath: withBaseUrl("images/logos/company-logo-8.png"),
  },
  {
    imgPath: withBaseUrl("images/logos/company-logo-9.png"),
  },
  {
    imgPath: withBaseUrl("images/logos/company-logo-10.png"),
  },
  {
    imgPath: withBaseUrl("images/logos/company-logo-11.png"),
  },
];

const abilities = [
  {
    imgPath: withBaseUrl("images/seo.png"),
    title: "Hard Worker",
    desc: "Achieving excellent grades at Haaga-Helia University of Applied Sciences.",
  },
  {
    imgPath: withBaseUrl("images/smart.png"),
    title: "Quick Learner",
    desc: "Rapidly acquiring new technologies and best practices to grow as a developer.",
  },
  {
    imgPath: withBaseUrl("images/time.png"),
    title: "Detail-Oriented",
    desc: "Writing quality code with attention to detail and a focus on solving problems effectively.",
  },
];

const techStackImgs = [
  {
    name: "React Developer",
    imgPath: withBaseUrl("images/logos/react.png"),
  },
  {
    name: "Next.JS Developer",
    imgPath: withBaseUrl("images/logos/nextjs.png"),
  },
  {
    name: "Backend Developer",
    imgPath: withBaseUrl("images/logos/node.png"),
  },
  /*  {
		name: 'Interactive Developer',
		imgPath: withBaseUrl('images/logos/three.png'),
	},
	{
		name: 'Project Manager',
		imgPath: withBaseUrl('images/logos/git.svg'),
	}, */
];

const techStackIcons = [
  {
    name: "React Developer",
    modelPath: withBaseUrl("models/react_logo-transformed.glb"),
    scale: 1,
    rotation: [0, 0, 0],
  },
  {
    name: "Python Developer",
    modelPath: withBaseUrl("models/python-transformed.glb"),
    scale: 0.8,
    rotation: [0, 0, 0],
  },
  {
    name: "Backend Developer",
    modelPath: withBaseUrl("models/node-transformed.glb"),
    scale: 5,
    rotation: [0, -Math.PI / 2, 0],
  },
  {
    name: "Interactive Developer",
    modelPath: withBaseUrl("models/three.js-transformed.glb"),
    scale: 0.05,
    rotation: [0, 0, 0],
  },
  {
    name: "Project Manager",
    modelPath: withBaseUrl("models/git-svg-transformed.glb"),
    scale: 0.05,
    rotation: [0, -Math.PI / 4, 0],
  },
];

const expCards = [
  {
    review:
      "Since January 2024, I have been pursuing a degree in Business Information Technology at Haaga-Helia University of Applied Sciences, specializing in Software Development. With a strong foundation in Java, JavaScript, and TypeScript, I focus on Full Stack web development using modern stacks like MERN and PERN. I am particularly passionate about leveraging Next.js to build efficient, user-centric applications. On track to graduate in 2027.",
    imgPath: withBaseUrl("images/hh.png"),
    logoPath: withBaseUrl("images/logos/hh-logo.png"),
    title: "Bachelor of Business Information Technology",
    date: "January 2024 - Ongoing",
    transcript:
      "https://opintopolku.fi/koski/opinnot/2d40687778c946d88d922c30aebff5e0",
    responsibilities: [
      "My academic record reflects a high level of discipline and excellence, demonstrated by a 4.72 GPA that highlights my consistent work ethic and commitment to delivering top results.",
      "I have successfully completed comprehensive coursework across the entire development lifecycle, gaining hands-on experience in Frontend, Backend, DevOps, and Software Testing.",
      "I pride myself on my ability to rapidly master new technologies and integrate seamlessly into agile environments, ensuring high-quality contributions at every stage of production",
    ],
  },
  {
    review:
      "Entered Business College Helsinki in 2018 to study software development, to which I had developed an interest in back in middle school. After 3 years of hard work, I graduated with flying colors coupled with a GPA of 4.6 / 5.",
    imgPath: withBaseUrl("images/bch.png"),
    logoPath: withBaseUrl("images/logos/bch-logo.png"),
    title:
      "Vocational Qualification in Information and Communications Technology",
    date: "29.6.2018 - 26.3.2021",
    transcript:
      "https://opintopolku.fi/koski/opinnot/c71b9ef9e6204b4889bfbc9a2e70d2fa",
    responsibilities: [
      "My technical background bridges the gap between hardware and software, ranging from hands-on engineering with Arduino and embedded systems to building scalable, data-driven web applications",
      "Through various project-based learning courses, I developed a versatile skill set that allows me to tackle complex architectural challenges and deliver high-performance solutions across the entire development stack.",
      "During my final year, I completed an obligatory on-the-job-learning course at Choicely Oy, where I worked as an Android Developer surrounded by real professionals, and was praised for my skills.",
    ],
  },
  {
    review:
      "At the same time of attending Business College Helsinki, I was studying for a Double degree at Töölön Yhteiskoulun Aikuislukio, from where I even graduated with a 500 € stipend.",
    imgPath: withBaseUrl("images/tyk.png"),
    logoPath: withBaseUrl("images/logos/tyk-logo.png"),
    title: "General Upper Secondary School",
    date: "27.8.2018 - 4.6.2021",
    transcript:
      "https://opintopolku.fi/koski/opinnot/1ded319b1e56468ca624157b1cd2480e",
    responsibilities: [
      "Prior to my current studies, I also completed my General Upper Secondary education with excellent marks, demonstrating a long-standing commitment to academic discipline and a high capacity for learning",
      "Beyond my technical training, I have a strong academic background from my time in General Upper Secondary school, where I graduated with excellent grades across the board.",
    ],
  },
];

const expLogos = [
  {
    name: "logo1",
    imgPath: withBaseUrl("images/logo1.png"),
  },
  {
    name: "logo2",
    imgPath: withBaseUrl("images/logo2.png"),
  },
  {
    name: "logo3",
    imgPath: withBaseUrl("images/logo3.png"),
  },
];

const testimonials = [
  {
    name: "Esther Howard",
    mentions: "@estherhoward",
    review:
      "I can’t say enough good things about Adrian. He was able to take our complex project requirements and turn them into a seamless, functional website. His problem-solving abilities are outstanding.",
    imgPath: withBaseUrl("images/client1.png"),
  },
  {
    name: "Wade Warren",
    mentions: "@wadewarren",
    review:
      "Working with Adrian was a fantastic experience. He transformed our outdated website into a modern, user-friendly platform. His attention to detail and commitment to quality are unmatched. Highly recommend him for any web dev projects.",
    imgPath: withBaseUrl("images/client3.png"),
  },
  {
    name: "Guy Hawkins",
    mentions: "@guyhawkins",
    review:
      "Collaborating with Adrian was an absolute pleasure. His professionalism, promptness, and dedication to delivering exceptional results were evident throughout our project. Adrian's enthusiasm for every facet of development truly stands out. If you're seeking to elevate your website and elevate your brand, Adrian is the ideal partner.",
    imgPath: withBaseUrl("images/client2.png"),
  },
  {
    name: "Marvin McKinney",
    mentions: "@marvinmckinney",
    review:
      "Adrian was a pleasure to work with. He turned our outdated website into a fresh, intuitive platform that’s both modern and easy to navigate. Fantastic work overall.",
    imgPath: withBaseUrl("images/client5.png"),
  },
  {
    name: "Floyd Miles",
    mentions: "@floydmiles",
    review:
      "Adrian’s expertise in web development is truly impressive. He delivered a robust and scalable solution for our e-commerce site, and our online sales have significantly increased since the launch. He’s a true professional!",
    imgPath: withBaseUrl("images/client4.png"),
  },
  {
    name: "Albert Flores",
    mentions: "@albertflores",
    review:
      "Adrian was a pleasure to work with. He understood our requirements perfectly and delivered a website that exceeded our expectations. His skills in both frontend and backend dev are top-notch.",
    imgPath: withBaseUrl("images/client6.png"),
  },
];

const socialImgs = [
  {
    name: "linkedin",
    imgPath: withBaseUrl("images/linkedin.png"),
    url: "https://www.linkedin.com/in/jarno-ryhänen-70766b209/",
  },
  {
    name: "github",
    imgPath: withBaseUrl("images/github-white-icon.webp"),
    url: "https://github.com/JarnoRyhanen",
  },
];

export {
  words,
  abilities,
  logoIconsList,
  counterItems,
  expCards,
  expLogos,
  testimonials,
  socialImgs,
  techStackIcons,
  techStackImgs,
  navLinks,
};
