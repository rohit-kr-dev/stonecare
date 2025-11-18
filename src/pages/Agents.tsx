import MainNavigation from "@/components/MainNavigation";
import Footer from "@/components/Footer";
import ProfilePopupForm from "@/components/ProfilePopupForm";
import AgentTierCard from "@/components/AgentTierCard";
import { AGENT_COMMISSION_SLABS, calculateAgentCommission, formatCurrency } from "@/utils/financial";
import { Award, TrendingUp, Users } from "lucide-react";
import { useState, useEffect } from "react";
import { AgentTier } from "@/types";

const Agents = () => {
  const [dealValue, setDealValue] = useState(5000000); // 50 Lakhs default
  const [selectedTier, setSelectedTier] = useState<AgentTier>('gold');
  const [isPopupVisible, setIsPopupVisible] = useState(false);
  
  const commission = calculateAgentCommission(dealValue, selectedTier);

  // Show popup when component mounts
  useEffect(() => {
    // Check if user has already submitted
    const userSubmitted = localStorage.getItem("agentSubmitted");
    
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
      
      <div className="relative h-[40vh] flex items-center justify-center bg-gradient-to-br from-primary via-accent to-primary">
        <div className="text-center text-white px-4">
          <Award size={64} className="mx-auto mb-4" />
          <h1 className="text-5xl font-bold mb-4">Agent Portal</h1>
          <p className="text-xl max-w-2xl mx-auto">
            Build your real estate career with competitive commissions and support
          </p>
        </div>
      </div>

      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-primary mb-4">Commission Tiers</h2>
          <p className="text-xl text-muted-foreground">Choose your path to success</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {AGENT_COMMISSION_SLABS.map((slab, index) => (
            <AgentTierCard 
              key={slab.tier} 
              slab={slab} 
              isRecommended={index === 0}
            />
          ))}
        </div>

        <div className="mb-12">
          <h2 className="text-3xl font-bold text-primary mb-6 text-center">Why Join StoneCore?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card rounded-xl p-6 text-center shadow-md">
              <TrendingUp className="mx-auto text-accent mb-4" size={48} />
              <h3 className="text-xl font-bold text-primary mb-3">High Commissions</h3>
              <p className="text-muted-foreground">Industry-leading commission rates up to 2.5%</p>
            </div>
            <div className="bg-card rounded-xl p-6 text-center shadow-md">
              <Users className="mx-auto text-accent mb-4" size={48} />
              <h3 className="text-xl font-bold text-primary mb-3">Dedicated Support</h3>
              <p className="text-muted-foreground">Training, marketing materials, and CRM access</p>
            </div>
            <div className="bg-card rounded-xl p-6 text-center shadow-md">
              <Award className="mx-auto text-accent mb-4" size={48} />
              <h3 className="text-xl font-bold text-primary mb-3">Premium Properties</h3>
              <p className="text-muted-foreground">Access to exclusive listings and projects</p>
            </div>
          </div>
        </div>

        <div className="bg-card rounded-xl p-8 shadow-lg text-center">
          <h3 className="text-2xl font-bold text-primary mb-4">Ready to Join Our Network?</h3>
          <p className="text-muted-foreground mb-6">
            Register as an agent and start earning competitive commissions today
          </p>
          <button
            onClick={handleShowPopup}
            className="px-8 py-4 bg-gradient-to-r from-accent to-[#e67e22] text-accent-foreground font-bold rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
          >
            Register as Agent
          </button>
        </div>
      </section>

      <Footer />
      
      <ProfilePopupForm 
        profileType="agent"
        isVisible={isPopupVisible}
        onClose={handleClosePopup}
      />
    </div>
  );
};

export default Agents;