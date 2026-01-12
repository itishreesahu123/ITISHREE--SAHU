import React from 'react';
import { Helmet } from 'react-helmet';
import { Box, Typography, LinearProgress, Chip } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import StorageIcon from '@mui/icons-material/Storage';
import WebIcon from '@mui/icons-material/Web';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import EmojiObjectsIcon from '@mui/icons-material/EmojiObjects';
import BuildIcon from '@mui/icons-material/Build';

import styles from '../styles/Skills.module.css';

const technicalSkills = [
  { name: 'HTML', level: 95, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'CSS', level: 90, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'JavaScript', level: 88, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'TypeScript', level: 75, icon: <CodeIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'React', level: 88, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'React Native', level: 85, icon: <SmartphoneIcon className={styles.skillIcon} />, category: 'Mobile' },
  { name: 'Node.js', level: 85, icon: <CodeIcon className={styles.skillIcon} />, category: 'Backend' },
  { name: 'Express.js', level: 82, icon: <CodeIcon className={styles.skillIcon} />, category: 'Backend' },
  { name: 'Python', level: 88, icon: <CodeIcon className={styles.skillIcon} />, category: 'Backend' },
  { name: 'MySQL', level: 82, icon: <StorageIcon className={styles.skillIcon} />, category: 'Database' },
  { name: 'MongoDB', level: 78, icon: <StorageIcon className={styles.skillIcon} />, category: 'Database' },
  { name: 'Firebase', level: 80, icon: <WebIcon className={styles.skillIcon} />, category: 'Backend' },
  { name: 'Bootstrap', level: 90, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'Material UI', level: 85, icon: <WebIcon className={styles.skillIcon} />, category: 'Frontend' },
  { name: 'Expo', level: 80, icon: <SmartphoneIcon className={styles.skillIcon} />, category: 'Mobile' },
  { name: 'Git/GitHub', level: 90, icon: <CodeIcon className={styles.skillIcon} />, category: 'Tools' },
];

const professionalSkills = [
  { name: 'Creativity', level: 90, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
  { name: 'Problem Solving', level: 85, icon: <CodeIcon className={styles.skillIcon} /> },
  { name: 'Teamwork', level: 88, icon: <BuildIcon className={styles.skillIcon} /> },
  { name: 'Communication', level: 80, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
  { name: 'Time Management', level: 85, icon: <BuildIcon className={styles.skillIcon} /> },
  { name: 'Leadership', level: 80, icon: <BuildIcon className={styles.skillIcon} /> },
  { name: 'Adaptability', level: 90, icon: <EmojiObjectsIcon className={styles.skillIcon} /> },
];

const toolsAndPlatforms = [
  { name: 'VS Code', icon: <CodeIcon className={styles.toolIcon} /> },
  { name: 'Postman', icon: <WebIcon className={styles.toolIcon} /> },
  { name: 'Figma', icon: <EmojiObjectsIcon className={styles.toolIcon} /> },
  { name: 'Git', icon: <CodeIcon className={styles.toolIcon} /> },
  { name: 'Trello', icon: <BuildIcon className={styles.toolIcon} /> },
  { name: 'Linux', icon: <WebIcon className={styles.toolIcon} /> },
];

function Skills() {
  const avgTechnicalLevel = Math.round(
    technicalSkills.reduce((sum, skill) => sum + skill.level, 0) / technicalSkills.length
  );

  const metaDescription = `Itishree Sahu's technical skills include ${technicalSkills
    .slice(0, 5)
    .map(s => s.name)
    .join(', ')} and more. Professional skills: ${professionalSkills
    .slice(0, 3)
    .map(s => s.name)
    .join(', ')}.`;

  const allSkills = [...technicalSkills, ...professionalSkills];

  return (
    <>
      <Helmet>
        <title>Skills | Itishree Sahu - Technical & Professional Expertise</title>

        <meta name="description" content={metaDescription} />
        <meta
          name="keywords"
          content={`Itishree Sahu skills, ${technicalSkills
            .map(s => s.name)
            .join(', ')}, web development skills, programming skills`}
        />

        {/* Open Graph */}
        <meta property="og:type" content="profile" />
        <meta property="og:profile:username" content="itishreesahu" />
        <meta property="og:url" content="https://itishreesahu.com/skills" />
        <meta property="og:title" content="Skills & Expertise | Itishree Sahu" />
        <meta
          property="og:description"
          content="Explore technical and professional skills including web and mobile development with proficiency levels."
        />
        <meta property="og:image" content="https://itishreesahu.com/images/skills-og-image.jpg" />

        {/* Twitter */}
        <meta property="twitter:card" content="summary_large_image" />
        <meta property="twitter:title" content="Skills | Itishree Sahu" />
        <meta property="twitter:description" content="Technical and professional skills with proficiency levels." />
        <meta property="twitter:image" content="https://itishreesahu.com/images/skills-twitter-image.jpg" />

        <link rel="canonical" href="https://itishreesahu.com/skills" />

        <meta name="author" content="Itishree Sahu" />
        <meta name="robots" content="index, follow" />

        {/* Structured Data */}
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Person",
            "name": "Itishree Sahu",
            "url": "https://itishreesahu.com",
            "description": "Web Developer & Software Engineer",
            "knowsAbout": technicalSkills.map(skill => skill.name),
            "hasOccupation": {
              "@type": "Occupation",
              "name": "Web Developer",
              "skills": allSkills.map(skill => ({
                "@type": "DefinedTerm",
                "name": skill.name,
                "description": `${skill.name} skill with ${skill.level}% proficiency`,
                "inDefinedTermSet": skill.category || "Professional Skill",
              })),
            },
          })}
        </script>
      </Helmet>

      {/* UI remains unchanged */}
      {/* ...rest of your component JSX */}
    </>
  );
}

export default Skills;
