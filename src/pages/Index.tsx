import Hero from "@/components/Hero";
import MainNavigation from "@/components/MainNavigation";
import PropertyGrid from "@/components/PropertyGrid";
import Footer from "@/components/Footer";
import ProfilePopupForm from "@/components/ProfilePopupForm";
import { Link } from "react-router-dom";
import { Building2, TrendingUp, Award, Users } from "lucide-react";
import { useState, useEffect } from "react";

const Index = () => {
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  
  const portals = [
    { 
      icon: Building2, 
      title: "General Tours", 
      desc: "Discover our vision and values",
      link: "/tour",
      color: "from-blue-500 to-blue-600"
    },
    { 
      icon: Users, 
      title: "For Buyers", 
      desc: "Find your dream property",
      link: "/buyers",
      color: "from-green-500 to-green-600"
    },
    { 
      icon: TrendingUp, 
      title: "For Investors", 
      desc: "Grow your wealth with us",
      link: "/investors",
      color: "from-purple-500 to-purple-600"
    },
    { 
      icon: Award, 
      title: "For Agents", 
      desc: "Build your real estate career",
      link: "/agents",
      color: "from-orange-500 to-orange-600"
    },
  ];

  // Show popup when component mounts
  useEffect(() => {
    // Check if user has already seen the popup in this session
    const popupShown = sessionStorage.getItem("popupShown");
    // Also check if user has submitted the general form
    const generalSubmitted = localStorage.getItem("generalSubmitted");
    
    console.log("Popup debug info:", { popupShown, generalSubmitted });
    
    // Show popup only if it hasn't been shown in this session and form not submitted
    if (!popupShown && !generalSubmitted) {
      console.log("Setting popup to visible after delay");
      // Show popup after a short delay
      const timer = setTimeout(() => {
        setIsPopupVisible(true);
        console.log("Popup is now visible");
        // Mark that popup has been shown in this session
        sessionStorage.setItem("popupShown", "true");
      }, 2000);

      return () => clearTimeout(timer);
    } else {
      console.log("Popup will not be shown because:", popupShown ? "already shown in session" : "form already submitted");
    }
  }, []);

  const handleClosePopup = () => {
    setIsPopupVisible(false);
  };

  return (
    <div className="min-h-screen">
      <Hero />
      <MainNavigation />
      
      <section className="py-16 px-4 md:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-primary mb-4">
            Your Gateway to Real Estate Excellence
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Choose your portal to access tailored services and opportunities
          </p>
        </div>

        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {portals.map((portal) => {
            const Icon = portal.icon;
            return (
              <Link
                key={portal.title}
                to={portal.link}
                className="group bg-card rounded-xl p-6 sm:p-7 md:p-8 shadow-lg hover:shadow-2xl hover:-translate-y-3 transition-all duration-300"
              >
                <div className={`bg-gradient-to-br ${portal.color} w-16 h-16 sm:w-20 sm:h-20 rounded-2xl flex items-center justify-center mb-5 sm:mb-6 group-hover:scale-110 transition-transform`}>
                  <Icon className="text-white" size={32} />
                </div>
                <h3 className="text-xl sm:text-2xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                  {portal.title}
                </h3>
                <p className="text-muted-foreground text-sm sm:text-base">
                  {portal.desc}
                </p>
              </Link>
            );
          })}
        </div>
      </section>

      <PropertyGrid />
      <Footer />
      
      <ProfilePopupForm 
        profileType="general"
        isVisible={isPopupVisible}
        onClose={handleClosePopup}
      />
    </div>
  );
};

export default Index;