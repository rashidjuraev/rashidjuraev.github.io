/* Everything you will want to update lives in this file.
   Copy an example out of its comment, change the words, save, refresh.
   A section with an empty list is hidden on the live site. When you open the
   site from your own computer, a dashed box shows what is still missing. */

const SITE = {
  name: "Rashid Juraev",
  headline: "AI that reads medical images and runs on the factory floor",
  intro:
    "I’m Rashid Juraev, a Ph.D. student in Artificial Intelligence at Kyungpook National University and an AI engineer at ITSCO in South Korea. I design fast, lightweight models for medical image segmentation, and build AI software for factories.",
  photo:
    "https://landingsite-app-public.s3.us-east-2.amazonaws.com/client-files/bd166be7-0988-495e-817e-8c1a113b0d2f",
  email: "juraevrashid92@gmail.com",
  location: "Kyungpook National University, South Korea",

  // Leave a link as "" to hide it.
  links: {
    GitHub: "https://github.com/rashidjuraev",
    YouTube: "https://www.youtube.com/@yap-yangipodcast1875",
    "Google Scholar": "",
    LinkedIn: "",
    CV: "",
  },

  // Optional, newest first. The News section stays hidden while this is empty.
  // { date: "March 2026", title: "What happened", text: "One or two sentences.", link: "" },
  news: [],

  // Best first. Add "video" to show a video, with "image" as its cover picture.
  // "image" can be a file name such as "images/project.jpg", or "".
  // { title: "", text: "The problem, what you did, the result.", tags: ["PyTorch"], image: "", link: "" },
  projects: [
    {
      title: "RepSegNet",
      text: "Hospitals and small devices often can’t run heavy AI models. RepSegNet trains as a rich network, then folds into a simpler one for use. In our paper, that folding step cut the number of parameters by 80.5%.",
      tags: ["Medical imaging", "Segmentation", "Deep learning"],
      image: "images/repsegnet-figure-8.png",
      alt: "Two rows of three pictures: a microscope image of plasma cells, the expert’s cell outlines, and RepSegNet’s prediction, which closely match",
      caption: "Plasma cells under the microscope (a, d), the reference outlines (b, e) and RepSegNet’s result (c, f).",
      credit: { text: "Figure 8, Juraev et al., Scientific Reports 2026", link: "https://doi.org/10.1038/s41598-025-34973-6", licence: "CC BY-NC-ND 4.0", licenceLink: "https://creativecommons.org/licenses/by-nc-nd/4.0/" },
      link: "https://doi.org/10.1038/s41598-025-34973-6",
    },
    {
      title: "Coating and production simulation",
      text: "A planning system for a cutting-tool manufacturer. It fills each coating run, shows the loaded carousel in 3D and estimates when each lot will finish. My part in the team was batch building: turning a list of production lots of drills, end mills and taps into coating batches.",
      tags: ["Batch planning", "Simulation", "3D", "FastAPI", "React"],
      image: "images/coating-carousel.png",
      alt: "3D view of a coating carousel loaded with cutting tools",
      link: "",
    },
    {
      title: "Heat-treatment monitoring",
      text: "Live monitoring for carburizing, cooling and tempering. It reads factory sensor data, spots anomalies in each process and alerts operators. Team project.",
      tags: ["Anomaly detection", "Real-time data", "FastAPI"],
      image: "",
      link: "",
    },
    {
      title: "Rotameter reader for heat treatment",
      text: "Heat-treatment furnaces often rely on glass-tube gas meters that someone has to read by eye. This vision system reads them from a camera: it finds the float in each tube, turns its height into a percentage of the scale, and tracks the change over time. The video shows it on a real gas panel, reading ammonia, propane and air.",
      tags: ["Computer vision", "Gauge reading", "Heat treatment"],
      image: "images/rotameter-reader.jpg",
      video: "videos/rotameter-reader.mp4",
      alt: "Video of a green gas panel with glass-tube flow meters and the readings shown above them",
      link: "",
    },
    {
      title: "Factory agent",
      text: "The teaching project from my three-day course on building agents: an AI agent for the business and production system of a fictional gear factory. It answers questions from the database and factory documents using only what each user is allowed to see. It can prepare changes to orders, but a person must approve them before anything is saved. The 3D demo takes the idea to the factory floor: a simulated agent directs a robot arm to inspect gears, looks closer when unsure, and asks a person about borderline cases.",
      tags: ["LLM agents", "Tool calling", "RAG", "PostgreSQL", "Robotics", "3D"],
      image: "images/factory-agent-robot-cell.jpg",
      alt: "3D model of a robot arm holding a gear above a conveyor belt, with a live camera view",
      link: "demos/robot-gear-inspection.html",
      linkText: "Open the 3D demo",
    },
    {
      title: "Warehouse assistant",
      text: "Ask about warehouse stock, or update it, in plain English. A language model running locally works with the inventory database and keeps a log of every change.",
      tags: ["LLM agents", "MCP", "Ollama", "MariaDB"],
      image: "",
      link: "",
    },
    {
      title: "Sorov",
      text: "A multilingual survey platform, now at prototype stage. Researchers build a survey or import one from a spreadsheet, collect responses, and see completion rates and question results.",
      tags: ["Next.js", "TypeScript"],
      image: "",
      link: "",
    },
  ],

  // { year: "2025", title: "", authors: "", venue: "", link: "" },
  publications: [
    {
      year: "2026",
      title: "Efficient medical image segmentation using RepSegNet lightweight reparameterized neural network",
      authors: "Rashid Juraev, Il-Min Kim, Sangseok Yun, Jae-Mo Kang",
      venue: "Scientific Reports 16, 4682",
      link: "https://doi.org/10.1038/s41598-025-34973-6",
    },
  ],

  // "id" is the part after watch?v= in the YouTube address.
  episodes: [
    { id: "sRraHvsXeOs", title: "“Yolg‘izlikning yuz yili” asari haqida", english: "On the novel One Hundred Years of Solitude", length: "1:28:15" },
    { id: "wZy6UvqBcSc", title: "“Book of Why” kitobi, sabab va bog‘liqliklar haqida", english: "On The Book of Why, causes and connections", length: "1:39:13" },
    { id: "t5pSHJz365s", title: "TSMC firmasi tarixi va chip taqchilligi sabablari", english: "The history of TSMC and why chips ran short", length: "57:15" },
    { id: "hc6HZdkStXQ", title: "Meteorologiya va ob-havo bashorati haqida", english: "On meteorology and weather forecasting", length: "1:05:37" },
  ],
};
