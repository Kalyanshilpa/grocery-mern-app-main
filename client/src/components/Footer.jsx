const Footer = () => {
  return (
    <footer className="bg-[#0F172A] text-gray-200 pt-12 px-6 md:px-16 lg:px-24 xl:px-32">

      <div className="flex flex-wrap justify-between gap-12 md:gap-6">
        
        {/* Brand */}
        <div className="max-w-80">
          <h1 className="text-3xl font-extrabold tracking-wide">
            Grocery<span className="text-yellow-300">Mart</span>
          </h1>
          <p className="text-sm mt-3 text-white/90">
            GroceryMart brings fresh groceries straight to your doorstep.
            Quality products, best prices, and lightning-fast delivery —
            all in one place.
          </p>

          {/* Social Icons */}
         <div className="flex items-center gap-4 mt-5">

  {/* Instagram */}
  <span className="p-2 rounded-full bg-white/10 hover:bg-yellow-400 transition cursor-pointer">
    <svg
      className="w-5 h-5 text-white"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M7.75 2A5.75 5.75 0 002 7.75v8.5A5.75 5.75 0 007.75 22h8.5A5.75 5.75 0 0022 16.25v-8.5A5.75 5.75 0 0016.25 2h-8.5zM12 7.5a4.5 4.5 0 110 9 4.5 4.5 0 010-9zm0 1.5a3 3 0 100 6 3 3 0 000-6zm4.75-.88a.88.88 0 11.001-1.751.88.88 0 01-.001 1.751z" />
    </svg>
  </span>

  {/* Facebook */}
  <span className="p-2 rounded-full bg-white/10 hover:bg-yellow-400 transition cursor-pointer">
    <svg
      className="w-5 h-5 text-white"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M13.5 9H15V6.5h-1.5c-1.93 0-3.5 1.57-3.5 3.5v1.5H8v3h2.5V21h3v-7.5H16l.5-3h-3z" />
    </svg>
  </span>

  {/* Twitter */}
  <span className="p-2 rounded-full bg-white/10 hover:bg-yellow-400 transition cursor-pointer">
    <svg
      className="w-5 h-5 text-white"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M22 5.92a8.38 8.38 0 01-2.36.65 4.12 4.12 0 001.81-2.27 8.24 8.24 0 01-2.6 1A4.11 4.11 0 0016 4a4.13 4.13 0 00-4.14 4.13c0 .32.04.63.1.93A11.7 11.7 0 013 5.1a4.12 4.12 0 001.28 5.5 4.08 4.08 0 01-1.87-.52v.05a4.13 4.13 0 003.31 4.05 4.2 4.2 0 01-1.86.07 4.13 4.13 0 003.86 2.87A8.27 8.27 0 012 19.54a11.67 11.67 0 006.29 1.84c7.55 0 11.68-6.25 11.68-11.67v-.53A8.4 8.4 0 0022 5.92z" />
    </svg>
  </span>

  {/* LinkedIn */}
  <span className="p-2 rounded-full bg-white/10 hover:bg-yellow-400 transition cursor-pointer">
    <svg
      className="w-5 h-5 text-white"
      fill="currentColor"
      viewBox="0 0 24 24"
    >
      <path d="M4.98 3.5a1.98 1.98 0 100 3.96 1.98 1.98 0 000-3.96zM3 8.75h3.96V21H3V8.75zM9.25 8.75h3.8v1.67h.05c.53-.98 1.83-2.02 3.76-2.02 4.02 0 4.76 2.65 4.76 6.08V21H17v-5.63c0-1.34-.03-3.07-1.88-3.07-1.89 0-2.18 1.47-2.18 2.98V21H9.25V8.75z" />
    </svg>
  </span>

</div>
        </div>

        {/* Company */}
        <div>
          <p className="text-lg font-semibold text-yellow-300">COMPANY</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {["About Us", "Careers", "Blog", "Press", "Partners"].map(item => (
              <li key={item} className="hover:text-yellow-300 transition cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Support */}
        <div>
          <p className="text-lg font-semibold text-yellow-300">SUPPORT</p>
          <ul className="mt-4 flex flex-col gap-2 text-sm">
            {["Help Center", "Safety Info", "Returns", "Contact Us", "Accessibility"].map(item => (
              <li key={item} className="hover:text-yellow-300 transition cursor-pointer">
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div className="max-w-80">
          <p className="text-lg font-semibold text-yellow-300">STAY UPDATED</p>
          <p className="mt-3 text-sm text-white/90">
            Get exclusive offers, deals & grocery tips delivered to your inbox.
          </p>
          <div className="flex items-center mt-4">
            <input
              type="email"
              placeholder="Enter your email"
              className="bg-white text-gray-700 rounded-l-full px-4 h-10 outline-none w-full"
            />
            <button className="bg-yellow-400 hover:bg-yellow-500 transition h-10 px-5 rounded-r-full font-semibold text-purple-900">
              Subscribe
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="border-white/30 mt-10" />

      {/* Bottom */}
      <div className="flex flex-col md:flex-row gap-3 items-center justify-between py-6 text-sm text-white/90">
        <p>© {new Date().getFullYear()} GroceryMart. All rights reserved.</p>
        <ul className="flex items-center gap-5">
          <li className="hover:text-yellow-300 transition cursor-pointer">Privacy</li>
          <li className="hover:text-yellow-300 transition cursor-pointer">Terms</li>
          <li className="hover:text-yellow-300 transition cursor-pointer">Sitemap</li>
        </ul>
      </div>
    </footer>
  );
};

export default Footer;
