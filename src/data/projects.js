// src/data/projects.js
// ----------------------------------------------------------------------
// 🚨 IMPORTANT: Ensure the UNCOMMENTED files exist in your 'src/assets/' folder!
// ----------------------------------------------------------------------

// Project 1: Sonduru Sihinayaki Rae Concert
import p1_main from '../assets/p1_main.jpeg'; 
import p1_g1 from '../assets/p1_g1.jpeg';
import p1_g2 from '../assets/p1_g2.jpeg';

// Project 2: Sanjanani 2025: Workshop Promotion
import p2_main from '../assets/p2_main.jpeg'; 
import p2_g1 from '../assets/p2_g1.jpeg';
import p2_g2 from '../assets/p2_g2.jpeg';

// Project 3: PRaදීප: Annual CSR Project
import p3_main from '../assets/p3_main.jpeg'; 
import p3_g1 from '../assets/p3_g1.jpeg';
import p3_g2 from '../assets/p3_g2.jpeg';

// Project 4: Sanjanani 2025: 'Ape Handawa' Invitation Management
import p4_main from '../assets/p4_main.jpeg'; 
import p4_g1 from '../assets/p4_g1.jpeg';
import p4_g2 from '../assets/p4_g2.jpeg';

// Project 5: Sanjanani 2023: Festival Coordination (Using Placeholders in Array below)
// import p5_main from '../assets/p5_main.jpg'; // COMMENTED OUT: Not needed while using URLs
// import p5_g1 from '../assets/p5_g1.jpg';    // COMMENTED OUT
// import p5_g2 from '../assets/p5_g2.jpg';    // COMMENTED OUT

// Project 6: School Workshop: Field Visit
import p6_main from '../assets/p6_main.jpeg'; 
import p6_g1 from '../assets/p6_g1.jpeg';
import p6_g2 from '../assets/p6_g2.jpeg';

// Project 7: Communication & PR Event Contribution (General) (Using Placeholders in Array below)
// import p7_main from '../assets/p7_main.jpg'; // COMMENTED OUT: Not needed while using URLs
// import p7_g1 from '../assets/p7_g1.jpg';    // COMMENTED OUT
// import p7_g2 from '../assets/p7_g2.jpg';    // COMMENTED OUT

// Project 8: Manjusawa Art Festival
import p8_main from '../assets/p8_main.jpeg'; 
import p8_g1 from '../assets/p8_g1.jpeg';
import p8_g2 from '../assets/p8_g2.jpeg';


// --------------------------------------------------------------------

export const projects = [
  {
    id: 1,
    title: "Sonduru Sihinayaki Rae Concert (2025)",
    description: "Managed main publicity and event coordination for a large-scale musical concert organized by the University Alumni Association to fund student scholarships.",
    accomplishment: "Successfully handled media management, PR strategy, and logistics for a major campus-wide fundraising event.",
    image: {
        main: p1_main,
        gallery: [
            p1_main,
            p1_g1,
            p1_g2,
        ]
    },
    liveUrl: "#", // Replace with link to media coverage or event photo gallery
    githubUrl: "#", // Replace with link to event report/summary
  },
  {
    id: 2,
    title: "Sanjanani 2025: Workshop Promotion",
    description: "Contributed to the promotion team for the 'Contemporary Media Trends' school workshop at the Sanjanani Communication and PR Festival.",
    accomplishment: "Executed promotional activities and outreach campaigns targeted at school students, increasing workshop attendance and engagement.",
    image: {
        main: p2_main,
        gallery: [
            p2_main,
            p2_g1,
            p2_g2,
        ]
    },
    liveUrl: "#", // Link to promotional materials/photos
    githubUrl: "#", // Link to team summary or report
  },
  {
    id: 3,
    title: "PRaදීප: Annual CSR Project (2024)",
    description: "Led the 'Humane Heart' CSR project at Wagalla Junior School, focusing on educational support and community welfare.",
    accomplishment: "Successfully organized and executed the donation of school supplies, library books, and office equipment, positively impacting grades 1 to 11 students.",
    image: {
        main: p3_main,
        gallery: [
            p3_main,
            p3_g1,
            p3_g2,
        ]
    },
    liveUrl: "#", // Link to CSR event photo album or press release
    githubUrl: "#", // Link to project brief and budget summary
  },
  {
    id: 4,
    title: "Sanjanani 2025: 'Ape Handawa' Invitation Management",
    description: "Managed the invitation process for 'Ape Handawa,' an event focused on 'Artificial Intelligence and Emotional Intelligence for a Better Future.'",
    accomplishment: "Designed official invitations and managed all logistical arrangements for guest attendance at the major event held at Dharmaloka Hall.",
    image: {
        main: p4_main,
        gallery: [
            p4_main,
            p4_g1,
            p4_g2,
        ]
    },
    liveUrl: "#", // Link to invitation design samples
    githubUrl: "#", // Link to guest list management process summary
  },
  {
    id: 5,
    title: "Sanjanani 2023: Festival Coordination",
    description: "Played a key role in the Sanjanani Communication and PR Festival 2023, contributing to multiple critical teams.",
    accomplishment: "Gained comprehensive experience across Concept Writing, Script Writing, Event Management, and Stage Coordination for the main festival event.",
    image: { 
        main: "https://picsum.photos/id/501/400/250", // Placeholder URL
        gallery: [
            "https://picsum.photos/id/501/400/250",
            "https://picsum.photos/id/502/400/250",
            "https://picsum.photos/id/503/400/250",
        ]
    },
    liveUrl: "#", // Link to the event program/script
    githubUrl: "#", // Link to post-event analysis or media pack
  },
  {
    id: 6,
    title: "School Workshop: Field Visit (2025)",
    description: "Organized and conducted a field study program and workshop for A/L media studies students on 'Mental Health and Media Usage.'",
    accomplishment: "Successfully delivered educational content and interactive activities at Ruhunu Wijayaba National School, Tangalle Education Zone, as part of the third-year program.",
    image: {
        main: p6_main,
        gallery: [
            p6_main,
            p6_g1,
            p6_g2,
        ]
    },
    liveUrl: "#", // Link to workshop photos or materials
    githubUrl: "#", // Link to field study report
  },
  {
    id: 7,
    title: "Communication & PR Event Contribution (General)",
    description: "General participation and contribution to various communication and public relations activities and student union initiatives.",
    accomplishment: "Demonstrated adaptability and teamwork across different promotional and logistical roles within the student union.",
    image: {
        main: "https://picsum.photos/id/701/400/250", // Placeholder URL
        gallery: [
            "https://picsum.photos/id/701/400/250",
            "https://picsum.photos/id/702/400/250",
            "https://picsum.photos/id/703/400/250",
        ]
    },
    liveUrl: "#",
    githubUrl: "#",
  },
  {
    id: 8,
    title: "Manjusawa Art Festival (2023)",
    description: "Contributed to the annual Manjusawa Art Festival, showcasing creative skills and event support.",
    accomplishment: "Participated as a dancer and worked collaboratively with the Stage Back Design Team, demonstrating creativity and technical coordination.",
    image: {
        main: p8_main,
        gallery: [
            p8_main,
            p8_g1,
            p8_g2,
        ]
    },
    liveUrl: "#", // Link to event photos or program details
    githubUrl: "#", // Link to documentation on stage design
  },
];