import { skillCategories } from "@/data/tech";
import { 
    FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaPhp, FaFigma, 
    FaGitAlt, FaGithub, FaLinux, FaNetworkWired, FaCloud, FaRocket, FaLayerGroup 
} from "react-icons/fa";
import { 
    SiNextdotjs, SiJavascript, SiTypescript, SiTailwindcss, SiExpress, SiDjango, 
    SiPostgresql, SiMysql, SiMongodb, SiPrisma 
} from "react-icons/si";
import { MdOutlineDesignServices } from "react-icons/md";
import { CgWebsite } from "react-icons/cg";
import { JSX } from "react";

const iconMap: Record<string, JSX.Element> = {
    "React": <FaReact color="#61DAFB" />,
    "Next.js": <SiNextdotjs />,
    "JavaScript": <SiJavascript color="#F7DF1E" />,
    "TypeScript": <SiTypescript color="#3178C6" />,
    "HTML": <FaHtml5 color="#E34F26" />,
    "CSS": <FaCss3Alt color="#1572B6" />,
    "Tailwind CSS": <SiTailwindcss color="#06B6D4" />,
    "Node.js": <FaNodeJs color="#339933" />,
    "Express.js": <SiExpress />,
    "PHP": <FaPhp color="#777BB4" />,
    "Django": <SiDjango color="#44B78B" />,
    "PostgreSQL": <SiPostgresql color="#4169E1" />,
    "MySQL/MariaDB": <SiMysql color="#4479A1" />,
    "MongoDB": <SiMongodb color="#47A248" />,
    "Prisma": <SiPrisma />,
    "Figma": <FaFigma color="#F24E1E" />,
    "UI/UX Design": <MdOutlineDesignServices color="#FF007F" />,
    "Prototyping": <CgWebsite color="#8A2BE2" />,
    "Design Systems": <FaLayerGroup color="#FF8C00" />,
    "Git": <FaGitAlt color="#F05032" />,
    "GitHub": <FaGithub />,
    "Linux": <FaLinux color="#FCC624" />,
    "Networking": <FaNetworkWired color="#708090" />,
    "Cloud": <FaCloud color="#00BFFF" />,
    "Deployment": <FaRocket color="#FF4500" />
};

export function Tech() {
    return (
        <div id="tech" className="section-tech-stack flat-spacing">
            <div className="sect-tag text-caption fw-medium effectFade fadeUp no-div">
                <i className="icon icon-tech-stack" />
                Skills
            </div>
            <h4 className="s-title letter-space--2 text-black-72 split-text effect-blur-fade">
                The tools and technologies{" "}
                <br className="d-none d-sm-block" /> I use to build and ship products
            </h4>
            <div className="skill-categories">
                {skillCategories.map((cat) => (
                    <div className="skill-category" key={cat.name}>
                        <h5 className="skill-category__name letter-space--2 text-black-72">
                            {cat.name}
                        </h5>
                        <div className="skill-category__tags">
                            {cat.skills.map((skill) => (
                                <span
                                    key={skill}
                                    className="skill-tag text-body-3 fw-medium text-black-72 d-inline-flex align-items-center gap-2"
                                >
                                    {iconMap[skill]}
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
