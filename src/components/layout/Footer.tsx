import { Container } from './Container';
import { Facebook, Twitter, Instagram, Linkedin, Heart } from 'lucide-react';
import logoImage from '../../assets/logo.png';

export const Footer = () => {
    return (
        <footer className="bg-gray-50 pt-16 pb-8 border-t border-gray-100">
            <Container>
                <div className="grid md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <a href="#" className="inline-block mb-4">
                            <img src={logoImage} alt="Always Care" className="h-10 w-auto" />
                        </a>
                        <p className="text-text-light text-sm leading-relaxed">
                            Restoring hope and happiness to animals in need since 2010.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold text-text mb-4">Quick Links</h4>
                        <ul className="space-y-2 text-sm text-text-light">
                            <li><a href="#" className="hover:text-primary transition-colors">About Us</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Adopt</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Volunteer</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Donate</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-text mb-4">Contact</h4>
                        <ul className="space-y-2 text-sm text-text-light">
                            <li>hello@alwayscare.org</li>
                            <li>+1 (555) 123-4567</li>
                            <li>123 Rescue Lane, <br />Cityville, ST 12345</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-text mb-4">Follow Us</h4>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-text-light hover:text-primary hover:shadow-md transition-all">
                                <Facebook size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-text-light hover:text-primary hover:shadow-md transition-all">
                                <Twitter size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-text-light hover:text-primary hover:shadow-md transition-all">
                                <Instagram size={18} />
                            </a>
                            <a href="#" className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-text-light hover:text-primary hover:shadow-md transition-all">
                                <Linkedin size={18} />
                            </a>
                        </div>
                    </div>
                </div>

                <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-text-light">
                    <p>&copy; {new Date().getFullYear()} Always Care Project. All rights reserved.</p>
                    <p className="flex items-center gap-1">
                        Made with <Heart size={12} className="fill-red-500 text-red-500" /> for animals everywhere.
                    </p>
                </div>
            </Container>
        </footer>
    );
};
