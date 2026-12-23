import React, { Suspense, lazy, useState } from 'react';
import styles from './Home.module.css';
import { motion } from 'framer-motion';
import emailjs from 'emailjs-com';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import PersonRoundedIcon from '@mui/icons-material/PersonRounded';
import AutoAwesomeRoundedIcon from '@mui/icons-material/AutoAwesomeRounded';
import WorkRoundedIcon from '@mui/icons-material/WorkRounded';
import BusinessCenterRoundedIcon from '@mui/icons-material/BusinessCenterRounded';
import SchoolRoundedIcon from '@mui/icons-material/SchoolRounded';
import WorkspacePremiumRoundedIcon from '@mui/icons-material/WorkspacePremiumRounded';
import MenuBookRoundedIcon from '@mui/icons-material/MenuBookRounded';
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded';
import AlternateEmailRoundedIcon from '@mui/icons-material/AlternateEmailRounded';
import EmailRoundedIcon from '@mui/icons-material/EmailRounded';
import CallRoundedIcon from '@mui/icons-material/CallRounded';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import GitHubIcon from '@mui/icons-material/GitHub';
import CopyrightRoundedIcon from '@mui/icons-material/CopyrightRounded';
import WhatsAppIcon from '@mui/icons-material/WhatsApp';
import HelpOutlineRoundedIcon from '@mui/icons-material/HelpOutlineRounded';
import LocationOnRoundedIcon from '@mui/icons-material/LocationOnRounded';
import { aboutData, additionalExperienceData, achievementsData, categorizedSkillsData, copyrightsData, coursesData, educationData, experienceData, heroData, projectsData, researchpapersData } from '../../data/portfolioData';
import { faqData, siteData } from '../../data/seoData';
import ExperienceCard from '../../components/ExperienceCard/ExperienceCard';
import ResearchPaperCard from '../../components/ResearchPaperCard/ResearchPaperCard';

const SkillCard = lazy(() => import('../../components/SkillCard/SkillCard'));
const ProjectCard = lazy(() => import('../../components/ProjectCard/ProjectCard'));
const CourseCard = lazy(() => import('../../components/CourseCard/CourseCard'));
const EducationCard = lazy(() => import('../../components/EducationCard/EducationCard'));
const ReactTyped = lazy(() => import('react-typed').then((module) => ({ default: module.ReactTyped })));

const photoCandidates = import.meta.glob('../../assets/photo.{avif,webp,jpg,jpeg,png}', {
    eager: true,
    import: 'default',
});

const pickPhotoByExt = (ext) => {
    const found = Object.entries(photoCandidates).find(([path]) => path.toLowerCase().endsWith(`.${ext}`));
    return found ? found[1] : null;
};

const profileImageAvif = pickPhotoByExt('avif');
const profileImageWebp = pickPhotoByExt('webp');
const profileImageFallback =
    pickPhotoByExt('jpg') ||
    pickPhotoByExt('jpeg') ||
    pickPhotoByExt('png') ||
    profileImageWebp ||
    profileImageAvif ||
    '';

const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID || import.meta.env.REACT_APP_EMAILJS_SERVICE_ID;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || import.meta.env.REACT_APP_EMAILJS_TEMPLATE_ID;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY || import.meta.env.REACT_APP_EMAILJS_PUBLIC_KEY;
const EMAILJS_ADMIN_TEMPLATE_ID =
    import.meta.env.VITE_EMAILJS_ADMIN_TEMPLATE_ID ||
    import.meta.env.REACT_APP_EMAILJS_ADMIN_TEMPLATE_ID;

const inquiryOptions = [
    'Business Proposal / Partnership',
    'Collaboration',
    'Investment / Strategic Opportunity',
    'Software Project (Himnova Technologies)',
    'Training & Courses (Himnova Academy)',
    'Technical Consultation / Help',
    'Speaking / Mentorship',
    'Other',
];

const whatsappContact = aboutData.contact.find((item) => item.key === 'whatsapp');
const sendErrorMessage = 'Sorry, your message could not be sent. Please try again, or message me on WhatsApp.';

