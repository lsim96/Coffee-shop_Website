import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="flex flex-col">
      <div className="flex h-20 items-center justify-center">
        <div className="flex h-full">
          <Link to="/" className="flex items-center">
            <i className="fa-solid fa-mug-saucer text-xl"></i>
            <h1 className="text-2xl ml-2 font-sans italic">Coffeera</h1>
          </Link>
        </div>
      </div>

      <div className="border-t border-gray-400" />

      <div className="flex h-12 items-center justify-center">
        <p className="text-sm text-gray-500">
          © 2024 Coffeera. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
