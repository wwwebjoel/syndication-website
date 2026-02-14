type SectionHeadingProps = {
  title: string;
  subtitle?: string;
  light?: boolean;
};

export default function SectionHeading({ title, subtitle, light }: SectionHeadingProps) {
  return (
    <div className="text-center mb-12">
      <h2
        className={`font-serif text-3xl md:text-4xl font-bold mb-4 ${
          light ? "text-white" : "text-navy-900"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-lg max-w-2xl mx-auto ${
            light ? "text-navy-200" : "text-navy-600"
          }`}
        >
          {subtitle}
        </p>
      )}
      <div className="w-16 h-1 bg-gold-400 mx-auto mt-4 rounded-full" />
    </div>
  );
}
