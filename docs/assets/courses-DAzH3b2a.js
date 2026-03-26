const e = [{
    id: 1,
    title: "Master of Business Administration (MBA)",
    description: "Develop advanced business acumen and leadership skills through our comprehensive MBA program. Focus on strategic management, global business operations, and innovative business practices.",
    department: "Business Administration",
    level: "Master",
    duration: "2 years",
    instructor: "Prof. James Anderson",
    image: new URL("/assets/mba-BTDpR5ul.jpg",
        import.meta.url).href
}, {
    id: 2,
    title: "Master of Artificial Intelligence",
    description: "Explore cutting-edge AI technologies, machine learning algorithms, deep learning, and natural language processing. Develop skills to build intelligent systems and solutions.",
    department: "Computer Science",
    level: "Master",
    duration: "2 years",
    instructor: "Dr. Sarah Chen",
    image: new URL("/assets/ai-BtRsfNpj.jpg",
        import.meta.url).href
}, {
    id: 3,
    title: "Master of Financial Technology",
    description: "Bridge finance and technology with expertise in blockchain, cryptocurrency, digital banking, and automated trading systems.",
    department: "Business Administration",
    level: "Master",
    duration: "2 years",
    instructor: "Prof. Robert Williams",
    image: new URL("/assets/finance-U2ykrvjq.jpg",
        import.meta.url).href
}, {
    id: 4,
    title: "PhD in Robotics Engineering",
    description: "Conduct advanced research in robotics, autonomous systems, computer vision, and human-robot interaction. Develop next-generation robotic solutions.",
    department: "Engineering",
    level: "PhD",
    duration: "2 years",
    instructor: "Dr. Emily Martinez",
    image: new URL("/assets/robotics-W5h8luei.jpg",
        import.meta.url).href
}, {
    id: 5,
    title: "Master of Biotechnology",
    description: "Study advanced biotechnology applications in medicine, agriculture, and industry. Focus on genetic engineering, molecular biology, and bioprocessing.",
    department: "Life Sciences",
    level: "Master",
    duration: "2 years",
    instructor: "Prof. Lisa Thompson",
    image: new URL("/assets/biotech-_iWhWDfe.jpg",
        import.meta.url).href
}, {
    id: 6,
    title: "Master of Sustainable Architecture",
    description: "Learn to design environmentally conscious buildings and spaces. Focus on sustainable materials, energy efficiency, and green building technologies.",
    department: "Architecture",
    level: "Master",
    duration: "2 years",
    instructor: "Dr. Michael Zhang",
    image: new URL("/assets/architecture-QLbelPre.jpg",
        import.meta.url).href
}, {
    id: 7,
    title: "PhD in Renewable Energy Systems",
    description: "Research innovative solutions in renewable energy, including solar, wind, and hydrogen technologies. Focus on energy storage and smart grid systems.",
    department: "Engineering",
    level: "PhD",
    duration: "2 years",
    instructor: "Prof. David Lee",
    image: new URL("/assets/renewable-JKJWAOtR.jpg",
        import.meta.url).href
}, {
    id: 8,
    title: "Master of Clinical Psychology",
    description: "Develop advanced skills in psychological assessment, therapy, and research. Prepare for clinical practice with diverse populations.",
    department: "Psychology",
    level: "Master",
    duration: "2 years",
    instructor: "Dr. Jessica Brown",
    image: new URL("/assets/psychology-DUvcsolO.jpg",
        import.meta.url).href
}, {
    id: 9,
    title: "PhD in Applied Linguistics",
    description: "Research language acquisition, sociolinguistics, and computational linguistics. Develop expertise in language teaching and assessment.",
    department: "Humanities",
    level: "PhD",
    duration: "2 years",
    instructor: "Prof. Thomas Wilson",
    image: new URL("/assets/linguistics-DZTqCxHo.jpg",
        import.meta.url).href
}, {
    id: 10,
    title: "Master of Digital Marketing",
    description: "Master the latest digital marketing strategies, social media management, content marketing, and data-driven marketing analytics.",
    department: "Business Administration",
    level: "Master",
    duration: "2 years",
    instructor: "Dr. Rachel Kim",
    image: new URL("/assets/digital-Bhd07hHg.jpg",
        import.meta.url).href
}, {
    id: 11,
    title: "PhD in Quantum Computing",
    description: "Research quantum algorithms, quantum error correction, and quantum hardware implementation. Develop next-generation quantum computing solutions.",
    department: "Physics",
    level: "PhD",
    duration: "2 years",
    instructor: "Prof. Alan Quantum",
    image: new URL("/assets/quantum-BqIrub7L.jpg",
        import.meta.url).href
}, {
    id: 12,
    title: "PhD in Neuroscience",
    description: "Study advanced brain imaging techniques, neural networks, and cognitive processes. Research neurological disorders and potential treatments.",
    department: "Life Sciences",
    level: "PhD",
    duration: "2 years",
    instructor: "Dr. Nina Brain",
    image: new URL("/assets/neuroscience-NYksvLkN.jpg",
        import.meta.url).href
}, {
    id: 13,
    title: "Master of Environmental Management",
    description: "Study environmental policy, sustainability practices, and ecosystem management. Develop solutions for global environmental challenges.",
    department: "Environmental Science",
    level: "Master",
    duration: "2 years",
    instructor: "Prof. Green Earth",
    image: new URL("data:image/jpeg;base64,PGh0bWw+PGJvZHk+NDA0PC9ib2R5PjwvaHRtbD4=",
        import.meta.url).href
}, {
    id: 14,
    title: "PhD in Aerospace Engineering",
    description: "Research advanced aerospace technologies, propulsion systems, and aerodynamics. Develop innovations in aircraft and spacecraft design.",
    department: "Engineering",
    level: "PhD",
    duration: "2 years",
    instructor: "Dr. Sky Walker",
    image: new URL("/assets/aerospace-_R9KIu_K.jpg",
        import.meta.url).href
}, {
    id: 15,
    title: "Master of Data Science",
    description: "Master big data analytics, machine learning, and statistical modeling. Apply data science to solve real-world problems.",
    department: "Computer Science",
    level: "Master",
    duration: "2 years",
    instructor: "Prof. Data Wise",
    image: new URL("/assets/data-science-CD_ny2eR.jpg",
        import.meta.url).href
}, {
    id: 16,
    title: "Master of Cybersecurity",
    description: "Learn advanced cybersecurity techniques, network security, and ethical hacking. Protect organizations from cyber threats.",
    department: "Computer Science",
    level: "Master",
    duration: "2 years",
    instructor: "Dr. Secure Net",
    image: new URL("/assets/cybersecurity-4jIXomzL.jpg",
        import.meta.url).href
}, {
    id: 17,
    title: "Master of Public Health",
    description: "Study epidemiology, health policy, and global health issues. Develop strategies to improve community health outcomes.",
    department: "Public Health",
    level: "Master",
    duration: "2 years",
    instructor: "Prof. Health Care",
    image: new URL("/assets/public-health-BbsPiVY_.jpg",
        import.meta.url).href
}, {
    id: 18,
    title: "Master of Urban Planning",
    description: "Learn sustainable urban development, transportation planning, and smart city design. Shape the future of urban environments.",
    department: "Urban Planning",
    level: "Master",
    duration: "2 years",
    instructor: "Dr. City Smart",
    image: new URL("/assets/urban-planning-DNHIRTlE.jpg",
        import.meta.url).href
}, {
    id: 19,
    title: "PhD in Advanced Materials",
    description: "Research nanomaterials, smart materials, and sustainable materials. Develop innovations for future technologies.",
    department: "Engineering",
    level: "PhD",
    duration: "2 years",
    instructor: "Prof. Material World",
    image: new URL("/assets/materials-YU8KMVxT.jpg",
        import.meta.url).href
}, {
    id: 20,
    title: "Master of Music Technology",
    description: "Study music production, sound engineering, and digital composition. Innovate in the field of music technology.",
    department: "Music",
    level: "Master",
    duration: "2 years",
    instructor: "Dr. Music Tech",
    image: new URL("/assets/music-CV3iRj3O.jpg",
        import.meta.url).href
}, {
    id: 21,
    title: "PhD in Bioinformatics",
    description: "Combine biology and computer science to analyze complex biological data. Research genomics, proteomics, and systems biology using advanced computational methods.",
    department: "Life Sciences",
    level: "PhD",
    duration: "2 years",
    instructor: "Prof. Gene Data",
    image: new URL("/assets/bioinformatics-CpzX14K0.jpg",
        import.meta.url).href
}, {
    id: 22,
    title: "Master of Sports Medicine",
    description: "Study advanced sports injury treatment, rehabilitation techniques, and performance optimization. Focus on athlete care and sports science research.",
    department: "Medicine",
    level: "Master",
    duration: "2 years",
    instructor: "Dr. Fit Health",
    image: new URL("/assets/sports-medicine-9hpMt8US.jpg",
        import.meta.url).href
}, {
    id: 23,
    title: "PhD in Smart Cities Technology",
    description: "Research urban innovation, IoT infrastructure, and smart city solutions. Develop technologies for sustainable and efficient urban living.",
    department: "Urban Planning",
    level: "PhD",
    duration: "2 years",
    instructor: "Prof. Urban Future",
    image: new URL("/assets/smart-cities-Bpalanz3.jpg",
        import.meta.url).href
}, {
    id: 24,
    title: "Master of Food Science and Technology",
    description: "Study food processing, safety, and innovation. Develop new food products and sustainable food production methods.",
    department: "Food Science",
    level: "Master",
    duration: "2 years",
    instructor: "Dr. Food Innovation",
    image: new URL("/assets/food-science-0KWp5VMu.jpg",
        import.meta.url).href
}, {
    id: 25,
    title: "PhD in Digital Humanities",
    description: "Combine humanities research with digital technologies. Study digital archives, computational analysis of cultural data, and digital preservation.",
    department: "Humanities",
    level: "PhD",
    duration: "2 years",
    instructor: "Prof. Digital Culture",
    image: new URL("/assets/digital-humanities-Be-mxMu3.jpg",
        import.meta.url).href
}, {
    id: 26,
    title: "Master of Robotics and Automation",
    description: "Learn advanced robotics design, automation systems, and industrial applications. Focus on AI integration and smart manufacturing.",
    department: "Engineering",
    level: "Master",
    duration: "2 years",
    instructor: "Dr. Robot Master",
    image: new URL("/assets/robotics-automation-DaIEOGwf.jpg",
        import.meta.url).href
}, {
    id: 27,
    title: "PhD in Climate Science",
    description: "Research climate systems, atmospheric physics, and environmental change. Develop models for climate prediction and mitigation strategies.",
    department: "Environmental Science",
    level: "PhD",
    duration: "2 years",
    instructor: "Prof. Climate Expert",
    image: new URL("/assets/climate-science-D8NRWcX9.jpg",
        import.meta.url).href
}, {
    id: 28,
    title: "Master of Game Design and Development",
    description: "Create innovative gaming experiences using cutting-edge technologies. Study game mechanics, narrative design, and interactive entertainment.",
    department: "Computer Science",
    level: "Master",
    duration: "2 years",
    instructor: "Dr. Game Creator",
    image: new URL("/assets/game-design-BN2q35Gq.jpg",
        import.meta.url).href
}, {
    id: 29,
    title: "PhD in Cognitive Computing",
    description: "Research brain-inspired computing systems, neural networks, and cognitive architectures. Develop next-generation AI systems.",
    department: "Computer Science",
    level: "PhD",
    duration: "2 years",
    instructor: "Prof. Mind Tech",
    image: new URL("/assets/cognitive-computing-D0UYff_t.jpg",
        import.meta.url).href
}, {
    id: 30,
    title: "Master of Marine Biology",
    description: "Study marine ecosystems, ocean conservation, and marine biotechnology. Research marine life and develop sustainable ocean management strategies.",
    department: "Life Sciences",
    level: "Master",
    duration: "2 years",
    instructor: "Dr. Ocean Life",
    image: new URL("/assets/marine-biology-WSFpNz4f.jpg",
        import.meta.url).href
}];
export {
    e as c
};