
const Footer = () => {
  return (
    <footer className=" w-full px-8 py-12 flex flex-col md:flex-row justify-between items-center 
    gap-6 bg-surface dark:bg-surface rounded-t-xl shadow-[6px_6px_12px_rgba(0,0,0,0.08),-6px_-6px_12px_rgba(255,255,255,0.6)]">
        <div className="text-lg font-semibold text-on-surface">Silk Fashion AI</div>
        <div className="flex gap-8">
          <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#">
            Terms
          </a>
          <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#">
            Privacy
          </a>
          <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#">
            Returns
          </a>
          <a className="text-on-surface-variant hover:text-tertiary transition-colors" href="#">
            Contact
          </a>
        </div>
    </footer>
  )
}

export default Footer