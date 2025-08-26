import { motion } from "framer-motion";

const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: {opacity: 1, y: 0 },
    transition: {duration: 0.6 },
};

const staggerContainer = {
    animate: {
        transform: {
            staggerChildren: 0.1,
        },
    },
};

export const  Projects = () => {
    return (<motion.section id="projects" className="projects" initial={{opacity: 0}} whileInView={{opacity: 1}} viewport={{once: true}} transition={{duration: 0.6}}>
        <motion.h2 variants={fadeInUp} initial="initial" whileInView="animate" viewport={{once: true}}>
            My Projects 
            </motion.h2>
            <motion.div className="project-grid" variants={staggerContainer} initial="initial" whileInView="animate" viewport={{once: true}}>
                
                <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10, transition: { duration: 0.2 }}}>
                    <motion.div className="project-image" style={{backgroundImage: "url('/projects/ToDoList.png')"}} whileHover={{ scale: 1.05, transition: { duration: 0.2 }}}/>
                        <h3> To-Do List App </h3>
                        <p>
                            A to-do list application built with ReactJS is a web-based tool designed to help users manage tasks and improve productivity. 
                            It leverages React's component-based architecture and state management capabilities to provide a dynamic and interactive user experience.
                        </p>
                        <div className="project-tech">
                            <span>ReactJS</span>
                            <span>TailwindCSS</span>
                        </div>
                    
                </motion.div> 

                <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10, transition: { duration: 0.2 }}}>
                    <motion.div className="project-image" style={{backgroundImage: "url('/projects/passwordManager.png')"}} whileHover={{ scale: 1.05}} transition={{ duration: 0.2 }}/>
                        <h3> Password Manager </h3>
                        <p>
                            A password manager built using React provides a secure and user-friendly application for storing and managing digital credentials. 
                            The frontend is developed with React, leveraging its component-based architecture for a modular and efficient user interface.
                        </p>
                        <div className="project-tech">
                            <span>ReactJS</span>
                            <span>TailwindCSS</span>
                        </div>
                    
                </motion.div>

                <motion.div className="project-card" variants={fadeInUp} whileHover={{ y: -10, transition: { duration: 0.2 }}}>
                    <motion.div className="project-image" style={{backgroundImage: "url('/projects/NetflixClone.png')"}} whileHover={{ scale: 1.05}} transition={{ duration: 0.2 }} />
                        <h3> Netflix Clone </h3>
                        <p>
                            A Netflix clone built using React typically involves replicating key features and the user interface of the popular streaming platform. 
                            The core of such a project lies in leveraging React's component-based architecture to create a dynamic and responsive front-end experience.
                        </p>
                        <div className="project-tech">
                            <span>ReactJS</span>
                            <span>TailwindCSS</span>
                        </div>
                    
                </motion.div>
            </motion.div>
            
    </motion.section>
    );
};