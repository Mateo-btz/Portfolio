import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faFirefoxBrowser } from '@fortawesome/free-brands-svg-icons';
import Quizz from './images/QuizzScreen.jpg';
import Ruche from './images/laruche.jpg';
import TicTacToe from './images/TicTacToeScreen.jpg';
import Rene from './images/rene.png';

// L'ancienne capture "vulkan.jpg" n'a jamais été commitée : le projet Vulkan
// affiche une icône Firefox à la place tant qu'aucune image n'est fournie.
const PROJECTS = [
  {
    title: 'Quiz The Last of Us',
    href: 'http://the-last-of-us-quizz.fr/',
    image: Quizz,
    description: 'Un quiz pour tous les amoureux du jeu. Fait avec ReactJS.',
  },
  {
    title: 'La Ruche friperie',
    href: 'https://laruche-friperie.matibalt.fr/',
    image: Ruche,
    description: 'Le site web de la friperie La Ruche. Fait avec Symfony.',
  },
  {
    title: 'Tic Tac Toe',
    href: 'https://jeu-du-morpion.matibalt.fr/',
    image: TicTacToe,
    description: "Un morpion pour 2 joueurs en JavaScript. C'est mon tout premier projet.",
  },
  {
    title: 'Vulkan',
    href: 'https://addons.mozilla.org/addon/vulkan_theme/',
    icon: faFirefoxBrowser,
    description: 'Un thème coloré et jovial pour Mozilla Firefox.',
  },
  {
    title: 'La boîte à René',
    href: 'https://play.google.com/store/apps/details?id=app.mallevillebox.app',
    image: Rene,
    description: 'Une soundbox des meilleures punchlines du regretté René. Faite avec React Native.',
  },
];

function Portfolio() {
  return (
    <section>
      <h2 className="page-title">Mon portfolio</h2>

      <ul className="projects">
        {PROJECTS.map(({ title, href, image, icon, description }) => (
          <li key={title}>
            <a href={href} target="_blank" rel="noreferrer" className="project">
              <div className="project__media">
                {image ? (
                  <img src={image} alt={`Aperçu du projet ${title}`} loading="lazy" />
                ) : (
                  <FontAwesomeIcon icon={icon} className="project__icon" />
                )}
              </div>
              <div className="project__body">
                <h3 className="project__title">{title}</h3>
                <p>{description}</p>
              </div>
            </a>
          </li>
        ))}
      </ul>

      <p className="projects__footer">
        Codes disponibles sur mon{' '}
        <a href="https://github.com/Mateo-BTZ" target="_blank" rel="noreferrer" className="accent">GitHub</a>
      </p>
    </section>
  );
}

export default Portfolio;
