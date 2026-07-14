import React from 'react'

export default function Footer() {
  return (
    <footer className="bg-[#558467] text-black">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-semibold mb-3">Brand</h3>
            <p className="text-sm text-shadow-stone-700">Simple, fast, and modern UI for your product.</p>
          </div>

          <div>
            <h4 className="font-medium mb-3">Product</h4>
            <ul className="space-y-2 text-sm text-stone-700">
              <li><a className="hover:text-black" href="#">Features</a></li>
              <li><a className="hover:text-black" href="#">Pricing</a></li>
              <li><a className="hover:text-black" href="#">Docs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-medium mb-3">Company</h4>
            <ul className="space-y-2 text-sm text-stone-700">
              <li><a className="hover:text-black" href="#">About</a></li>
              <li><a className="hover:text-black" href="#">Careers</a></li>
              <li><a className=" hover:text-black" href="#">Contact</a></li>
            </ul>
          </div>

          <div>
            <div className="mt-4 flex space-x-3">
              <a href="#" className="text-gray-400 hover:text-white" aria-label="Twitter">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M22 5.92c-.63.28-1.3.47-2 .56.72-.43 1.27-1.12 1.53-1.94-.67.4-1.4.69-2.18.84A3.34 3.34 0 0015.5 4c-1.84 0-3.33 1.5-3.33 3.34 0 .26.03.51.08.75-2.77-.14-5.23-1.47-6.87-3.5-.29.5-.45 1.08-.45 1.7 0 1.17.6 2.2 1.52 2.8-.56-.02-1.09-.17-1.55-.42v.04c0 1.62 1.16 2.97 2.7 3.27-.28.08-.58.12-.88.12-.21 0-.42-.02-.62-.06.42 1.3 1.63 2.24 3.07 2.27A6.7 6.7 0 012 18.58a9.45 9.45 0 005.12 1.5c6.14 0 9.5-5.08 9.5-9.48v-.43A6.7 6.7 0 0022 5.92z"/></svg>
              </a>
              <a href="#" className="text-gray-400 hover:text-white" aria-label="GitHub">
                <svg width="20" height="20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 .5A12 12 0 000 12.7c0 5.3 3.4 9.8 8.2 11.4.6.1.8-.3.8-.6v-2.1c-3.3.7-4-1.6-4-1.6-.6-1.5-1.5-1.9-1.5-1.9-1.2-.8.1-.8.1-.8 1.3.1 2 .9 2 .9 1.2 2 3.2 1.4 4 .9.1-.8.5-1.4.9-1.7-2.6-.3-5.4-1.3-5.4-6 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.6.1-3.3 0 0 1-.3 3.4 1.2a11.6 11.6 0 016.2 0c2.4-1.5 3.4-1.2 3.4-1.2.6 1.7.2 3 .1 3.3.8.8 1.2 1.8 1.2 3.1 0 4.7-2.8 5.6-5.4 5.9.5.4.9 1.1.9 2.3v3.4c0 .3.2.7.8.6A12 12 0 0024 12.7 12 12 0 0012 .5z"/></svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-gray-800 pt-6 text-sm text-gray-400 flex flex-col sm:flex-row justify-between items-center">
          <p>© {new Date().getFullYear()} Your Company. All rights reserved.</p>
          <div className="mt-3 sm:mt-0 flex space-x-4">
            <a className="hover:text-white" href="#">Privacy</a>
            <a className="hover:text-white" href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
