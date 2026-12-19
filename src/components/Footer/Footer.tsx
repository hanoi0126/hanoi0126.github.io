import { useContent } from '../../contexts/ContentContext';
import ExternalLink from '../ExternalLink';
import './Footer.css';

export default function Footer() {
  const { profile } = useContent();
  return (
    <footer className="wrap">
      <span>© {new Date().getFullYear()} {profile.name}</span>
      <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
    </footer>
  );
}
