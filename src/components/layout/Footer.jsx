import { profile } from "../../data/profile.js";
import SocialLinks from "../common/SocialLinks.jsx";

function Footer() {
  return (
    <footer className="site-footer">
      <p>
        © {new Date().getFullYear()} {profile.name}. Frontend Web Developer.
      </p>
      <div className="mt-6">
        <SocialLinks links={profile.socialLinks} compact />
      </div>
    </footer>
  );
}

export default Footer;
