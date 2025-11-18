import { useState, useEffect } from "react";
import { X } from "lucide-react";
import { toast } from "sonner";

interface ProfilePopupFormProps {
  profileType: string;
  isVisible: boolean;
  onClose: () => void;
}

const ProfilePopupForm = ({ profileType, isVisible, onClose }: ProfilePopupFormProps) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    profileType: profileType
  });

  useEffect(() => {
    if (isVisible) {
      // Reset form when popup is shown
      setFormData({
        name: "",
        email: "",
        phone: "",
        profileType: profileType
      });
      setIsSubmitted(false);
    }
  }, [isVisible, profileType]);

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
          ...formData,
          submissionDate: new Date().toISOString()
        })
      });

      // Store in localStorage
      localStorage.setItem(`${profileType}Name`, formData.name);
      localStorage.setItem(`${profileType}Email`, formData.email);
      localStorage.setItem(`${profileType}Phone`, formData.phone);
      localStorage.setItem(`${profileType}Submitted`, "true");
      localStorage.setItem(`${profileType}SubmissionDate`, new Date().toISOString());

      setIsSubmitted(true);
      toast.success("Thank you for your interest! Our team will contact you shortly.");
    } catch (error) {
      console.error("Error submitting form:", error);
      toast.error("Failed to submit form. Please try again.");
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.id]: e.target.value
    }));
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[999] p-4 animate-in fade-in duration-300">
      <div className="bg-card rounded-2xl p-6 md:p-8 w-full max-w-md shadow-2xl relative animate-in zoom-in duration-500">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors"
          aria-label="Close"
        >
          <X size={24} />
        </button>

        {!isSubmitted ? (
          <form onSubmit={handleSubmit}>
            <h2 className="text-2xl md:text-3xl font-bold text-primary text-center mb-2">
              {profileType === 'investor' ? 'Investor Registration' : 
               profileType === 'agent' ? 'Agent Registration' : 
               profileType === 'employee' ? 'Employee Registration' : 
               'Registration'}
            </h2>
            <p className="text-muted-foreground text-center mb-6">
              Please provide your details so we can assist you better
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
              placeholder="Phone Number"
              className="w-full px-4 py-3 mb-6 border-2 border-input rounded-lg text-base focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
            />

            <button
              type="submit"
              className="w-full py-4 bg-gradient-to-r from-accent to-[#e67e22] text-accent-foreground font-bold text-lg rounded-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              Submit Details
            </button>
          </form>
        ) : (
          <div className="text-center py-8">
            <h2 className="text-2xl md:text-3xl font-bold text-primary mb-4">
              Thank You, {formData.name}!
            </h2>
            <p className="text-lg text-muted-foreground mb-2">
              Soon our person will contact you.
            </p>
            <p className="text-lg text-muted-foreground mb-6">
              Have a great day!
            </p>
            <button
              onClick={onClose}
              className="px-8 py-3 bg-accent text-accent-foreground font-bold rounded-lg hover:shadow-lg hover:-translate-y-1 transition-all duration-300"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePopupForm;