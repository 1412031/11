interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
}

export default function ServiceCard({ icon, title, description }: ServiceCardProps) {
  return (
    <div className="service-card p-10 rounded-[40px] bg-white hover-lift hover:shadow-xl">
      <span className="material-symbols-outlined text-4xl text-sage mb-6">
        {icon}
      </span>
      <h5 className="text-2xl font-serif mb-4 text-deep-earth">{title}</h5>
      <p className="text-sm text-deep-earth/70 leading-relaxed">
        {description}
      </p>
    </div>
  );
}
