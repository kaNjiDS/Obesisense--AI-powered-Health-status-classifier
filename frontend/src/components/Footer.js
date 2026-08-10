import React from 'react';
import { Link } from 'react-router-dom';
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa';
import logo from '../assets/logo.png';

function Footer() {
  return (
    <footer className="bg-slate-900 text-slate-300">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <img src={logo} alt="ObesiSense" className="h-10 w-10 object-contain" />
              <span className="text-lg font-bold text-white">
                Obesi<span className="text-teal-400">Sense</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed">
              Smarter insights for a healthier you. AI-powered obesity level prediction with personalized guidance.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-base">Quick Links</h4>
            <ul className="space-y-2.5 text-[15px]">
              <li><Link to="/" className="hover:text-teal-400 transition-colors">Home</Link></li>
              <li><Link to="/predict" className="hover:text-teal-400 transition-colors">Predict</Link></li>
              <li><Link to="/tips" className="hover:text-teal-400 transition-colors">Health Tips</Link></li>
              <li><Link to="/monitor" className="hover:text-teal-400 transition-colors">Monitor</Link></li>
              <li><Link to="/about" className="hover:text-teal-400 transition-colors">About Us</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-base">Resources</h4>
            <ul className="space-y-2.5 text-[15px]">
              <li>
                <a
                  href="https://archive.ics.uci.edu/dataset/544/estimation+of+obesity+levels+based+on+eating+habits+and+physical+condition"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-teal-400 transition-colors"
                >
                  UCI Dataset
                </a>
              </li>
              
              
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4 text-base">Connect</h4>
            <div className="flex gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 transition-colors"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 transition-colors"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:hello@obesisense.app"
                className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center hover:bg-teal-600 transition-colors"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} ObesiSense. All rights reserved.</p>
        
        </div>
      </div>
    </footer>
  );
}

export default Footer;