import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Eye, 
  EyeOff, 
  Shield, 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  CreditCard 
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/contexts/AuthContext";
import BankingCard from "@/components/BankingCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    // Personal Information
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    dateOfBirth: "",
    nationalId: "",
    
    // Address
    county: "",
    city: "",
    address: "",
    postalCode: "",
    
    // Account Details
    accountType: "",
    password: "",
    confirmPassword: "",
    
    // Agreements
    termsAccepted: false,
    privacyAccepted: false,
    marketingAccepted: false,
  });
  
  const navigate = useNavigate();
  const { toast } = useToast();
  const { signUp, user } = useAuth();

  useEffect(() => {
    if (user) {
      navigate("/dashboard");
    }
  }, [user, navigate]);

  const counties = [
    "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Eldoret", "Thika", "Malindi", 
    "Kitale", "Garissa", "Kakamega", "Meru", "Nyeri", "Machakos"
  ];

  const accountTypes = [
    { value: "savings", label: "Savings Account", description: "Earn interest on your deposits" },
    { value: "current", label: "Current Account", description: "For daily transactions and business" },
    { value: "student", label: "Student Account", description: "Special rates for students" },
    { value: "premium", label: "Premium Account", description: "Exclusive benefits and services" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (currentStep < 3) {
      setCurrentStep(currentStep + 1);
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast({
        title: "Password Error",
        description: "Passwords do not match. Please try again.",
        variant: "destructive",
      });
      return;
    }

    if (!formData.termsAccepted || !formData.privacyAccepted) {
      toast({
        title: "Agreement Required",
        description: "Please accept the terms and privacy policy to continue.",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const metadata = {
        first_name: formData.firstName,
        last_name: formData.lastName,
        phone: formData.phone,
        date_of_birth: formData.dateOfBirth,
        national_id: formData.nationalId,
        county: formData.county,
        city: formData.city,
        address: formData.address,
        postal_code: formData.postalCode,
        account_type: formData.accountType,
        marketing_accepted: formData.marketingAccepted
      };

      const { error } = await signUp(formData.email, formData.password, metadata);
      
      if (error) {
        if (error.message === 'User already registered') {
          toast({
            title: "Account Already Exists",
            description: "An account with this email already exists. Please sign in instead.",
            variant: "destructive",
          });
        } else {
          toast({
            title: "Registration Failed",
            description: error.message || "An error occurred during registration.",
            variant: "destructive",
          });
        }
      } else {
        toast({
          title: "Account Created Successfully!",
          description: "Please check your email for a verification link before signing in.",
        });
        navigate("/login");
      }
    } catch (error) {
      toast({
        title: "Registration Failed",
        description: "An unexpected error occurred. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
  };

  const handleSelectChange = (value: string, name: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const renderStepIndicator = () => (
    <div className="flex items-center justify-center space-x-4 mb-8">
      {[1, 2, 3].map((step) => (
        <div key={step} className="flex items-center">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
              step <= currentStep
                ? "bg-emerald text-white"
                : "bg-muted text-muted-foreground"
            }`}
          >
            {step}
          </div>
          {step < 3 && (
            <div
              className={`w-12 h-0.5 mx-2 ${
                step < currentStep ? "bg-emerald" : "bg-muted"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );

  const renderStep1 = () => (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name *</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              id="firstName"
              name="firstName"
              placeholder="John"
              className="pl-10"
              value={formData.firstName}
              onChange={handleInputChange}
              required
            />
          </div>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name *</Label>
          <Input
            id="lastName"
            name="lastName"
            placeholder="Doe"
            value={formData.lastName}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email Address *</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="email"
            name="email"
            type="email"
            placeholder="john.doe@example.com"
            className="pl-10"
            value={formData.email}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone Number *</Label>
        <div className="relative">
          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="phone"
            name="phone"
            type="tel"
            placeholder="+254 700 123 456"
            className="pl-10"
            value={formData.phone}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="dateOfBirth">Date of Birth *</Label>
          <Input
            id="dateOfBirth"
            name="dateOfBirth"
            type="date"
            value={formData.dateOfBirth}
            onChange={handleInputChange}
            required
          />
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="nationalId">National ID *</Label>
          <Input
            id="nationalId"
            name="nationalId"
            placeholder="12345678"
            value={formData.nationalId}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-5">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="county">County *</Label>
          <Select value={formData.county} onValueChange={(value) => handleSelectChange(value, "county")}>
            <SelectTrigger>
              <SelectValue placeholder="Select county" />
            </SelectTrigger>
            <SelectContent>
              {counties.map((county) => (
                <SelectItem key={county} value={county}>
                  {county}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        
        <div className="space-y-2">
          <Label htmlFor="city">City/Town *</Label>
          <Input
            id="city"
            name="city"
            placeholder="Nairobi"
            value={formData.city}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Physical Address *</Label>
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            id="address"
            name="address"
            placeholder="123 Main Street, Westlands"
            className="pl-10"
            value={formData.address}
            onChange={handleInputChange}
            required
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="postalCode">Postal Code</Label>
        <Input
          id="postalCode"
          name="postalCode"
          placeholder="00100"
          value={formData.postalCode}
          onChange={handleInputChange}
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="accountType">Account Type *</Label>
        <Select value={formData.accountType} onValueChange={(value) => handleSelectChange(value, "accountType")}>
          <SelectTrigger>
            <SelectValue placeholder="Choose account type" />
          </SelectTrigger>
          <SelectContent>
            {accountTypes.map((type) => (
              <SelectItem key={type.value} value={type.value}>
                <div>
                  <div className="font-medium">{type.label}</div>
                  <div className="text-sm text-muted-foreground">{type.description}</div>
                </div>
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-5">
      <div className="space-y-2">
        <Label htmlFor="password">Password *</Label>
        <div className="relative">
          <Input
            id="password"
            name="password"
            type={showPassword ? "text" : "password"}
            placeholder="Create a strong password"
            className="pr-10"
            value={formData.password}
            onChange={handleInputChange}
            required
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Eye className="h-4 w-4 text-muted-foreground" />
            )}
          </Button>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="confirmPassword">Confirm Password *</Label>
        <div className="relative">
          <Input
            id="confirmPassword"
            name="confirmPassword"
            type={showConfirmPassword ? "text" : "password"}
            placeholder="Confirm your password"
            className="pr-10"
            value={formData.confirmPassword}
            onChange={handleInputChange}
            required
          />
          <Button
            type="button"
            variant="ghost"
            size="sm"
            className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
          >
            {showConfirmPassword ? (
              <EyeOff className="h-4 w-4 text-muted-foreground" />
            ) : (
              <Eye className="h-4 w-4 text-muted-foreground" />
            )}
          </Button>
        </div>
      </div>

      <div className="space-y-4 pt-4 border-t">
        <div className="flex items-start space-x-2">
          <Checkbox
            id="termsAccepted"
            name="termsAccepted"
            checked={formData.termsAccepted}
            onCheckedChange={(checked) => 
              setFormData(prev => ({ ...prev, termsAccepted: !!checked }))
            }
            required
          />
          <Label htmlFor="termsAccepted" className="text-sm leading-relaxed">
            I agree to the{" "}
            <Link to="/terms" className="text-emerald hover:text-emerald-dark">
              Terms of Service
            </Link>{" "}
            and{" "}
            <Link to="/privacy" className="text-emerald hover:text-emerald-dark">
              Privacy Policy
            </Link>
            *
          </Label>
        </div>

        <div className="flex items-start space-x-2">
          <Checkbox
            id="privacyAccepted"
            name="privacyAccepted"
            checked={formData.privacyAccepted}
            onCheckedChange={(checked) => 
              setFormData(prev => ({ ...prev, privacyAccepted: !!checked }))
            }
            required
          />
          <Label htmlFor="privacyAccepted" className="text-sm">
            I consent to the collection and processing of my personal data *
          </Label>
        </div>

        <div className="flex items-start space-x-2">
          <Checkbox
            id="marketingAccepted"
            name="marketingAccepted"
            checked={formData.marketingAccepted}
            onCheckedChange={(checked) => 
              setFormData(prev => ({ ...prev, marketingAccepted: !!checked }))
            }
          />
          <Label htmlFor="marketingAccepted" className="text-sm">
            I would like to receive marketing communications and updates
          </Label>
        </div>
      </div>
    </div>
  );

  const stepTitles = [
    "Personal Information",
    "Address & Account Type", 
    "Security & Agreements"
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="min-h-[calc(100vh-4rem)] flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8">
        <div className="w-full max-w-2xl space-y-6">
          {/* Header */}
          <div className="text-center">
            <div className="mx-auto w-12 h-12 bg-gradient-emerald rounded-full flex items-center justify-center mb-4">
              <CreditCard className="h-6 w-6 text-white" />
            </div>
            <h1 className="text-2xl font-bold text-foreground">Open Your Account</h1>
            <p className="text-muted-foreground mt-2">
              Step {currentStep} of 3: {stepTitles[currentStep - 1]}
            </p>
          </div>

          {/* Step Indicator */}
          {renderStepIndicator()}

          {/* Registration Form */}
          <BankingCard>
            <form onSubmit={handleSubmit} className="space-y-6">
              {currentStep === 1 && renderStep1()}
              {currentStep === 2 && renderStep2()}
              {currentStep === 3 && renderStep3()}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-4">
                {currentStep > 1 && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => setCurrentStep(currentStep - 1)}
                  >
                    Previous
                  </Button>
                )}
                
                <Button
                  type="submit"
                  className={`${currentStep === 1 ? 'ml-auto' : ''} btn-hero`}
                  disabled={isLoading}
                >
                  {currentStep < 3 ? "Continue" : (isLoading ? "Creating Account..." : "Create Account")}
                </Button>
              </div>
            </form>
          </BankingCard>

          {/* Security Notice */}
          <BankingCard variant="premium" className="text-center">
            <div className="flex items-center justify-center space-x-2 text-sm">
              <Shield className="h-4 w-4 text-emerald" />
              <span>Your information is protected with bank-grade encryption</span>
            </div>
          </BankingCard>

          {/* Sign In Link */}
          <p className="text-center text-sm text-muted-foreground">
            Already have an account?{" "}
            <Link
              to="/login"
              className="text-emerald hover:text-emerald-dark font-medium transition-banking"
            >
              Sign in here
            </Link>
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Register;