import MainNavigation from "@/components/MainNavigation";
import Footer from "@/components/Footer";
import { Phone, MapPin, CheckCircle, Car, TreePine, Building2 } from "lucide-react";

const OakstoneCeleste = () => {
  return (
    <div className="min-h-screen bg-background">
      <MainNavigation />
      
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center bg-gradient-to-br from-primary via-accent to-primary">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative text-center text-white px-4 z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">OAKSTONE SN CELESTE</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">
            Luxury Living @ Hosa Road Junction
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full">
              <CheckCircle size={20} />
              <span className="text-sm md:text-base">A Khata</span>
            </div>
            <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full">
              <CheckCircle size={20} />
              <span className="text-sm md:text-base">BBMP Approved</span>
            </div>
            <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full">
              <Car size={20} />
              <span className="text-sm md:text-base">Metro Connectivity (300m)</span>
            </div>
            <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full">
              <Building2 size={20} />
              <span className="text-sm md:text-base">No Common Walls</span>
            </div>
            <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full">
              <TreePine size={20} />
              <span className="text-sm md:text-base">50% Open Space</span>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Project Overview</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-card rounded-xl p-6 text-center shadow-md">
            <h3 className="text-2xl font-bold text-primary mb-2">2/3 BHK</h3>
            <p className="text-muted-foreground">Apartment Configurations</p>
          </div>
          <div className="bg-card rounded-xl p-6 text-center shadow-md">
            <h3 className="text-2xl font-bold text-primary mb-2">130 Units</h3>
            <p className="text-muted-foreground">Total Apartments</p>
          </div>
          <div className="bg-card rounded-xl p-6 text-center shadow-md">
            <h3 className="text-2xl font-bold text-primary mb-2">2 Acres</h3>
            <p className="text-muted-foreground">Project Area</p>
          </div>
          <div className="bg-card rounded-xl p-6 text-center shadow-md">
            <h3 className="text-2xl font-bold text-primary mb-2">100%</h3>
            <p className="text-muted-foreground">Vaastu Compliant</p>
          </div>
        </div>

        {/* Floor Plans */}
        <div className="bg-card rounded-xl p-8 shadow-lg mb-12">
          <h3 className="text-2xl font-bold text-primary mb-6 text-center">Unit Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h4 className="text-xl font-semibold text-primary mb-4">2 BHK</h4>
              <ul className="space-y-2">
                <li className="flex justify-between border-b pb-2">
                  <span>Super Built-up Area</span>
                  <span className="font-medium">1050 - 1190 sq.ft.</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>Built-up Area</span>
                  <span className="font-medium">800 - 900 sq.ft.</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>Carpet Area</span>
                  <span className="font-medium">700 - 800 sq.ft.</span>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-xl font-semibold text-primary mb-4">3 BHK</h4>
              <ul className="space-y-2">
                <li className="flex justify-between border-b pb-2">
                  <span>Super Built-up Area</span>
                  <span className="font-medium">1450 - 1650 sq.ft.</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>Built-up Area</span>
                  <span className="font-medium">1100 - 1250 sq.ft.</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>Carpet Area</span>
                  <span className="font-medium">950 - 1100 sq.ft.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Location & Connectivity */}
      <section className="py-16 px-4 md:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Location & Connectivity</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Strategically located at Hosa Road Junction with excellent connectivity
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
            <div className="bg-card rounded-xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-primary mb-6 flex items-center gap-2">
                <MapPin className="text-accent" />
                Key Locations
              </h3>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span><strong>Hosa Road Metro:</strong> 500m</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span><strong>Beratena Agrahara Metro:</strong> 600m</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span><strong>PES University:</strong> 1km</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span><strong>Apollo Hospital:</strong> 100m</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-card rounded-xl p-8 shadow-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin size={64} className="text-accent mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-primary mb-4">Project Location Map</h3>
                <p className="text-muted-foreground">Interactive map showing project location and key landmarks</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Amenities */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">World-Class Amenities</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Designed to provide luxury living with premium facilities
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              "Swimming Pool",
              "Fully Equipped Gymnasium",
              "Badminton Court",
              "Basketball Court",
              "Tennis Court",
              "Kids Play Area",
              "Landscaped Garden",
              "Jogging Track",
              "Clubhouse",
              "Co-Working Space",
              "E-Charging Provision",
              "24/7 Security"
            ].map((amenity, index) => (
              <div key={index} className="bg-card rounded-xl p-6 shadow-md flex items-center gap-4 hover:shadow-lg transition-shadow">
                <CheckCircle className="text-accent" size={24} />
                <span className="text-lg">{amenity}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Specifications */}
      <section className="py-16 px-4 md:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Project Specifications</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
          </div>
          
          <div className="space-y-6">
            {[
              {
                title: "Structure",
                details: "RCC framed structure with seismic resistant design, Mivan construction technology for quality finish"
              },
              {
                title: "Flooring",
                details: "Premium vitrified tiles in living areas, anti-skid ceramic tiles in balconies and utility areas"
              },
              {
                title: "Kitchen",
                details: "Granite platform with stainless steel sink, provision for modular kitchen"
              },
              {
                title: "Doors & Windows",
                details: "Main door: Teak wood with brass fittings, Interior doors: Pre-laminated flush doors, Windows: UPVC sliding windows"
              },
              {
                title: "Electrical",
                details: "Concealed copper wiring, MCB distribution board, provision for exhaust fan, geysers and AC points"
              }
            ].map((spec, index) => (
              <div key={index} className="bg-card rounded-xl p-6 shadow-md">
                <h3 className="text-xl font-bold text-primary mb-3">{spec.title}</h3>
                <p className="text-muted-foreground">{spec.details}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-white">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Interested in OAKSTONE SN CELESTE?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Contact our sales team today for more information and exclusive offers
          </p>
          <a 
            href="tel:8050791122" 
            className="inline-block px-8 py-4 bg-white text-primary font-bold text-xl rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            <Phone className="inline mr-2" size={24} />
            Enquire Now: 8050791122
          </a>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default OakstoneCeleste;