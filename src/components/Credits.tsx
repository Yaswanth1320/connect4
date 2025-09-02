export default function Credits() {
  return (
    <div className="mt-8 pt-6 border-t border-gray-200">
      <div className="text-center">
        <h3 className="text-sm font-semibold text-gray-800 mb-3">Credits</h3>
        <div className="space-y-2 text-xs text-gray-600">
          <div>
            <p className="font-medium">Connect Four Game</p>
            <p>Built with React & Next.js</p>
          </div>
          <div className="flex items-center justify-center space-x-4 text-xs">
            <span>© 2025 Connect Four Project</span>
            <span>•</span>
            <a 
              href="https://github.com/Yaswanth1320/connect4" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center space-x-1 text-blue-600 hover:text-blue-800 transition-colors"
            >
              <span>⭐</span>
              <span>Star on GitHub</span>
            </a>
          </div>
          <div className="text-xs text-gray-500">
            <p>Classic board game reimagined for the web</p>
          </div>
        </div>
      </div>
    </div>
  );
}
