// ----------------- Footer Component -----------------
export default function Footer({ darkMode }) {
  return (
    <footer className={`w-full mt-10 py-4 border-t ${darkMode ? 'border-gray-700 bg-gray-900' : 'border-gray-300 bg-white'}`}>
      <div className="max-w-6xl mx-auto px-4 text-center text-sm">
        <p className={darkMode ? 'text-gray-400' : 'text-gray-600'}>
          Assignment by Taimoor Ali —{" "}
          <a
            href="https://github.com/TaimoorAli25jsf2002/schemalibrary"
            target="_blank"
            rel="noopener noreferrer"
            className="underline hover:text-blue-500"
          >
            GitHub Repo
          </a>
        </p>
      </div>
    </footer>
  );
}
