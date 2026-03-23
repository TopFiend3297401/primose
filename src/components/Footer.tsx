import { Link } from "react-router-dom";

const Footer = () => (
  <footer className="bg-card border-t border-border py-16">
    <div className="container mx-auto px-6">
      <div className="grid md:grid-cols-3 gap-12">
        <div>
          <h3 className="text-xl font-semibold mb-4 text-foreground">Primrose & Heath</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">
            Seasonal supper clubs, locally sourced recipes, and holiday chalet meals across Cornwall & Devon.
          </p>
        </div>
        <div>
          <h4 className="font-serif text-base font-semibold mb-4 text-foreground">Explore</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/supper-clubs" className="hover:text-accent transition-colors">Supper Clubs</Link></li>
            <li><Link to="/blog" className="hover:text-accent transition-colors">The Seasonal Blog</Link></li>
            <li><Link to="/chalet-meals" className="hover:text-accent transition-colors">Chalet Meals</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif text-base font-semibold mb-4 text-foreground">Get in Touch</h4>
          <p className="text-sm text-muted-foreground leading-relaxed">
            hello@primroseandheathco.uk<br />
            Cornwall & Devon
          </p>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-border text-center text-xs text-muted-foreground">
        © {new Date().getFullYear()} Primrose & Heath. All rights reserved.
      </div>
    </div>
  </footer>
);

export default Footer;
