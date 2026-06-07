const TestimonialsCard = ({ img, name, title, paragraph }) => {
  return (
    <div
      className="p-6 md:p-8 rounded-3xl bg-surface space-y-6
      shadow-[8px_8px_16px_rgba(0,0,0,0.12),-8px_-8px_16px_rgba(255,255,255,1)]
      hover:-translate-y-1 transition-all duration-300"
    >

      {/* User Info */}
      <div className="flex items-center gap-4">

        {/* Avatar */}
        <div
          className="w-12 h-12 rounded-full overflow-hidden bg-surface p-1
          shadow-[6px_6px_12px_rgba(0,0,0,0.10),-6px_-6px_12px_rgba(255,255,255,1)]"
        >

          <img
            src={img}
            alt={name}
            className="w-full h-full object-cover rounded-full"
          />

        </div>

        {/* Name + Title */}
        <div>

          <h5 className="font-bold text-on-surface">
            {name}
          </h5>

          <p className="text-xs text-on-surface-variant">
            {title}
          </p>

        </div>

      </div>

      {/* Review */}
      <p className="italic leading-relaxed text-on-surface-variant text-sm">
        "{paragraph}"
      </p>
    </div>
  );
};

export default TestimonialsCard;