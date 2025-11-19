import { Link } from "react-router-dom";
import { Download } from "lucide-react";

interface PropertyCardProps {
  image: string;
  tag?: string;
  title: string;
  description: string;
}

const PropertyCard = ({ image, tag, title, description }: PropertyCardProps) => {
  // Create a slug for the property based on its title
  const getPropertySlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');
  };

  // Determine the link based on the property title
  const getPropertyLink = (title: string) => {
    if (title.includes("Luxury 3BHK") && title.includes("Whitefield")) {
      return "/luxury-3bhk-whitefield";
    }
    // Add more conditions for other properties as needed
    return "#";
  };

  const propertyLink = getPropertyLink(title);

  return (
    <div className="bg-card rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 w-full relative group">
      <Link to={propertyLink} className="block">
        <div className="relative h-[250px] sm:h-[300px] md:h-[350px] lg:h-[400px] overflow-hidden">
          <img 
            src={image} 
            alt={title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {tag && (
            <span className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full font-bold text-sm shadow-md">
              {tag}
            </span>
          )}
        </div>
        <div className="p-6 sm:p-7 md:p-8">
          <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-primary mb-3 sm:mb-4 line-clamp-2">
            {title}
          </h3>
          <p className="text-muted-foreground leading-relaxed text-base sm:text-lg md:text-xl">
            {description}
          </p>
        </div>
      </Link>
    </div>
  );
};

export default PropertyCard;