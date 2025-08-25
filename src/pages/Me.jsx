import { useRef } from "react";
import "./About.css";

export default function Me() {
  const audioRef = useRef(null);

  const playMusic = () => {
    if (audioRef.current) audioRef.current.play();
  };

  return (
    <div className="bg-lucu">
      <div className="container">
        <div className="profile-wrapper">
          <div className="profile-text">
            <h1>About Princess 𐙚⋆.˚</h1>

            <div className="profile-opening">
              <p>
                Helloww! Just a tiny peek into who I am
              </p>
            </div>

            <audio ref={audioRef} loop>
              <source src="/lagu.mp3" type="audio/mpeg" />
            </audio>

            <p><strong>Name:</strong> Queensha Lovely Kristiandi</p>
            <p><strong>Short Version:</strong> Lovely</p>
            <p><strong>Currently Surviving In:</strong> XI RPL C</p>
            <p><strong>My Spawn Date:</strong> 08 Mei 2009</p>

            <p><strong>My Happy Distractions:</strong></p>
            <ul>
              <li>Main Games</li>
              <li>Nonton Film</li>
              <li>Eksperimen Masak</li>
            </ul>

            <p><strong>Certified lovely Things:</strong></p>
            <ul>
              <li>KinderJoyy</li>
              <li>Susu Kedelai</li>
              <li>Mac n cheese</li>
              <li>Mie Instan</li>
              <li>Donat</li>
            </ul>

            <p><strong>The Eww Sections:</strong></p>
            <ul>
              <li>Bawang</li>
              <li>Selai nanas</li>
              <li>Apapun yang berbau gore</li>
            </ul>

            <div className="profile-motto">
              <p>
                "Wearing the most basic fit, cause having no ex in this generation is the real fit."
              </p>
            </div>

            <a
              className="instagram-btn"
              href="https://www.instagram.com/queenssly_"
              target="_blank"
              rel="noreferrer"
            >
              <i className="fab fa-instagram"></i> Instagram Princess
            </a>
          </div>

          <div className="profile-photo">
            <img
              src="/str.png"
              alt="Foto Lovely"
              className="straw-cursor"
              onClick={playMusic}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
