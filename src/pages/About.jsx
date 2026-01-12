import React from 'react';
import { Box, Typography, Card, CardContent, Link } from '@mui/material';
import { Helmet } from 'react-helmet';
import styles from '../styles/About.module.css';

function About() {
  return (
    <>
      {/* ===== SEO META TAGS ===== */}
      <Helmet>
        <title>About Itishree Sahu | Software & Web Developer | Intern at AediaX</title>

        <meta
          name="description"
          content="Learn about Itishree Sahu, a Software Developer and Web Developer, IST student at Gangadhar University, Sambalpur, and Intern at AediaX Tech Private Limited."
        />

        <meta
          name="keywords"
          content="Itishree Sahu, Software Developer, Web Developer, AediaX Tech, Intern of AediaX, Gangadhar University, Sambalpur, AI Intern, Full Stack Developer"
        />

        <meta name="author" content="AediaX Tech Private Limited" />
        <meta name="robots" content="index, follow" />

        {/* Open Graph */}
        <meta property="og:title" content="About Itishree Sahu | Software & Web Developer | AediaX Tech" />
        <meta
          property="og:description"
          content="Software and Web Developer, IST student at Gangadhar University, Sambalpur, and Intern at AediaX Tech Private Limited contributing to AI-driven and web development projects."
        />
        <meta property="og:type" content="profile" />
        <meta property="og:site_name" content="AediaX Tech Private Limited" />
        <meta property="og:url" content="https://itishreesahu.com/about" />

        {/* Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Itishree Sahu | Software & Web Developer | Intern of AediaX Tech" />
        <meta
          name="twitter:description"
          content="IST student at Gangadhar University, Sambalpur, contributing as a Software and Web Developer Intern at AediaX Tech Private Limited."
        />
      </Helmet>

      {/* ===== PAGE CONTENT ===== */}
      <Box id={styles.aboutSection} className={styles.aboutContainer}>
        <Typography id={styles.aboutTitle} variant="h2" className={styles.title}>
          About Itishree Sahu
        </Typography>

        <Typography id={styles.aboutSubtitle} variant="h5" className={styles.subtitle}>
          Software & Web Developer | IST Student, Gangadhar University Sambalpur | Intern, AediaX Tech
        </Typography>

        {/* Biography */}
        <Typography id={styles.bioPara1} className={styles.bio}>
          Itishree Sahu is a Software and Web Developer, IST student at Gangadhar University, Sambalpur, and an
          enthusiastic intern at AediaX Tech Private Limited. She is passionate about web development, AI solutions,
          and contributing to innovative software projects.
        </Typography>

        <Typography id={styles.bioPara2} className={styles.bio}>
          As an intern at AediaX Tech, Itishree works on developing scalable web applications, assisting in AI-driven
          systems, and supporting enterprise-level software solutions. Her work blends technical skills, learning, and
          practical experience in professional software development environments.
        </Typography>

        <Typography id={styles.bioPara3} className={styles.bio}>
          Alongside her academic studies, she maintains a strong interest in emerging technologies, software engineering,
          and problem-solving methodologies. Her dedication and interdisciplinary approach make her a promising contributor
          to digital innovation.
        </Typography>

        {/* Cards */}
        <Box id={styles.cardsWrapper} className={styles.cardContainer}>

          {/* Professional Role */}
          <Card id={styles.professionalRoleCard} className={styles.card}>
            <CardContent>
              <Typography id={styles.professionalRoleTitle} variant="h6" className={styles.cardTitle}>
                Professional Role
              </Typography>

              <Typography id={styles.professionalRoleText} className={styles.cardText}>
                Itishree Sahu serves as a Software Developer and Web Developer Intern at AediaX Tech Private Limited,
                contributing to web applications, AI projects, and enterprise software solutions. She actively collaborates
                with experienced developers to gain practical industry experience.
              </Typography>

              <Typography id={styles.professionalRoleLinks} className={styles.links}>
                <Link href="https://aediax.com/team/itishree-sahu" target="_blank">AediaX Profile</Link>
              </Typography>
            </CardContent>
          </Card>

          {/* Academic Background */}
          <Card id={styles.academicCard} className={styles.card}>
            <CardContent>
              <Typography id={styles.academicTitle} variant="h6" className={styles.cardTitle}>
                Academic Background
              </Typography>

              <Typography id={styles.academicText} className={styles.cardText}>
                Itishree is pursuing IST at Gangadhar University, Sambalpur. Her academic journey equips her with
                foundational knowledge in information science, software engineering, and technology problem-solving,
                complementing her hands-on internship experience at AediaX Tech.
              </Typography>
            </CardContent>
          </Card>

          {/* Values & Interests */}
          <Card id={styles.familyCard} className={styles.card}>
            <CardContent>
              <Typography id={styles.familyTitle} variant="h6" className={styles.cardTitle}>
                Values & Interests
              </Typography>

              <Typography id={styles.familyText1} className={styles.cardText}>
                Itishree values learning, innovation, collaboration, and practical problem-solving.
              </Typography>

              <Typography id={styles.familyText2} className={styles.cardText}>
                Her interests include web development, software engineering, AI technologies, and building impactful digital solutions.
              </Typography>
            </CardContent>
          </Card>

        </Box>
      </Box>
    </>
  );
}

export default About;
