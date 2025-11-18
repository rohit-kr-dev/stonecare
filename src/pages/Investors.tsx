import MainNavigation from "@/components/MainNavigation";
import Footer from "@/components/Footer";
import ProfilePopupForm from "@/components/ProfilePopupForm";
import { TrendingUp, Shield, Award, BarChart3 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const Investors = () => {
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const opportunities = [
    {
      title: "Whitefield Luxury Residences",
      location: "Whitefield, Bangalore",
      minInvestment: "₹50 Lakhs",
      expectedReturn: "18-22% p.a.",
      duration: "24 months",
      riskLevel: "Low",
      description: "Premium residential project with guaranteed returns and exit options"
    },
    {
      title: "Commercial Hub - Electronic City",
      location: "Electronic City, Bangalore",
      minInvestment: "₹1 Crore",
      expectedReturn: "22-28% p.a.",
      duration: "36 months",
      riskLevel: "Medium",
      description: "High-growth commercial development in IT corridor"
    },
    {
      title: "Smart City Township",
      location: "Sarjapur, Bangalore",
      minInvestment: "₹25 Lakhs",
      expectedReturn: "15-20% p.a.",
      duration: "18 months",
      riskLevel: "Low",
      description: "Integrated township with residential and commercial spaces"
    }
  ];

  // Show popup when component mounts
  useEffect(() => {
    // Check if user has already submitted
    const userSubmitted = localStorage.getItem("investorSubmitted");
    
    if (!userSubmitted) {
      // Show popup after a short delay
      const timer = setTimeout(() => {
        setIsPopupVisible(true);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, []);

  const handleShowPopup = () => {
    setIsPopupVisible(true);
  };

  const handleClosePopup = () => {
    setIsPopupVisible(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <MainNavigation />
      
      <div className="relative h-[40vh] flex items-center justify-center bg-gradient-to-br from-accent to-primary">
        <div className="text-center text-white px-4">
          <TrendingUp size={64} className="mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Investor Portal</h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto">
            Smart investments, transparent returns, sustainable growth
          </p>
        </div>
      </div>

      <section className="py-8 md:py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="mb-10 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4 md:mb-6">Investment Opportunities</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {opportunities.map((opp, index) => (
              <div
                key={index}
                className="bg-card rounded-xl p-4 md:p-6 shadow-lg hover:shadow-xl transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-3 md:mb-4">
                  <span className={`px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm font-bold ${
                    opp.riskLevel === 'Low' 
                      ? 'bg-green-100 text-green-700' 
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {opp.riskLevel} Risk
                  </span>
                  <BarChart3 className="text-accent" size={20} />
                </div>
                <h3 className="text-lg md:text-xl font-bold text-primary mb-2">{opp.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 md:mb-4">{opp.location}</p>
                <div className="space-y-1 mb-3 md:mb-4">
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-muted-foreground">Min. Investment:</span>
                    <span className="font-semibold">{opp.minInvestment}</span>
                  </div>
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-muted-foreground">Expected Return:</span>
                    <span className="font-semibold text-green-600">{opp.expectedReturn}</span>
                  </div>
                  <div className="flex justify-between text-xs md:text-sm">
                    <span className="text-muted-foreground">Duration:</span>
                    <span className="font-semibold">{opp.duration}</span>
                  </div>
                </div>
                <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4">{opp.description}</p>
                <button 
                  onClick={handleShowPopup}
                  className="w-full bg-accent text-accent-foreground py-2 md:py-2.5 rounded-lg font-semibold hover:shadow-lg transition-all text-sm"
                >
                  Express Interest
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 mb-10 md:mb-12">
          <div className="bg-card rounded-xl p-4 md:p-6 text-center shadow-md">
            <Shield className="mx-auto text-accent mb-2 md:mb-3" size={32} />
            <h3 className="text-lg md:text-xl font-bold text-primary mb-1 md:mb-2">Secure Investments</h3>
            <p className="text-xs md:text-sm text-muted-foreground">RERA registered projects with legal compliance</p>
          </div>
          <div className="bg-card rounded-xl p-4 md:p-6 text-center shadow-md">
            <Award className="mx-auto text-accent mb-2 md:mb-3" size={32} />
            <h3 className="text-lg md:text-xl font-bold text-primary mb-1 md:mb-2">Proven Track Record</h3>
            <p className="text-xs md:text-sm text-muted-foreground">15+ years of successful project deliveries</p>
          </div>
          <div className="bg-card rounded-xl p-4 md:p-6 text-center shadow-md">
            <TrendingUp className="mx-auto text-accent mb-2 md:mb-3" size={32} />
            <h3 className="text-lg md:text-xl font-bold text-primary mb-1 md:mb-2">Transparent Returns</h3>
            <p className="text-xs md:text-sm text-muted-foreground">Regular updates and clear exit strategies</p>
          </div>
        </div>
      </section>

      <Footer />
      
      <ProfilePopupForm 
        profileType="investor"
        isVisible={isPopupVisible}
        onClose={handleClosePopup}
      />
    </div>
  );
};

export default Investors;