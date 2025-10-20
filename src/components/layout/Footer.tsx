export function Footer() {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="text-center text-sm text-gray-600">
          <p>© {new Date().getFullYear()} Karasu Rezervasyon Sistemi</p>
          <p className="mt-1">Sosyal Medya Ajansı için özel geliştirilmiştir.</p>
        </div>
      </div>
    </footer>
  );
}

