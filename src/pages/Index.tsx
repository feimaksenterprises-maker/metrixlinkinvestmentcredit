import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { 
  ArrowRight, 
  Shield, 
  Smartphone, 
  CreditCard, 
  PiggyBank, 
  TrendingUp,
  Users,
  Award,
  CheckCircle
} from "lucide-react";
import BankingCard from "@/components/BankingCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import bankingHero from "@/assets/banking-hero.jpg";

const Index = () => {
  const features = [
    {
      icon: Shield,
      title: "Bank-Grade Security",
      description: "Your money and data are protected with industry-leading encryption and multi-factor authentication.",
    },
    {
      icon: Smartphone,
      title: "Mobile Banking",
      description: "Access your accounts anywhere with our award-winning mobile app and USSD banking.",
    },
    {
      icon: CreditCard,
      title: "M-Pesa Integration",
      description: "Instant deposits and withdrawals through M-Pesa with real-time balance updates.",
    },
    {
      icon: TrendingUp,
      title: "Investment Services", 
      description: "Grow your wealth with our expert-managed portfolios and competitive interest rates.",
    },
  ];

  const services = [
    {
      title: "Personal Banking",
      description: "Savings, current accounts, and personal loans tailored for individuals.",
      icon: Users,
      href: "/personal",
    },
    {
      title: "Business Banking",
      description: "Corporate accounts, business loans, and merchant services for enterprises.",
      icon: Award,
      href: "/business",
    },
    {
      title: "Investment Banking",
      description: "Wealth management, portfolio advisory, and capital market services.",
      icon: TrendingUp,
      href: "/investment",
    },
  ];

  const benefits = [
    "Free account opening with zero minimum balance",
    "24/7 customer support in English and Kiswahili",
    "Competitive interest rates on savings and deposits",
    "Instant M-Pesa integration and mobile money services",
    "Branch network across Kenya and East Africa",
    "International banking and forex services",
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-hero">
        <div className="absolute inset-0">
          <img
            src={bankingHero}
            alt="MetrixLink Investment Credit"
            className="w-full h-full object-cover opacity-20"
          />
        </div>
        
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-6 lg:text-left lg:mx-0">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl lg:text-5xl xl:text-6xl">
                Banking that moves{" "}
                <span className="text-emerald-light">with you</span>
              </h1>
              
              <p className="mt-6 text-lg text-white/90 sm:max-w-xl sm:mx-auto lg:mx-0">
                Experience the future of banking with MetrixLink Investment Credit. 
                Secure, innovative, and designed for the modern Kenyan lifestyle.
              </p>
              
              <div className="mt-8 sm:max-w-lg sm:mx-auto sm:text-center lg:text-left lg:mx-0">
                <div className="flex flex-col sm:flex-row gap-4">
                  <Link to="/register">
                    <Button size="lg" className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 font-semibold">
                      Open Account Today
                      <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                  </Link>
                  
                  <Link to="/login">
                    <Button 
                      variant="outline" 
                      size="lg" 
                      className="w-full sm:w-auto border-white text-white hover:bg-white/10"
                    >
                      Sign In
                    </Button>
                  </Link>
                </div>
              </div>
            </div>
            
            <div className="mt-12 lg:mt-0 lg:col-span-6">
              <div className="lg:flex lg:items-center lg:justify-center lg:h-full">
                <BankingCard variant="premium" className="max-w-md mx-auto">
                  <div className="p-6">
                    <div className="text-center">
                      <h3 className="text-lg font-semibold text-card-foreground mb-4">
                        Ready to get started?
                      </h3>
                      <div className="space-y-3 text-sm text-muted-foreground">
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-emerald" />
                          <span>Open account in 5 minutes</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-emerald" />
                          <span>No minimum balance required</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-emerald" />
                          <span>Instant M-Pesa integration</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </BankingCard>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Why choose MetrixLink Investment Credit?
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              We combine cutting-edge technology with personalized service to deliver 
              the banking experience you deserve.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature) => {
              const IconComponent = feature.icon;
              return (
                <BankingCard key={feature.title} hover className="text-center">
                  <div className="w-12 h-12 bg-emerald/10 rounded-lg flex items-center justify-center mx-auto mb-4">
                    <IconComponent className="h-6 w-6 text-emerald" />
                  </div>
                  <h3 className="text-lg font-semibold text-card-foreground mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </BankingCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* M-Pesa Integration Section */}
      <section className="py-24 bg-emerald/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div>
              <div className="w-16 h-16 bg-emerald/10 rounded-2xl flex items-center justify-center mb-6">
                <Smartphone className="h-8 w-8 text-emerald" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Seamless M-Pesa Integration
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Experience instant deposits and withdrawals with our native M-Pesa integration. 
                Your transactions are processed in real-time with bank-grade security.
              </p>
              
              <div className="mt-8 space-y-4">
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald flex-shrink-0" />
                  <span className="text-muted-foreground">Instant STK Push payments</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald flex-shrink-0" />
                  <span className="text-muted-foreground">Real-time balance updates</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald flex-shrink-0" />
                  <span className="text-muted-foreground">Transaction history tracking</span>
                </div>
                <div className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 text-emerald flex-shrink-0" />
                  <span className="text-muted-foreground">Secure callback verification</span>
                </div>
              </div>

              <div className="mt-8">
                <Link to="/register">
                  <Button size="lg" className="btn-hero">
                    Try M-Pesa Banking
                    <Smartphone className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="mt-12 lg:mt-0">
              <BankingCard variant="premium" className="max-w-md mx-auto">
                <div className="p-6">
                  <div className="text-center mb-6">
                    <div className="w-12 h-12 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-4">
                      <Smartphone className="h-6 w-6 text-emerald" />
                    </div>
                    <h3 className="text-lg font-semibold text-card-foreground">
                      M-Pesa Deposit
                    </h3>
                    <p className="text-sm text-muted-foreground mt-2">
                      Demo interface - actual payments require login
                    </p>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="text-sm font-medium text-card-foreground">Amount (KES)</label>
                      <div className="mt-1 relative">
                        <input 
                          type="text" 
                          placeholder="1,000" 
                          className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                          disabled
                        />
                      </div>
                    </div>
                    
                    <div>
                      <label className="text-sm font-medium text-card-foreground">Phone Number</label>
                      <div className="mt-1">
                        <input 
                          type="text" 
                          placeholder="0712345678" 
                          className="w-full px-3 py-2 border border-border rounded-md bg-background text-foreground"
                          disabled
                        />
                      </div>
                    </div>
                    
                    <Button className="w-full btn-hero" disabled>
                      <Smartphone className="mr-2 h-4 w-4" />
                      Pay with M-Pesa
                    </Button>
                  </div>
                  
                  <div className="mt-4 text-xs text-muted-foreground text-center">
                    <p>Powered by Safaricom M-Pesa API</p>
                  </div>
                </div>
              </BankingCard>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Banking Solutions for Everyone
            </h2>
            <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
              From individuals to large enterprises, we have the right banking 
              products to help you achieve your financial goals.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {services.map((service) => {
              const IconComponent = service.icon;
              return (
                <Link key={service.title} to={service.href}>
                  <BankingCard hover className="h-full">
                    <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                      <IconComponent className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-card-foreground mb-3">
                      {service.title}
                    </h3>
                    <p className="text-muted-foreground mb-4">
                      {service.description}
                    </p>
                    <div className="flex items-center text-emerald font-medium">
                      Learn more
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </div>
                  </BankingCard>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-24 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-2 lg:gap-16 lg:items-center">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
                Banking benefits that matter to you
              </h2>
              <p className="mt-6 text-lg text-muted-foreground">
                Join thousands of satisfied customers who trust MetrixLink 
                Investment Credit for their financial needs.
              </p>
              
              <div className="mt-8">
                <Link to="/register">
                  <Button size="lg" className="btn-hero">
                    Start Banking Today
                    <ArrowRight className="ml-2 h-5 w-5" />
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="mt-12 lg:mt-0">
              <div className="space-y-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="h-5 w-5 text-emerald flex-shrink-0 mt-0.5" />
                    <span className="text-muted-foreground">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-hero">
        <div className="mx-auto max-w-4xl text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to experience better banking?
          </h2>
          <p className="mt-6 text-lg text-white/90">
            Join MetrixLink Investment Credit today and discover what modern banking should be.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/register">
              <Button 
                size="lg" 
                className="w-full sm:w-auto bg-white text-primary hover:bg-white/90 font-semibold"
              >
                Open Your Account
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link to="/contact">
              <Button 
                variant="outline" 
                size="lg" 
                className="w-full sm:w-auto border-white text-white hover:bg-white/10"
              >
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
