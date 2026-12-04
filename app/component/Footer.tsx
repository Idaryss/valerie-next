import React from "react";
import { AUTHOR_NAME } from "../constant";

const SocialIcon: React.FC<{ href: string; label: string; path: string }> = ({
  href,
  label,
  path,
}) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    aria-label={label}
    className="text-stone-400 hover:text-accent transition-colors duration-300"
  >
    <svg
      className="w-6 h-6"
      fill="currentColor"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <path d={path} />
    </svg>
  </a>
);

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t border-stone-200">
      <div className="container mx-auto py-10 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-4 text-center">
          <p className="font-serif text-xl font-bold text-gray-900">
            {AUTHOR_NAME}
          </p>
          <p className="text-gray-500 text-sm">
            Romans contemporains &amp; comédies romantiques — La Réunion
          </p>
          <div className="flex space-x-6">
            <SocialIcon
              href="https://www.instagram.com/valeriefrancoisoff"
              label="Instagram"
              path="M12,2.163c3.204,0,3.584,0.012,4.85,0.07c3.252,0.148,4.771,1.691,4.919,4.919c0.058,1.265,0.069,1.645,0.069,4.85s-0.012,3.584-0.07,4.85c-0.148,3.227-1.669,4.771-4.919,4.919c-1.266,0.058-1.644,0.07-4.85,0.07s-3.584-0.012-4.85-0.07c-3.264-0.149-4.771-1.699-4.919-4.92c-0.058-1.265-0.07-1.644-0.07-4.85s0.012-3.584,0.07-4.85C2.283,3.854,3.726,2.309,6.98,2.163C8.246,2.105,8.623,2.093,12,2.093M12,0C8.741,0,8.333,0.014,7.053,0.072C2.695,0.272,0.273,2.69,0.073,7.052C0.014,8.333,0,8.741,0,12s0.014,3.667,0.072,4.947c0.2,4.358,2.618,6.78,6.98,6.98C8.333,23.986,8.741,24,12,24s3.667-0.014,4.947-0.072c4.358-0.2,6.78-2.618,6.98-6.98C23.986,15.667,24,15.259,24,12s-0.014-3.667-0.072-4.947c-0.2-4.358-2.618-6.78-6.98-6.98C15.667,0.014,15.259,0,12,0L12,0Z M12,5.838c-3.403,0-6.162,2.759-6.162,6.162s2.759,6.162,6.162,6.162s6.162-2.759,6.162-6.162S15.403,5.838,12,5.838z M12,16c-2.209,0-4-1.791-4-4s1.791-4,4-4s4,1.791,4,4S14.209,16,12,16z M18.402,4.158c-1.026,0-1.858,0.832-1.858,1.858s0.832,1.858,1.858,1.858s1.858-0.832,1.858-1.858S19.428,4.158,18.402,4.158z"
            />
            <SocialIcon
              href="https://www.facebook.com/ValerieFrancoisOfficiel"
              label="Facebook"
              path="M22.675 0h-21.35C.597 0 0 .598 0 1.333v21.333C0 23.403.597 24 1.325 24h11.495v-9.294H9.692v-3.622h3.128V8.413c0-3.1 1.894-4.788 4.66-4.788 1.325 0 2.463.099 2.794.143v3.24l-1.918.001c-1.504 0-1.796.716-1.796 1.764v2.313h3.588l-.467 3.622h-3.121V24h6.116C23.403 24 24 23.403 24 22.667V1.333C24 .598 23.403 0 22.675 0z"
            />
            <SocialIcon
              href="https://www.tiktok.com/@valerie.francoisauteure"
              label="TikTok"
              path="M12.001 2c1.084 0 2.144.21 3.13.62.907.376 1.72.923 2.414 1.61a7.84 7.84 0 0 0 1.62 1.225c.57.317 1.196.528 1.846.62v3.229c-1.328-.046-2.625-.422-3.749-1.094v7.906c0 1.707-.615 3.25-1.752 4.4-1.138 1.15-2.678 1.729-4.417 1.604a6.11 6.11 0 0 1-4.292-2.082A6.135 6.135 0 0 1 6 16.002c0-3.315 2.686-6.001 6.001-6.001.218 0 .433.012.644.036v3.184a2.827 2.827 0 0 0-.644-.075 2.817 2.817 0 0 0-2.818 2.818 2.817 2.817 0 0 0 2.818 2.818c.745 0 1.415-.29 1.93-.767a2.73 2.73 0 0 0 .888-2.051V2h.182z"
            />
          </div>
          <p className="text-gray-400 text-xs">
            &copy; {new Date().getFullYear()} {AUTHOR_NAME}. Tous droits
            réservés.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
