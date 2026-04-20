import { Project, Experience, Publication } from './types';

export const PORTFOLIO_OWNER = "Mansi Pradip Koshti";
export const PORTFOLIO_ROLE = "Geospatial Data Analyst & Developer";

// REPLACE THIS URL WITH YOUR OWN IMAGE PATH (e.g., "./mansi.jpg")
export const PROFILE_IMAGE = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=800&auto=format&fit=crop";

export const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Resume', href: '#resume' },
  { name: 'Portfolio', href: '#portfolio' },
  { name: 'Publications', href: '#publications' },
  { name: 'Contact', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "LiDAR SLAM Framework",
    category: "Thesis | Robotics",
    description: "Developed a modified ICP algorithm with feature extraction to enhance LiDAR SLAM accuracy in GNSS-denied environments using Velodyne VLP-16/32 sensors.",
    image: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?q=80&w=800&auto=format&fit=crop", // Replace with "./lidar-project.jpg"
    link: "#",
    tech: ["Python", "LiDAR", "SLAM", "PointNet"]
  },
  {
    id: 2,
    title: "Terrain Analysis App",
    category: "Desktop Application",
    description: "Built a standalone Python GUI app using PyQt6 & GDAL for real-time visualization of slope, aspect, and hillshade with automated DEM preprocessing.",
    image: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=800&auto=format&fit=crop", 
    link: "#",
    tech: ["Python", "PyQt6", "GDAL", "Rasterio"]
  },
  {
    id: 3,
    title: "Chitrakoot Survey Mapping",
    category: "GIS & Cartography",
    description: "Detailed mapping using GNSS (RTK) and Total Station. Automated geoprocessing tasks in ArcPy for contour extraction and DSM/DTM creation.",
    image: "https://images.unsplash.com/photo-1569336415962-a4bd9f69cd83?q=80&w=800&auto=format&fit=crop", 
    link: "#",
    tech: ["ArcGIS Pro", "ArcPy", "GNSS", "Python"]
  },
  {
    id: 4,
    title: "Geospatial Chatbot",
    category: "GeoAI",
    description: "Built an intelligent geospatial chatbot capable of answering map-based queries, extracting spatial insights, and assisting with GIS workflows using NLP + GeoAI models.",
    image: "https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=800&auto=format&fit=crop",
    link: "#",
    tech: ["NLP", "GeoAI", "Python", "FastAPI", "RAG"]
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: 1,
    role: "Geospatial Data Analyst and Developer",
    company: "AEREO | Bangalore",
    period: "July 2024 – Present",
    description: "Building automated geospatial pipelines, GeoAI-driven workflows, and custom GIS tools to streamline spatial analysis, optimize end-to-end workflows, and extract meaningful insights from high-resolution imagery and LiDAR."
  },
  {
    id: 2,
    role: "MTech Researcher (Geoinformatics)",
    company: "Indian Institute of Technology, Kanpur",
    period: "2022 – 2024",
    description: "Gold Medalist (CPI 9.16/10) and Best All-Rounder Student. Built strong foundations in Geoinformatics, including GIS, remote sensing, photogrammetry, LiDAR processing, and spatial analytics. Conducted research on digital twins, 3D localization and mapping, LiDAR sensor workflows, and intelligent spatial modelling."
  },
  {
    id: 3,
    role: "BE, Civil Engineering",
    company: "K.K Wagh Institute Of Engineering Education and Research, Nashik",
    period: "2017 – 2021",
    description: "Graduated with 9.25/10 CPI. Strong foundation in surveying, structural analysis, and infrastructure planning."
  }
];

export const PUBLICATIONS: Publication[] = [
  {
    id: 1,
    title: "Modified ICP based Framework for 3D Localization and Mapping in GNSS-denied Environments using LiDAR",
    conference: "ISPRS Conference 2024",
    year: 2024,
    link: "https://isprs-archives.copernicus.org/articles/XLVIII-4-2024/275/2024/isprs-archives-XLVIII-4-2024-275-2024.html"
  },
  {
    id: 2,
    title: "Automated Pipeline for Multi-LiDAR Extrinsic Calibration: Experimental Evaluation and Performance Analysis",
    conference: "ISPRS Annals 2024",
    year: 2024,
    link: "https://isprs-annals.copernicus.org/articles/X-4-2024/37/2024/isprs-annals-X-4-2024-37-2024.html"
  },
  {
    id: 3,
    title: "Registration of Sparse-Dense Point Cloud from LiDAR and its Applications",
    conference: "Google Scholar",
    year: 2024,
    link: "https://scholar.google.com/scholar?hl=en&as_sdt=0,5&cluster=5606650981158074044"
  }
];
