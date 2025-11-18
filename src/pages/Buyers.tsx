import MainNavigation from "@/components/MainNavigation";
import Footer from "@/components/Footer";
import PropertyCard from "@/components/PropertyCard";
import { Search, Filter, Home } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const Buyers = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [buyerData, setBuyerData] = useState({
    name: "",
    phone: "",
    timeline: "",
    budget: ""
  });

  const properties = [
    {
      image: "https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80",
      tag: "New Listing",
      title: "Luxury 4BHK Villa, Whitefield",
      description: "Premium villa with landscaped gardens, private pool, modern amenities. Gated community with 24/7 security. ₹2.5 Cr"
    },
    {
      image: "https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&w=800&q=80",
      tag: "Best Value",
      title: "Modern 3BHK Apartment, Indiranagar",
      description: "Spacious apartment with modular kitchen, club access, city views. Prime location near IT parks. ₹1.2 Cr"
    },
    {
      image: "https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&w=800&q=80",
      title: "Elegant 2BHK, Koramangala",
      description: "Perfect for young families, close to schools, offices, shopping. Ready to move in. ₹85 Lakhs"
    },
    {
      image: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80",
      tag: "Premium",
      title: "Penthouse, MG Road",
      description: "Ultra-luxury penthouse with panoramic views, private terrace, smart home features. ₹4.5 Cr"
    },
    {
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
      title: "3BHK Row House, Sarjapur",
      description: "Independent row house with garden, parking. Peaceful neighborhood, great connectivity. ₹1.8 Cr"
    },
    {
      image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
      tag: "Hot Deal",
      title: "2BHK Apartment, Electronic City",
      description: "Affordable housing near IT corridor. Modern amenities, excellent ROI potential. ₹65 Lakhs"
    }
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { id, value } = e.target;
    
    // For phone input, only allow numbers
    if (id === "phone") {
      const numericValue = value.replace(/[^0-9]/g, "");
      // Limit to 10 digits
      if (numericValue.length <= 10) {
        setBuyerData(prev => ({
          ...prev,
          [id]: numericValue
        }));
      }
    } else {
      setBuyerData(prev => ({
        ...prev,
        [id]: value
      }));
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate phone number format (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(buyerData.phone)) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }
    
    try {
      // Send data to Hookdeck endpoint (same as PopupForm)
      await fetch("https://hkdk.events/27glpl3vaimnoz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...buyerData,
          submissionDate: new Date().toISOString(),
          formType: "buyer-registration"
        })
      });

      // Store in localStorage
      localStorage.setItem("buyerName", buyerData.name);
      localStorage.setItem("buyerPhone", buyerData.phone);
      localStorage.setItem("buyerTimeline", buyerData.timeline);
      localStorage.setItem("buyerBudget", buyerData.budget);
      localStorage.setItem("buyerSubmitted", "true");
      localStorage.setItem("buyerSubmissionDate", new Date().toISOString());

      setIsFormSubmitted(true);
      toast.success("Thank you for registering! Our team will contact you shortly.");
      
      // Reset form
      setBuyerData({
        name: "",
        phone: "",
        timeline: "",
        budget: ""
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to submit form. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <MainNavigation />
      
      <div className="relative h-[40vh] flex items-center justify-center bg-gradient-to-r from-primary to-accent">
        <div className="text-center text-white px-4">
          <Home size={64} className="mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Find Your Dream Home</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Explore premium properties curated just for you
          </p>
        </div>
      </div>

      <section className="py-8 md:py-12 px-4 md:px-8 max-w-7xl mx-auto">
        {/* Buyer Registration Form at the top */}
        <div className="bg-gradient-to-r from-accent/10 to-primary/10 rounded-xl p-6 md:p-8 mb-8 md:mb-12">
          <h3 className="text-2xl md:text-3xl font-bold text-primary mb-3 md:mb-4 text-center">Register as a Buyer</h3>
          <p className="text-muted-foreground mb-6 text-center max-w-2xl mx-auto">
            Register with us to receive personalized property recommendations and exclusive deals
          </p>
          
          {!isFormSubmitted ? (
            <form onSubmit={handleFormSubmit} className="max-w-2xl mx-auto">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-primary mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    value={buyerData.name}
                    onChange={handleInputChange}
                    required
                    placeholder="Enter your full name"
                    className="w-full px-3 py-2 md:px-4 md:py-3 border-2 border-input rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none text-base"
                  />
                </div>
                
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-primary mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    value={buyerData.phone}
                    onChange={handleInputChange}
                    required
                    placeholder="Phone Number (10 digits)"
                    className="w-full px-3 py-2 md:px-4 md:py-3 border-2 border-input rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none text-base"
                  />
                </div>
                
                <div>
                  <label htmlFor="timeline" className="block text-sm font-medium text-primary mb-2">
                    When are you looking to buy? *
                  </label>
                  <select
                    id="timeline"
                    value={buyerData.timeline}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 md:px-4 md:py-3 border-2 border-input rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none bg-card text-base"
                  >
                    <option value="">Select Timeline</option>
                    <option value="immediately">Immediately (within 1 month)</option>
                    <option value="shortly">Shortly (1-3 months)</option>
                    <option value="fewmonths">Few Months (3-6 months)</option>
                    <option value="planning">Just Planning (6+ months)</option>
                  </select>
                </div>
                
                <div>
                  <label htmlFor="budget" className="block text-sm font-medium text-primary mb-2">
                    Budget Range *
                  </label>
                  <select
                    id="budget"
                    value={buyerData.budget}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-2 md:px-4 md:py-3 border-2 border-input rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none bg-card text-base"
                  >
                    <option value="">Select Budget Range</option>
                    <option value="under50lakh">Under ₹50 Lakhs</option>
                    <option value="50lakhto1cr">₹50 Lakhs - ₹1 Crore</option>
                    <option value="1crto2cr">₹1 Crore - ₹2 Crores</option>
                    <option value="above2cr">Above ₹2 Crores</option>
                  </select>
                </div>
              </div>
              
              <div className="text-center mt-6">
                <button
                  type="submit"
                  className="px-6 py-3 md:px-8 md:py-4 bg-gradient-to-r from-accent to-[#e67e22] text-accent-foreground font-bold rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 text-base"
                >
                  Register Now
                </button>
              </div>
            </form>
          ) : (
            <div className="max-w-2xl mx-auto text-center bg-card rounded-lg p-6 md:p-8 shadow-md">
              <h4 className="text-xl md:text-2xl font-bold text-primary mb-3">Thank You for Registering!</h4>
              <p className="text-muted-foreground mb-4">
                Our property experts will contact you shortly with personalized recommendations.
              </p>
              <button
                onClick={() => setIsFormSubmitted(false)}
                className="px-4 py-2 md:px-6 md:py-3 bg-accent text-accent-foreground font-medium rounded-lg hover:shadow-lg transition-all text-sm md:text-base"
              >
                Register Another Buyer
              </button>
            </div>
          )}
        </div>

        <div className="bg-card rounded-lg shadow-md p-4 md:p-6 mb-8 md:mb-12">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
              <input
                type="text"
                placeholder="Search by location, property type..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 md:py-3 border-2 border-input rounded-lg focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none text-base"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 md:px-6 md:py-3 bg-accent text-accent-foreground rounded-lg font-semibold hover:shadow-lg transition-all text-sm md:text-base">
              <Filter size={20} />
              <span className="hidden md:inline">Filters</span>
            </button>
          </div>
        </div>

        <div className="mb-8 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4 md:mb-6">Available Properties</h2>
          <div className="flex flex-wrap justify-center gap-6 md:gap-10">
            {properties.map((property, index) => (
              <PropertyCard key={index} {...property} />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Buyers;