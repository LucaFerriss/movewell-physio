import { useState } from "react";
import "./App.css";

function App() {
  const [confirmation, setConfirmation] = useState(false);

  function confirmerReservation(event) {
    event.preventDefault();
    setConfirmation(true);
  }

  return (
    <div>
      <nav className="navbar">
        <h2>MoveWell Physio</h2>
        <div>
          <a href="#accueil">Accueil</a>
          <a href="#services">Services</a>
          <a href="#prix">Prix</a>
          <a href="#reservation">Réservation</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section id="accueil" className="hero">
        <div>
          <h1>Réservez une séance de physiothérapie rapidement</h1>
          <p>
            Traitement des blessures sportives, douleurs au dos et réadaptation
            personnalisée. Notre clinique aide les clients à retrouver leur
            mobilité et à bouger avec confiance.
          </p>
          <a className="button" href="#reservation">Réserver maintenant</a>
        </div>
      </section>

      <section id="services" className="section">
        <h2>Nos services</h2>
        <div className="cards">
          <div className="card">
            <h3>Évaluation du genou</h3>
            <p>Pour les douleurs après le sport ou l’activité physique.</p>
          </div>

          <div className="card">
            <h3>Réadaptation sportive</h3>
            <p>Pour reprendre l’entraînement de façon sécuritaire.</p>
          </div>

          <div className="card">
            <h3>Traitement douleur au dos</h3>
            <p>Pour améliorer la posture et réduire les douleurs.</p>
          </div>

          <div className="card">
            <h3>Massage thérapeutique</h3>
            <p>Pour diminuer les tensions musculaires.</p>
          </div>
        </div>
      </section>

      <section id="prix" className="section light">
        <h2>Services et prix</h2>
        <ul className="price-list">
          <li>Évaluation initiale — 90 $</li>
          <li>Traitement douleur au dos — 85 $</li>
          <li>Réadaptation sportive — 85 $</li>
          <li>Massage thérapeutique — 80 $</li>
        </ul>
      </section>

      <section id="reservation" className="section">
        <h2>Réserver un rendez-vous</h2>

        {!confirmation ? (
          <form className="form" onSubmit={confirmerReservation}>
            <label>Nom complet</label>
            <input type="text" placeholder="Emma Chen" required />

            <label>Courriel</label>
            <input type="email" placeholder="emma@email.com" required />

            <label>Téléphone</label>
            <input type="text" placeholder="613-555-0124" required />

            <label>Service choisi</label>
            <select required>
              <option>Évaluation du genou</option>
              <option>Traitement douleur au dos</option>
              <option>Réadaptation sportive</option>
              <option>Massage thérapeutique</option>
            </select>

            <label>Date</label>
            <input type="date" required />

            <label>Heure</label>
            <input type="time" required />

            <button type="submit">Confirmer la réservation</button>
          </form>
        ) : (
          <div className="confirmation">
            <h3>✓ Rendez-vous confirmé</h3>
            <p>Votre réservation a été enregistrée avec succès.</p>
            <p>Un courriel de confirmation sera envoyé avec les détails.</p>
            <button onClick={() => setConfirmation(false)}>
              Faire une autre réservation
            </button>
          </div>
        )}
      </section>

      <section id="contact" className="section light">
        <h2>Contact et heures d’ouverture</h2>
        <p><strong>Téléphone :</strong> 613-555-0198</p>
        <p><strong>Courriel :</strong> contact@movewellphysio.ca</p>
        <p><strong>Adresse :</strong> 120 rue Santé, Ottawa, ON</p>
        <p><strong>Heures :</strong> Lundi au vendredi, 8 h 00 à 18 h 00</p>
      </section>

      <footer>
        Conçu par Luca Ferriss
      </footer>
    </div>
  );
}

export default App;