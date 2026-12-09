import ProfilePic from './images/moi.jpg';

function AboutMe() {
  return (
    <section className="about-me">
      <h2 className="page-title">À propos</h2>
      <img src={ProfilePic} alt="Portrait de Matéo Balthazard" className="profile-pic" width="150" height="150" />

      <div className="about-me__text">
        <p>
          Développeur <span className="accent">front-end</span> junior de 24 ans, je suis en quête d'un nouveau challenge.
        </p>
        <p>
          Après un titre professionnel avec <span className="accent">Simplon Roanne</span> et une Licence Professionnelle à
          l'<span className="accent">IUT Le-Puy-en-Velay</span> en alternance, je suis prêt à passer à l'étape supérieure.
        </p>
        <p>
          Pendant mon parcours, j'ai pu participer à la création du site vitrine d'<span className="accent">Unipile</span>.{' '}
          <a href="https://www.unipile.com/" target="_blank" rel="noreferrer">(cliquez ici pour voir)</a>
        </p>
        <p>
          J'ai également eu la chance de pratiquer mon alternance avec l'agence web{' '}
          <a href="https://www.uplight.fr/" target="_blank" rel="noreferrer" className="accent">Uplight</a>.
          C'est là que j'ai pu travailler pour de nombreux clients et acquérir le plus de compétences.
        </p>
        <p>
          Aujourd'hui, je recherche une entreprise qui serait prête à miser sur un profil comme le mien.
          <span className="accent"> Pourquoi pas vous ?</span>
        </p>
      </div>

      <a href="/CV.pdf" target="_blank" rel="noreferrer" className="button">Télécharger mon CV</a>
    </section>
  );
}

export default AboutMe;
