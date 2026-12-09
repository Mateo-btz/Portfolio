import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faBootstrap,
  faCss3,
  faGitAlt,
  faGulp,
  faHtml5,
  faJs,
  faNpm,
  faPhp,
  faReact,
  faSymfony,
  faWordpress,
} from '@fortawesome/free-brands-svg-icons';

const SKILLS = [
  { label: 'HTML5', icon: faHtml5 },
  { label: 'CSS3', icon: faCss3 },
  { label: 'JavaScript', icon: faJs },
  { label: 'ReactJS', icon: faReact },
  { label: 'PHP', icon: faPhp },
  { label: 'Symfony', icon: faSymfony },
  { label: 'WordPress', icon: faWordpress },
  { label: 'Bootstrap', icon: faBootstrap },
  { label: 'Git', icon: faGitAlt },
  { label: 'npm', icon: faNpm },
  { label: 'Gulp', icon: faGulp },
];

function About() {
  return (
    <section>
      <h2 className="page-title">Mes compétences</h2>
      <ul className="skills">
        {SKILLS.map(({ label, icon }) => (
          <li key={label} className="skill">
            <FontAwesomeIcon icon={icon} className="skill__icon" />
            <span className="skill__label">{label}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default About;
