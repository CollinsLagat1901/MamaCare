import { Logo } from '@/components/logo';

export function LandingFooter() {
  return (
    <footer className="container py-8">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
        <div>
          <h3 className="font-bold text-lg">About</h3>
          <ul>
            <li className="text-muted-foreground hover:text-primary transition-colors">
              <a href="#">Company</a>
            </li>
            <li className="text-muted-foreground hover:text-primary transition-colors">
              <a href="#">Contact</a>
            </li>
            <li className="text-muted-foreground hover:text-primary transition-colors">
              <a href="#">Partners</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg">Legal</h3>
          <ul>
            <li className="text-muted-foreground hover:text-primary transition-colors">
              <a href="#">Privacy Policy</a>
            </li>
            <li className="text-muted-foreground hover:text-primary transition-colors">
              <a href="#">Terms of Service</a>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="font-bold text-lg">Socials</h3>
          <ul>
            <li className="text-muted-foreground hover:text-primary transition-colors">
              <a href="#">Facebook</a>
            </li>
            <li className="text-muted-foreground hover:text-primary transition-colors">
              <a href="#">Twitter</a>
            </li>
            <li className="text-muted-foreground hover:text-primary transition-colors">
              <a href="#">Instagram</a>
            </li>
          </ul>
        </div>
        <div>
          <Logo />
          <p className="text-sm text-muted-foreground mt-2">
            &copy; 2024 Mama Care. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
