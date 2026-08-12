export const Header = () => {
  const navItems = [
    { name: "Home", href: "/" },
    { name: "Projects", href: "/projects" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];
  return (
    <header className="w-full py-4 px-12 flex items-center justify-between backdrop-blur-sm">
      <span className="font-bold text-2xl text-(--text-blue)">
        {"<Rick />"}
      </span>
      <nav className="flex">
        <ul className="flex gap-8">
          {navItems.map((item) => (
            <li key={item.name}>
              <a
                href={item.href}
                className="text-lg text-(--text-blue) hover:text-(--text-white) transition-colors duration-250"
              >
                {item.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};