function Home() {
    const contactIconMap = {
        email: EmailRoundedIcon,
        phone: CallRoundedIcon,
        whatsapp: WhatsAppIcon,
        location: LocationOnRoundedIcon,
        linkedin: LinkedInIcon,
        github: GitHubIcon,
    };


    const [formData, setFormData] = useState({ // State for form data
        name: '',
        email: '',
        inquiryType: '',
        message: '',
    });
    const [feedback, setFeedback] = useState('');
    const [feedbackType, setFeedbackType] = useState('success');
    const [isSending, setIsSending] = useState(false);
    const [fieldErrors, setFieldErrors] = useState({
        name: '',
        email: '',
        inquiryType: '',
        message: '',
    });

    const handleChange = (e) => {  // Handle form input changes
        const { name, value } = e.target;
        setFormData({ ...formData, [name]: value });
        if (fieldErrors[name]) {
            setFieldErrors((prevErrors) => ({ ...prevErrors, [name]: '' }));
        }
    };

    const validateForm = () => {
        const errors = { name: '', email: '', inquiryType: '', message: '' };
        const name = formData.name.trim();
        const email = formData.email.trim();
        const inquiryType = formData.inquiryType.trim();
        const message = formData.message.trim();
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (name.length < 2) {
            errors.name = 'Name must be at least 2 characters.';
        }

        if (!emailPattern.test(email)) {
            errors.email = 'Enter a valid email address.';
        }

        if (!inquiryType) {
            errors.inquiryType = 'Please choose your inquiry type.';
        }

        if (message.length < 10) {
            errors.message = 'Message must be at least 10 characters.';
        }

        return errors;
    };

    const handleSubmit = async (e) => { // Handle form submission
        e.preventDefault();

        const errors = validateForm();
        const hasErrors = Object.values(errors).some((value) => Boolean(value));

        if (hasErrors) {
            setFieldErrors(errors);
            setFeedbackType('error');
            setFeedback('Please fix the highlighted fields and try again.');
            return;
        }

        if (!EMAILJS_SERVICE_ID || !EMAILJS_TEMPLATE_ID || !EMAILJS_ADMIN_TEMPLATE_ID || !EMAILJS_PUBLIC_KEY) {
            setFeedbackType('error');
            console.error('EmailJS is not configured: set the VITE_EMAILJS_* values.');
            setFeedback(sendErrorMessage);
            return;
        }

        try {
            setIsSending(true);
            setFieldErrors({ name: '', email: '', inquiryType: '', message: '' });
            const templateParams = {
                from_name: formData.name.trim(),
                from_email: formData.email.trim(),
                email: formData.email.trim(),
                reply_to: formData.email.trim(),
                inquiry_type: formData.inquiryType,
                message: formData.message.trim(),
                submitted_at: new Date().toLocaleString('en-GB', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kathmandu' }),
                portfolio_url: siteData.url,
                response_time: '10 hours',
            };

            const [confirmationResult, adminResult] = await Promise.allSettled([
                emailjs.send(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_TEMPLATE_ID,
                    templateParams,
                    EMAILJS_PUBLIC_KEY
                ),
                emailjs.send(
                    EMAILJS_SERVICE_ID,
                    EMAILJS_ADMIN_TEMPLATE_ID,
                    templateParams,
                    EMAILJS_PUBLIC_KEY
                ),
            ]);

            if (confirmationResult.status === 'rejected') {
                console.error('EmailJS confirmation email failed:', confirmationResult.reason);
            }

            // Only the admin email decides whether the message arrived.
            if (adminResult.status === 'rejected') {
                throw adminResult.reason;
            }

            setFeedbackType('success');
            setFeedback(
                confirmationResult.status === 'fulfilled'
                    ? 'Message sent! You will receive a confirmation email soon.'
                    : 'Message sent! I will get back to you soon.'
            );
            setFormData({ name: '', email: '', inquiryType: '', message: '' });
        } catch (error) {
            console.error('EmailJS send failed:', error);
            setFeedbackType('error');
            setFeedback(sendErrorMessage);
        } finally {
            setIsSending(false);
            setTimeout(() => {
                setFeedback('');
            }, 8000);
        }
    };


    return (
        <div className={styles.homeContainer}>
            <motion.section
                id="home"
                className={styles.home}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.4 }}
            >
                <div className={styles.intro}>
                    <motion.picture
                        initial={{ opacity: 0, x: -100 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.7, delay: 0.6, type: 'spring', stiffness: 80 }}
                    >
                        {profileImageAvif && <source srcSet={profileImageAvif} type="image/avif" />}
                        {profileImageWebp && <source srcSet={profileImageWebp} type="image/webp" />}
                        <img
                            src={profileImageFallback}
                            alt="Sushil Panthi, Founder of Himnova Technologies"
                            className={styles.profileImage}
                            width="3439"
                            height="4064"
                            loading="eager"
                            fetchPriority="high"
                            decoding="async"
                        />
                    </motion.picture>
                    <div className={styles.text}>
                        <motion.h1
                            className={styles.name}
                            initial={{ opacity: 0, y: -50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 0.8, type: 'spring', stiffness: 100 }}
                        >
                            Hi, I'm{' '}
                            {/* Keeps the full name in the heading while the animation types and deletes it */}
                            <span className={styles.srOnly}>Sushil Panthi</span>{' '}
                            <span aria-hidden="true">
                                <Suspense fallback="Sushil Panthi">
                                    <ReactTyped
                                        strings={['Sushil Panthi']}
                                        typeSpeed={100}
                                        backSpeed={50}
                                        startDelay={1000}
                                        backDelay={3500}
                                        loop={true}
                                        showCursor={false}
                                    />
                                </Suspense>
                            </span>
                        </motion.h1>

                        {/* Typing effect for "Full Stack Developer (MERN)" and "Power BI Developer" */}
                        <motion.p
                            className={styles.tagline}
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.7, delay: 1.0, type: 'spring', stiffness: 100 }}
                        >
                            <Suspense fallback="Full Stack Developer (MERN)">
                                <ReactTyped
                                    strings={heroData.roles}
                                    contentType="null"
                                    typeSpeed={62}
                                    backSpeed={28}
                                    startDelay={1000}
                                    backDelay={5200}
                                    smartBackspace={false}
                                    loop={true}
                                    showCursor={false}
                                />
                            </Suspense>
                            {' '}| Open for Collaboration & Business Proposals
                        </motion.p>
                        <motion.p
                            className={styles.overview}
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ duration: 0.7, delay: 1.2 }}
                        >
                            {heroData.overview}
                        </motion.p>
                    </div>
                </div>
            </motion.section>

            <motion.section
                id="about"
                className={styles.about}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className={styles.titleWithIcon}><PersonRoundedIcon /> About Me</span>
                </motion.h2>
                <motion.div
                    className={styles.content}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    {aboutData.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                    ))}

                    {/* Contact Details in About Section */}
                    <motion.div
                        className={styles.aboutContactDetails}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    >
                        <h3>Contact Information</h3>
                        <ul className={styles.contactList}>
                            {aboutData.contact.map((item) => {
                                const Icon = contactIconMap[item.key] || EmailRoundedIcon;
                                return (
                                    <li key={item.key} className={styles.contactListItem}>
                                        <strong><Icon fontSize="small" /> {item.label}:</strong>
                                        {item.href ? (
                                            <a href={item.href} target={item.key === 'email' || item.key === 'phone' ? undefined : '_blank'} rel={item.key === 'email' || item.key === 'phone' ? undefined : 'noopener noreferrer'}>{item.value}</a>
                                        ) : (
                                            <span>{item.value}</span>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </motion.div>
                </motion.div>
            </motion.section>

            <motion.section
                id="skills"
                className={styles.skills}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className={styles.titleWithIcon}><AutoAwesomeRoundedIcon /> Skills & Expertise</span>
                </motion.h2>
                <div className={styles.categorizedSkills}> {/* Container for categorized skills */}
                    {Object.entries(categorizedSkillsData).map(([category, skills], index) => (
                        <div key={index} className={styles.skillCategory}>
                            <h3 className={styles.skillCategoryTitle}>{category}</h3> {/* Category Title */}
                            <motion.div
                                className={styles.skillsGrid}
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.6, delay: 0.6, staggerChildren: 0.1 }}
                            >
                                <Suspense fallback={<p className={styles.cardLoading}>Loading skills...</p>}>
                                    {skills.map((skill, skillIndex) => (
                                        <SkillCard key={skillIndex} skill={skill} />
                                    ))}
                                </Suspense>
                            </motion.div>
                        </div>
                    ))}
                </div>
            </motion.section>

            <motion.section
                id="projects"
                className={styles.projects}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className={styles.titleWithIcon}><WorkRoundedIcon /> Projects</span>
                </motion.h2>
                <motion.div
                    className={styles.projectsGrid}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6, staggerChildren: 0.2 }}
                >
                    <Suspense fallback={<p className={styles.cardLoading}>Loading projects...</p>}>
                        {projectsData.map((project, index) => (
                            <ProjectCard key={index} project={project} />
                        ))}
                    </Suspense>
                </motion.div>
            </motion.section>

            <motion.section
                id="experience"
                className={styles.experience}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className={styles.titleWithIcon}><BusinessCenterRoundedIcon /> Experience</span>
                </motion.h2>
                <motion.div
                    className={styles.experienceList}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6, staggerChildren: 0.2 }}
                >
                    {experienceData.map((exp, index) => (
                        <ExperienceCard key={index} item={exp} styles={styles} />
                    ))}
                </motion.div>
            </motion.section>

            {/* Additional Experience Section */}
            <motion.section
                id="additional-experience" // Unique ID for navbar link
                className={`${styles.experience} ${styles.additionalExperience}`} // Reusing experience styles for consistency
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className={styles.titleWithIcon}><BusinessCenterRoundedIcon /> Additional Experience</span> {/* Section Title */}
                </motion.h2>
                <motion.div
                    className={styles.experienceList} // Reusing experienceList styles
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6, staggerChildren: 0.2 }}
                >
                    {additionalExperienceData.map((exp, index) => (
                        <ExperienceCard key={index} item={exp} styles={styles} />
                    ))}
                </motion.div>
            </motion.section>

            {/* Education Section */}
            <motion.section
                id="education"
                className={styles.education}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className={styles.titleWithIcon}><SchoolRoundedIcon /> Education</span>
                </motion.h2>
                <motion.div
                    className={styles.educationList}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6, staggerChildren: 0.2 }}
                >
                    <Suspense fallback={<p className={styles.cardLoading}>Loading education...</p>}>
                        {educationData.map((edu, index) => (
                            <EducationCard key={index} education={edu} />
                        ))}
                    </Suspense>
                </motion.div>
            </motion.section>


            {/* Achievements & Extracurricular Activities Section */}
            <motion.section
                id="achievements" // Unique ID for navbar link
                className={styles.experience} // Reusing experience styles for consistency
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className={styles.titleWithIcon}><WorkspacePremiumRoundedIcon /> Achievements & Extracurricular Activities</span> {/* Section Title */}
                </motion.h2>
                <motion.div
                    className={styles.experienceList} // Reusing experienceList styles
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6, staggerChildren: 0.2 }}
                >
                    {achievementsData.map((achievement, index) => (
                        <ExperienceCard key={index} item={achievement} styles={styles} />
                    ))}
                </motion.div>
            </motion.section>

            {/* Courses Section */}
            <motion.section
                id="courses" // Unique ID for navbar link
                className={styles.courses}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className={styles.titleWithIcon}><MenuBookRoundedIcon /> Courses</span> {/* Section Title */}
                </motion.h2>
                <motion.div
                    className={styles.courseList}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6, staggerChildren: 0.2 }}
                >
                    <Suspense fallback={<p className={styles.cardLoading}>Loading courses...</p>}>
                        {coursesData.map((course, index) => (
                            <CourseCard key={index} course={course} />
                        ))}
                    </Suspense>
                </motion.div>
            </motion.section>


            {/* Research Paper Sections */}
            <motion.section
                id="Papers"
                className={styles.experience}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className={styles.titleWithIcon}><ScienceRoundedIcon /> Research Papers</span>
                </motion.h2>
                <motion.div
                    className={styles.PaperList}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6, staggerChildren: 0.2 }}
                >
                    {researchpapersData.map((papers, index) => (
                        <ResearchPaperCard key={index} paper={papers} styles={styles} />
                    ))}
                </motion.div>
            </motion.section>


            <motion.section
                id="copyright"
                className={styles.experience}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className={styles.titleWithIcon}><CopyrightRoundedIcon /> Copyright</span>
                </motion.h2>
                <motion.div
                    className={styles.experienceList}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6, staggerChildren: 0.2 }}
                >
                    {copyrightsData.map((item) => (
                        <ExperienceCard key={item.title} item={item} styles={styles} />
                    ))}
                </motion.div>
            </motion.section>

            <motion.section
                id="faq"
                className={styles.experience}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className={styles.titleWithIcon}><HelpOutlineRoundedIcon /> FAQ</span>
                </motion.h2>
                <div className={styles.experienceList}>
                    {faqData.map(({ question, answer }) => (
                        <div key={question} className={styles.experienceItem}>
                            <h3 className={styles.jobTitle}>{question}</h3>
                            <p className={styles.faqAnswer}>{answer}</p>
                        </div>
                    ))}
                </div>
            </motion.section>

            <motion.section
                id="contact"
                className={styles.contact}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.8, delay: 0.2 }}
            >
                <motion.h2
                    className={styles.sectionTitle}
                    initial={{ opacity: 0, y: -30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.4 }}
                >
                    <span className={styles.titleWithIcon}><AlternateEmailRoundedIcon /> Contact Me</span>
                </motion.h2>
                <motion.div
                    className={styles.contactInfo}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.6 }}
                >
                    <div className={styles.contactIntentPanel}>
                        <div className={styles.contactIntentHeader}>
                            <h3>What do you need?</h3>
                            <p>Select the closest option so I can respond with the right context from the start.</p>
                        </div>
                        <div className={styles.contactHighlights}>
                            <span className={styles.contactChip}>Business proposal</span>
                            <span className={styles.contactChip}>Collaborate</span>
                            <span className={styles.contactChip}>Start a project</span>
                            <span className={styles.contactChip}>Need help</span>
                            <span className={styles.contactChip}>Discuss an opportunity</span>
                        </div>
                    </div>

                    <p className={styles.contactText}>
                        Whether you have a business proposal, a partnership or investment idea, a software project for Himnova Technologies, a training need for Himnova Academy, or want to collaborate, you can reach me directly here. Share your goal clearly and I will respond with the best next step.
                    </p>

                    {whatsappContact && (
                        <a
                            href={whatsappContact.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.whatsappButton}
                        >
                            <WhatsAppIcon fontSize="small" /> Chat on WhatsApp
                        </a>
                    )}

                    {/* Contact Form */}
                    <motion.form
                        onSubmit={handleSubmit}
                        className={styles.contactForm}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.8 }}
                    >
                        <div className={styles.formGroup}>
                            <label htmlFor="name" className={styles.formLabel}>Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                className={styles.formInput}
                                value={formData.name}
                                onChange={handleChange}
                                aria-invalid={Boolean(fieldErrors.name)}
                                required
                            />
                            {fieldErrors.name && <p className={styles.fieldError}>{fieldErrors.name}</p>}
                        </div>
                        <div className={styles.formGroup}>
                            <label htmlFor="email" className={styles.formLabel}>Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                className={styles.formInput}
                                value={formData.email}
                                onChange={handleChange}
                                aria-invalid={Boolean(fieldErrors.email)}
                                required
                            />
                            {fieldErrors.email && <p className={styles.fieldError}>{fieldErrors.email}</p>}
                        </div>
                        <div className={styles.formGroup}>
                            <label htmlFor="inquiryType" className={styles.formLabel}>What are you reaching out for?</label>
                            <p className={styles.formHint}>This helps me tailor my reply faster.</p>
                            <div className={styles.formSelectWrap}>
                                <select
                                    id="inquiryType"
                                    name="inquiryType"
                                    className={styles.formSelect}
                                    value={formData.inquiryType}
                                    onChange={handleChange}
                                    aria-invalid={Boolean(fieldErrors.inquiryType)}
                                    required
                                >
                                    <option value="">Select one option</option>
                                    {inquiryOptions.map((option) => (
                                        <option key={option} value={option}>{option}</option>
                                    ))}
                                </select>
                            </div>
                            {fieldErrors.inquiryType && <p className={styles.fieldError}>{fieldErrors.inquiryType}</p>}
                        </div>
                        <div className={styles.formGroup}>
                            <label htmlFor="message" className={styles.formLabel}>Message</label>
                            <textarea
                                id="message"
                                name="message"
                                rows="5"
                                className={styles.formTextarea}
                                value={formData.message}
                                onChange={handleChange}
                                aria-invalid={Boolean(fieldErrors.message)}
                                required
                            />
                            {fieldErrors.message && <p className={styles.fieldError}>{fieldErrors.message}</p>}
                        </div>
                        <motion.button
                            type="submit"
                            className={styles.submitButton}
                            disabled={isSending}
                            whileHover={!isSending ? { scale: 1.05 } : undefined}
                            whileTap={!isSending ? { scale: 0.95 } : undefined}
                            transition={{ duration: 0.3 }}
                        >
                            {isSending ? 'Sending...' : 'Get Connected'}
                        </motion.button>
                    </motion.form>
                    {feedback && (
                        <motion.div
                            className={`${styles.feedbackMessage} ${feedbackType === 'error' ? styles.feedbackError : styles.feedbackSuccess}`}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: 20 }}
                            transition={{ duration: 0.5 }}
                        >
                            <p>{feedback}</p>
                        </motion.div>
                    )}
                </motion.div>
            </motion.section>
        </div>
    );
}

export default Home;