import MainNavigation from "@/components/MainNavigation";
import Footer from "@/components/Footer";
import ProfilePopupForm from "@/components/ProfilePopupForm";
import { TrendingUp, Shield, Award, BarChart3 } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";

const Investors = () => {
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  const [isFormSubmitted, setIsFormSubmitted] = useState(false);
  const [investmentData, setInvestmentData] = useState({
    name: "",
    email: "",
    phone: "",
    investmentAmount: "",
    investmentPurpose: ""
  });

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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setInvestmentData(prev => ({
      ...prev,
      [id]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      // Send data to Hookdeck endpoint
      await fetch("https://hkdk.events/27glpl3vaimnoz", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          ...investmentData,
          submissionDate: new Date().toISOString(),
          formType: "investment-interest"
        })
      });

      // Store in localStorage
      localStorage.setItem("investmentName", investmentData.name);
      localStorage.setItem("investmentEmail", investmentData.email);
      localStorage.setItem("investmentPhone", investmentData.phone);
      localStorage.setItem("investmentAmount", investmentData.investmentAmount);
      localStorage.setItem("investmentPurpose", investmentData.investmentPurpose);
      localStorage.setItem("investmentSubmitted", "true");
      localStorage.setItem("investmentSubmissionDate", new Date().toISOString());

      setIsFormSubmitted(true);
      toast.success("Thank you for your interest! Our team will contact you shortly.");
      
      // Reset form
      setInvestmentData({
        name: "",
        email: "",
        phone: "",
        investmentAmount: "",
        investmentPurpose: ""
      });
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to submit form. Please try again.");
    }
  };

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
        {/* Investment Interest Form at the top */}
        <div className="mb-10 md:mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4 md:mb-6 text-center">Express Investment Interest</h2>
          <p className="text-muted-foreground text-center mb-6 md:mb-8 max-w-2xl mx-auto">
            Tell us about your investment interests and our team will get back to you with personalized opportunities.
          </p>
          
          {!isFormSubmitted ? (
            <div className="bg-card rounded-xl shadow-lg p-4 md:p-8 max-w-3xl mx-auto">
              <form onSubmit={handleSubmit} className="space-y-4 md:space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-muted-foreground mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      id="name"
                      value={investmentData.name}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 md:px-4 md:py-3 border border-input rounded-lg focus:ring-2 focus:ring-accent focus:border-accent text-base"
                      placeholder="Enter your full name"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="email" className="block text-sm font-medium text-muted-foreground mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      id="email"
                      value={investmentData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 md:px-4 md:py-3 border border-input rounded-lg focus:ring-2 focus:ring-accent focus:border-accent text-base"
                      placeholder="Enter your email"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-muted-foreground mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={investmentData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 md:px-4 md:py-3 border border-input rounded-lg focus:ring-2 focus:ring-accent focus:border-accent text-base"
                      placeholder="Enter your phone number"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="investmentAmount" className="block text-sm font-medium text-muted-foreground mb-2">
                      Approx. Investment Amount *
                    </label>
                    <select
                      id="investmentAmount"
                      value={investmentData.investmentAmount}
                      onChange={handleInputChange}
                      required
                      className="w-full px-3 py-2 md:px-4 md:py-3 border border-input rounded-lg focus:ring-2 focus:ring-accent focus:border-accent bg-card text-base"
                    >
                      <option value="">Select Investment Range</option>
                      <option value="10lakh">₹10 Lakhs - ₹50 Lakhs</option>
                      <option value="50lakh">₹50 Lakhs - ₹1 Crore</option>
                      <option value="1cr">₹1 Crore - ₹5 Crores</option>
                      <option value="5cr">Above ₹5 Crores</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label htmlFor="investmentPurpose" className="block text-sm font-medium text-muted-foreground mb-2">
                    Investment Purpose *
                  </label>
                  <textarea
                    id="investmentPurpose"
                    value={investmentData.investmentPurpose}
                    onChange={handleInputChange}
                    required
                    rows={3}
                    className="w-full px-3 py-2 md:px-4 md:py-3 border border-input rounded-lg focus:ring-2 focus:ring-accent focus:border-accent text-base"
                    placeholder="Briefly describe your investment goals and preferences"
                  ></textarea>
                </div>
                
                <div className="text-center pt-2">
                  <button
                    type="submit"
                    className="w-full md:w-auto px-6 py-3 md:px-8 md:py-3 bg-gradient-to-r from-accent to-[#e67e22] text-accent-foreground font-bold rounded-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 text-base"
                  >
                    Submit Investment Interest
                  </button>
                </div>
              </form>
            </div>
          ) : (
            <div className="bg-card rounded-xl shadow-lg p-6 md:p-8 max-w-2xl mx-auto text-center">
              <h3 className="text-xl md:text-2xl font-bold text-primary mb-3 md:mb-4">Thank You for Your Interest!</h3>
              <p className="text-muted-foreground mb-4 md:mb-6">
                Our investment team will review your details and contact you within 24 hours with personalized opportunities.
              </p>
              <button
                onClick={() => setIsFormSubmitted(false)}
                className="px-4 py-2 md:px-6 md:py-2 bg-accent text-accent-foreground font-medium rounded-lg hover:shadow-lg transition-all text-sm md:text-base"
              >
                Submit Another Interest
              </button>
            </div>
          )}
        </div>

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