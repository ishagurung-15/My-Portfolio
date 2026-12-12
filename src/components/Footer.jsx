
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGithub,
  faWhatsapp,
} from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

function Footer() {
  return (
   <footer className="fixed bottom-2 left-1/2 z-20 flex w-max max-w-[calc(100vw-2rem)] -translate-x-1/2 flex-col items-center px-4 text-white sm:bottom-3">

  <div className="mb-5 flex items-center justify-center gap-6">
  <a
    href="https://github.com/ishagurung-15"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="GitHub"
    className="text-3xl text-white/70 transition-transform duration-300 hover:-translate-y-1 hover:text-white"
  >
    <FontAwesomeIcon icon={faGithub} />
  </a>


</div>

       <p className="m-0 text-center text-sm tracking-[0.18em] text-white/80 sm:text-base">
  © 2026 Isha Gurung — All Rights Reserved
</p>
    </footer>
  );
}

export default Footer;