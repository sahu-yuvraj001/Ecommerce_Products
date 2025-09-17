export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-3 mt-10 fixed bottom-0 w-full">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">

        <p className="text-sm">&copy; {new Date().getFullYear()} MyWebsite. All rights reserved.</p>

       
        <div className="flex space-x-4 mt-3 md:mt-0">
          <a href="#" className="hover:text-gray-400">Privacy</a>
          <a href="#" className="hover:text-gray-400">Terms</a>
          <a href="#" className="hover:text-gray-400">Contact</a>
        </div>
      </div>
    </footer>
  );
}
