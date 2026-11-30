const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200">
      <div className="mx-auto max-w-6xl px-4 py-3 text-center text-sm text-gray-500">
        &copy; {new Date().getFullYear()} My Application
      </div>
    </footer>
  );
};
export default Footer;
