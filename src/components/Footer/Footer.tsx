import { useContent } from '../../contexts/ContentContext';
import './Footer.css';

export default function Footer() {
  const { profile } = useContent();
  return <footer className="wrap">© {new Date().getFullYear()} {profile.name}</footer>;
}
