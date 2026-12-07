import { Icons } from "@/components/icons";
import { HomeIcon, NotebookIcon } from "lucide-react";
import { ReactLight } from "@/components/ui/svgs/reactLight";
import { NextjsIconDark } from "@/components/ui/svgs/nextjsIconDark";
import { Typescript } from "@/components/ui/svgs/typescript";
import { Nodejs } from "@/components/ui/svgs/nodejs";
import { Python } from "@/components/ui/svgs/python";
import { Golang } from "@/components/ui/svgs/golang";
import { Postgresql } from "@/components/ui/svgs/postgresql";
import { Docker } from "@/components/ui/svgs/docker";
import { Kubernetes } from "@/components/ui/svgs/kubernetes";
import { Java } from "@/components/ui/svgs/java";
import { Csharp } from "@/components/ui/svgs/csharp";

export const DATA = {
  name: "Kondwerani Kamsesa",
  initials: "DV",
  url: "https://kondwerani.github.io",
  location: "Malawi",
  locationLink: "https://www.google.com/maps/place/malawi",
  description:
    "Full Stack Developer. I love building things and helping people.",
  summary:
    "Since 2018, I graduated from University, straight into fulltime building and scaling national level systems and applications. In the past, [I pursued a degree in Management Information Systems](https://www.mubas.ac.mw/), held and graduated from apprenticehip at [ITEC Malawi](https://web.facebook.com/itecmalawi) and, built and deployed an Agri-Tech platform for [GGEM Farming](https://ggemfarming.com/) Malawi completed in a 3 year period modularly and on time. I also had the pleasure of being a part of the genesis of the MANEB digital system. [MANEB](https://www.maneb.edu.mw/).",
  avatarUrl: "/me.png",
  skills: [
    { name: "React", icon: ReactLight },
    { name: "Next.js", icon: NextjsIconDark },
    { name: "Typescript", icon: Typescript },
    { name: "Node.js", icon: Nodejs },
    { name: "Python", icon: Python },
    { name: "Postgres", icon: Postgresql },
    { name: "Docker", icon: Docker },
    // { name: "Kubernetes", icon: Kubernetes },
    { name: "Java", icon: Java },
    { name: "C#", icon: Csharp },
  ],
  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],
  contact: {
    email: "kamsesakond@outlook.com",
    tel: "+265998681991",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/Kond94",
        icon: Icons.github,
        navbar: false,
      },

      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/kondwerani-kamsesa-04486514a/",
        icon: Icons.linkedin,

        navbar: true,
      },
      X: {
        name: "X",
        url: "https://x.com/Kond94",
        icon: Icons.x,

        navbar: false,
      },
      Youtube: {
        name: "Youtube",
        url: "",
        icon: Icons.youtube,
        navbar: false,
      },
      email: {
        name: "Send Email",
        url: "#",
        icon: Icons.email,

        navbar: false,
      },
    },
  },

  work: [
    {
      company: "GGEM Farming",
      href: "https://ggemfarming.com/",
      badges: [],
      location: "Remote",
      title: "Agri-Tech Administrator",
      logoUrl: "/GGEM.png",
      start: "April 2024",
      end: "July 2026",
      description:
        `A collaborative Agri-Tech Administrator dedicated to leveraging technology to solve complex challenges within the agricultural sector. My work at GGEM Farming involved bridging the gap between technology and operations to create scalable, impactful solutions for our partner farmers.
My responsibilities and achievements include:
Designed and deployed a crucial data collection system that serves as the central hub for all farmer information, including digital contracts and survey data. This system was built using a modern tech stack (React Native, ViteJS, Firestore, GCP).

Actively supported both the Data and IT teams, providing hands-on assistance with data organization, designing collection campaigns, and improving communication infrastructure through a new call center and an SMS platform.

Managed key technology integrations to improve financial accountability and streamline operations, such as implementing a proof-of-payment system and developing a cluster incident tracking tool for field teams.

Mentored and trained internal team members and farmers on the use of new technological tools, ensuring successful adoption and maximizing the value of our investments. I also developed and implemented pilot programs to test new technologies before wider deployment.

Currently, we am focussed on solidifying the eco-systems data foundation preparing it for major upscaling including integration with payment systems and intergration with Agri-Tech applications that enable yeild prediction and market behavior prediction using historical data, live data and leveraging Generative AI.`,
    },
    {
      company: "ITEC Malawi",
      badges: [],
      href: "https://web.facebook.com/itecmalawi/",
      location: "Remote",
      title: "I.T Administrator",
      logoUrl: "/ITEC.png",
      start: "November 2022",
      end: "April 2024",
      description:
        `
        After making an impression in my previous role as project supervisor in the subsidiary of my new organization I was added the following responsibilities: 1. Managing the IT infrastructure of the organizations branches as well as our sister company; Malawi Sun Hotels. 2. Maintenance and support of IT equipment the company sells & hires out to various organizations such as: Partners in Health, Malawi Liverpool Wellcome Trust, Illovo Malawi. We are trained to distribute and support various equipment from the following: Konika Minolta/ITEC MFP's, Lenovo Computers, D-Link Network Devices and Hikvision Surveillance Devices.
        `,
    },
    {
      company: "ITEC",
      href: "https://web.facebook.com/itecmalawi/",
      badges: [],
      location: "Zomba, Malawi",
      title: "Project Manager",
      logoUrl: "/ITEC.png",
      start: "November 2019",
      end: "October 2022",
      description:
        `
        Tasked to oversee an annual contract with Malawi National Examinations Board. This project entails collecting details of approximately 600,000 candidates each year, creating a database and producing an ID card for them. I was part of the team that designed and created the system used; Initially a PHP frontend with MySQL backend but switched to a JAVA font-end. My supervisory roles include: 1. System Management: Ensuring a healthy database (Backups, periodic optimization, querying information without built-in views/procedures). Ensuring a healthy Linux server (Backups, updates and configurations for system updates). Troubleshooting general issues/bugs. Planning developing and implementing system updates. 2. Human Resource Management (Payroll & general welfare of data clerks). 3. Project Management (Planning all resources (Human, Assets, Consumables, Time) to ensure successful completion of the project on time.
        `,
    },
    
  ],
  education: [
    {
      school: "Malawi University of Business and Applied Sciences",
      href: "https://www.mubas.ac.mw/",
      degree: "Bachelor's Degree of Management Information Systems (MIS)",
      logoUrl: "/MUBAS.png",
      start: "2012",
      end: "2018",
    },
    {
      school: "Code With Mosh",
      href: "https://codewithmosh.com/courses",
      degree: "Complete Python Mastery, Complete SQL Mastery, The Ultimate Java Mastery Series, The Ultimate JavaScript Series, The Ultimate Data Structures & Algorithms Bundle, The Ultimate C# Mastery Series, The Ultimate React Native Series, The Complete ASP.NET MVC 5 Course, Xamarin Forms: Build Native Mobile Apps with C#, Unit Testing for C# Developers, Clean Coding and Refactoring.",
      logoUrl: "/MOSH.png",
      start: "2015",
      end: "Present",
    },
  ],
  projects: [
    {
      title: "GGEM System",
      href: "https://chatcollect.com",
      dates: "Jan 2024 - Feb 2024",
      active: true,
      description:
        "The GGEM System is a collection of aplications mainly a CRM, Mobile Application and backend GCP services that work in Unison to provide a digital backbone for the organisation. These tools help the client track daily activities in the business, extract reprts that help with planning and decisions.",
      technologies: [
        "Next.js",
        "Javascript",
        "React",
        "react-native",
        "firebase",
        "GCP",
        "firestore"      ],
      links: [
        {
          type: "Website",
          href: "https://chatcollect.com",
          icon: <Icons.globe className="size-3" />,
        },
      ],
      image: "/GGEM_PLAY.png",
      video:
        "GGEM.mp4",
    },
    {
      title: "MANEB ID'S",
      href: "https://magicui.design",
      dates: "June 2023 - Present",
      active: true,
      description:
        " This project entails collecting details of approximately 600,000 candidates each year, creating a database and producing an ID card for them. I was part of the team that designed and created the system used; Initially a PHP frontend with MySQL backend but switched to a JAVA font-end.",
      technologies: [
        "php",
        "Javascript",
        "MySQL",
        "Excel",
        
      ],
      links: [
        {
          type: "Website",
          href: "https://magicui.design",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/magicuidesign/magicui",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "MANEB.mp4",
    },
    {
      title: "Koche Hospital - OH Installation",
      href: "https://llm.report",
      dates: "April 2023 - September 2023",
      active: true,
      description:
        "Successfuffly installed and got operational an open source Hospital Management System in Mangochi, Malawi. The installation included an accounting module, dispensary, pharmacy, laboratory, wards, OPD and management modules.",
      technologies: [
        "open-hospital",
        "networking",
        "basic-routing",
        "basic-switching",
        "jasper-reports",
       
      ],
      links: [
        {
          type: "Website",
          href: "https://llm.report",
          icon: <Icons.globe className="size-3" />,
        },
        {
          type: "Source",
          href: "https://github.com/dillionverma/llm.report",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "",
      video: "OH.mp4",
    },
    
  ],
  hackathons: [  ],
} as const;
