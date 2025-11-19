import MainNavigation from "@/components/MainNavigation";
import Footer from "@/components/Footer";
import { Phone, MapPin, CheckCircle, Car, TreePine, Building2, Download, X } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const Luxury3BHKWhitefield = () => {
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    interest: "Luxury 3BHK Whitefield",
    deliveryMethod: "email" // New field for delivery method
  });

  // Check if user has already submitted the form
  useEffect(() => {
    const hasSubmitted = localStorage.getItem("propertyInterestSubmitted");
    if (!hasSubmitted) {
      // Small delay to ensure page is loaded before showing popup
      const timer = setTimeout(() => {
        setIsPopupVisible(true);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  // Reset form when popup is shown
  useEffect(() => {
    if (isPopupVisible) {
      // Only reset if not already submitted
      const hasSubmitted = localStorage.getItem("propertyInterestSubmitted");
      if (!hasSubmitted) {
        setFormData({
          name: "",
          email: "",
          phone: "",
          interest: "Luxury 3BHK Whitefield",
          deliveryMethod: "email"
        });
        setIsSubmitted(false);
      }
    }
  }, [isPopupVisible]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate phone number format (10 digits)
    const phoneRegex = /^[0-9]{10}$/;
    if (!phoneRegex.test(formData.phone)) {
      toast.error("Please enter a valid 10-digit phone number");
      return;
    }
    
    try {
      // Send data to Hookdeck endpoint
      await fetch("https://hkdk.events/27glpl3vaimnoz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          submissionDate: new Date().toISOString()
        })
      });

      // Store in localStorage to prevent future displays
      localStorage.setItem("propertyInterestSubmitted", "true");
      localStorage.setItem("propertyInterestName", formData.name);
      localStorage.setItem("propertyInterestEmail", formData.email);
      localStorage.setItem("propertyInterestPhone", formData.phone);
      localStorage.setItem("propertyInterestSubmissionDate", new Date().toISOString());

      setIsSubmitted(true);
      toast.success("Thank you for your interest! Our team will contact you shortly.");
      
      // Auto-close after 3 seconds
      setTimeout(() => {
        setIsPopupVisible(false);
      }, 3000);
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to submit form. Please try again.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    
    // For phone input, only allow numbers
    if (id === "phone") {
      const numericValue = value.replace(/[^0-9]/g, "");
      // Limit to 10 digits
      if (numericValue.length <= 10) {
        setFormData(prev => ({
          ...prev,
          [id]: numericValue
        }));
      }
    } else {
      setFormData(prev => ({
        ...prev,
        [id]: value
      }));
    }
  };

  const closePopup = () => {
    setIsPopupVisible(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <MainNavigation />
      
      {/* Data Collection Popup */}
      {isPopupVisible && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999] p-4 animate-in fade-in duration-300">
          <div className="bg-card rounded-2xl p-6 md:p-8 w-full max-w-md shadow-2xl relative animate-in zoom-in duration-500">
            {!isSubmitted && (
              <button 
                onClick={closePopup}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
              >
                <X size={24} />
              </button>
            )}

            {!isSubmitted ? (
              <form onSubmit={handleSubmit}>
                <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-2">
                  Property Interest Form
                </h2>
                <p className="text-muted-foreground text-center mb-6">
                  Please provide your details so we can send you the property brochure
                </p>

                <input
                  type="text"
                  id="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  placeholder="Full Name"
                  className="w-full px-4 py-3 mb-4 border-2 border-input rounded-lg text-base focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                />

                <input
                  type="email"
                  id="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="Email Address"
                  className="w-full px-4 py-3 mb-4 border-2 border-input rounded-lg text-base focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                />

                <input
                  type="tel"
                  id="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="Phone Number (10 digits)"
                  className="w-full px-4 py-3 mb-4 border-2 border-input rounded-lg text-base focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                />

                <div className="mb-6">
                  <label className="block text-sm font-medium text-muted-foreground mb-2">
                    How would you like to receive the brochure?
                  </label>
                  <div className="flex gap-4">
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="email"
                        checked={formData.deliveryMethod === "email"}
                        onChange={(e) => setFormData(prev => ({ ...prev, deliveryMethod: e.target.value }))}
                        className="mr-2"
                      />
                      Email
                    </label>
                    <label className="flex items-center">
                      <input
                        type="radio"
                        name="deliveryMethod"
                        value="whatsapp"
                        checked={formData.deliveryMethod === "whatsapp"}
                        onChange={(e) => setFormData(prev => ({ ...prev, deliveryMethod: e.target.value }))}
                        className="mr-2"
                      />
                      WhatsApp
                    </label>
                  </div>
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={closePopup}
                    className="flex-1 py-3 border-2 border-input text-muted-foreground font-medium rounded-lg hover:bg-muted transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-3 bg-gradient-to-r from-accent to-[#e67e22] text-accent-foreground font-bold rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                  >
                    Send Brochure
                  </button>
                </div>

              </form>
            ) : (
              <div className="text-center py-8">
                <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
                  Thank You, {formData.name}!
                </h2>
                <p className="text-lg text-muted-foreground mb-2">
                  We've received your request for the Luxury 3BHK property brochure.
                </p>
                <p className="text-lg text-muted-foreground mb-6">
                  Our team will send it to you via {formData.deliveryMethod === 'email' ? 'email' : 'WhatsApp'} ({formData.deliveryMethod === 'email' ? formData.email : formData.phone}) shortly!
                </p>
              </div>

            )}
          </div>
        </div>
      )}
      
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center bg-gradient-to-br from-primary via-accent to-primary">
        <div className="absolute inset-0 bg-black/40"></div>
        <div className="relative text-center text-white px-4 z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Luxury 3BHK Villa</h1>
          <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">
            Premium Luxury Living in Whitefield, Bangalore
          </p>
          <div className="flex flex-wrap justify-center gap-4 md:gap-8 max-w-4xl mx-auto">
            <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full">
              <CheckCircle size={20} />
              <span className="text-sm md:text-base">Premium Amenities</span>
            </div>
            <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full">
              <CheckCircle size={20} />
              <span className="text-sm md:text-base">Gated Community</span>
            </div>
            <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full">
              <Car size={20} />
              <span className="text-sm md:text-base">Metro Connectivity</span>
            </div>
            <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full">
              <Building2 size={20} />
              <span className="text-sm md:text-base">World-Class Security</span>
            </div>
            <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full">
              <TreePine size={20} />
              <span className="text-sm md:text-base">Landscaped Gardens</span>
            </div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Property Overview</h2>
          <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="bg-card rounded-xl p-6 text-center shadow-md">
            <h3 className="text-2xl font-bold text-primary mb-2">3 BHK</h3>
            <p className="text-muted-foreground">Villa Configuration</p>
          </div>
          <div className="bg-card rounded-xl p-6 text-center shadow-md">
            <h3 className="text-2xl font-bold text-primary mb-2">2500 sq.ft.</h3>
            <p className="text-muted-foreground">Super Built-up Area</p>
          </div>
          <div className="bg-card rounded-xl p-6 text-center shadow-md">
            <h3 className="text-2xl font-bold text-primary mb-2">₹2.5 Cr</h3>
            <p className="text-muted-foreground">Starting Price</p>
          </div>
          <div className="bg-card rounded-xl p-6 text-center shadow-md">
            <h3 className="text-2xl font-bold text-primary mb-2">Ready to Move</h3>
            <p className="text-muted-foreground">Possession Status</p>
          </div>
        </div>

        {/* Download Brochure Button */}
        
        {/* Floor Plans */}
        <div className="bg-card rounded-xl p-8 shadow-lg mb-12">
          <h3 className="text-2xl font-bold text-primary mb-6 text-center">Unit Specifications</h3>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            <div>
              <h4 className="text-xl font-semibold text-primary mb-4">3 BHK Villa</h4>
              <ul className="space-y-2">
                <li className="flex justify-between border-b pb-2">
                  <span>Super Built-up Area</span>
                  <span className="font-medium">2500 sq.ft.</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>Built-up Area</span>
                  <span className="font-medium">2200 sq.ft.</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>Carpet Area</span>
                  <span className="font-medium">2000 sq.ft.</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>Bedrooms</span>
                  <span className="font-medium">3 Bedrooms</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>Bathrooms</span>
                  <span className="font-medium">4 Bathrooms</span>
                </li>
                <li className="flex justify-between border-b pb-2">
                  <span>Balconies</span>
                  <span className="font-medium">2 Balconies</span>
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
              Strategically located in Whitefield with excellent connectivity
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
                  <span><strong>Whitefield Metro Station:</strong> 1.5km</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span><strong>ITPL Main Road:</strong> 2km</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span><strong>Forum Mall:</strong> 3km</span>
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-accent rounded-full"></div>
                  <span><strong>CMS Hospital:</strong> 1km</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-card rounded-xl p-8 shadow-lg flex items-center justify-center">
              <div className="text-center">
                <MapPin size={64} className="text-accent mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-primary mb-4">Property Location Map</h3>
                <p className="text-muted-foreground">Interactive map showing property location and key landmarks</p>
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
              "Private Swimming Pool",
              "Fully Equipped Gymnasium",
              "Badminton Court",
              "Basketball Court",
              "Kids Play Area",
              "Landscaped Garden",
              "Jogging Track",
              "Clubhouse",
              "Spa & Wellness Center",
              "24/7 Security",
              "Power Backup",
              "Intercom System"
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
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Property Specifications</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
          </div>
          
          <div className="space-y-6">
            {[
              {
                title: "Structure",
                details: "RCC framed structure with seismic resistant design, premium quality construction materials"
              },
              {
                title: "Flooring",
                details: "Premium marble flooring in living areas, vitrified tiles in bedrooms, anti-skid ceramic tiles in balconies"
              },
              {
                title: "Kitchen",
                details: "Granite platform with stainless steel sink, provision for modular kitchen with branded fittings"
              },
              {
                title: "Doors & Windows",
                details: "Main door: Teak wood with brass fittings, Interior doors: Premium flush doors, Windows: UPVC sliding windows with mosquito mesh"
              },
              {
                title: "Electrical",
                details: "Concealed copper wiring with fire-resistant conduits, MCB distribution board, provision for exhaust fan, geysers and AC points"
              },
              {
                title: "Plumbing",
                details: "CPVC plumbing pipes, premium sanitaryware, individual water meters, 24-hour water supply"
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
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Interested in this Luxury Villa?</h2>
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

export default Luxury3BHKWhitefield;