import { useState, useEffect } from "react";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { z } from "zod";
import {
  Loader2,
  Mountain,
  ArrowLeft,
  ArrowRight,
  Check
} from "lucide-react";

import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/lib/supabase";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { useToast } from "@/hooks/use-toast";
import { CategorySelector } from "@/components/auth/CategorySelector";
import { CategoryOnboardingForm } from "@/components/auth/CategoryOnboardingForm";
import type { BusinessCategory, CategoryDetails } from "@/types/profile";

// --- Schema & Types ---

const authSchema = z.object({
  email: z.string().email("Invalid email address"),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

type SignUpStep = "credentials" | "category" | "details";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [signUpStep, setSignUpStep] = useState<SignUpStep>("credentials");

  // Credentials State
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [userType, setUserType] = useState<"individual" | "company">("individual");

  // Category State
  const [businessCategory, setBusinessCategory] = useState<BusinessCategory | null>(null);
  const [categoryDetails, setCategoryDetails] = useState<CategoryDetails>({});

  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<{ email?: string; password?: string }>({});

  const { signIn, signUp, user } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const { toast } = useToast();

  const from = location.state?.from?.pathname || "/dashboard";

  // Redirect if already logged in
  useEffect(() => {
    if (user) {
      navigate(from, { replace: true });
    }
  }, [user, navigate, from]);

  const validateCredentials = () => {
    try {
      authSchema.parse({ email, password });
      setErrors({});
      return true;
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: { email?: string; password?: string } = {};
        error.errors.forEach((err) => {
          if (err.path[0] === "email") fieldErrors.email = err.message;
          if (err.path[0] === "password") fieldErrors.password = err.message;
        });
        setErrors(fieldErrors);
      }
      return false;
    }
  };

  const handleCredentialsNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateCredentials()) {
      setSignUpStep("category");
    }
  };

  const handleCategoryNext = () => {
    if (!businessCategory) {
      toast({
        title: "Select a Category",
        description: "Please select your business category to continue.",
        variant: "destructive",
      });
      return;
    }
    setSignUpStep("details");
  };

  const handleSignUp = async () => {
    setLoading(true);

    try {
      const { error } = await signUp(email, password, {
        full_name: fullName,
        user_type: userType,
        business_category: businessCategory || undefined,
        category_details: categoryDetails,
      });

      if (error) {
        if (error.message.includes("already registered")) {
          toast({
            title: "Account Exists",
            description: "This email is already registered. Please sign in instead.",
            variant: "destructive",
          });
          setIsLogin(true);
          setSignUpStep("credentials");
        } else {
          toast({
            title: "Sign Up Failed",
            description: error.message,
            variant: "destructive",
          });
        }
      } else {
        // Update profile with business category and details manually if needed
        // to ensure all fields are persisted correctly
        if (businessCategory) {
          const { data: { user: newUser } } = await supabase.auth.getUser();
          if (newUser) {
            await supabase
              .from("profiles")
              .update({
                business_category: businessCategory,
                // Ensure no undefined values are passed to JSONB
                category_details: JSON.parse(JSON.stringify(categoryDetails)),
                company_name: userType === "company" ? companyName : null,
              })
              .eq("id", newUser.id);
          }
        }

        toast({
          title: "Account Created!",
          description: "Welcome to OreX. Your account has been created.",
        });
        navigate(from, { replace: true });
      }
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateCredentials()) return;

    setLoading(true);

    try {
      const { error } = await signIn(email, password);
      if (error) {
        toast({
          title: "Login Failed",
          description: error.message === "Invalid login credentials"
            ? "Invalid email or password. Please try again."
            : error.message,
          variant: "destructive",
        });
      } else {
        toast({
          title: "Welcome back!",
          description: "You have successfully logged in.",
        });
        navigate(from, { replace: true });
      }
    } finally {
      setLoading(false);
    }
  };

  const renderStepIndicator = () => {
    const steps = [
      { key: "credentials", label: "Account" },
      { key: "category", label: "Category" },
      { key: "details", label: "Details" },
    ];

    return (
      <div className="flex items-center justify-center mb-6">
        {steps.map((step, index) => (
          <div key={step.key} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${signUpStep === step.key
                ? "bg-primary text-primary-foreground"
                : steps.findIndex((s) => s.key === signUpStep) > index
                  ? "bg-primary/20 text-primary"
                  : "bg-muted text-muted-foreground"
                }`}
            >
              {steps.findIndex((s) => s.key === signUpStep) > index ? (
                <Check className="h-4 w-4" />
              ) : (
                index + 1
              )}
            </div>
            {index < steps.length - 1 && (
              <div
                className={`w-12 h-0.5 ${steps.findIndex((s) => s.key === signUpStep) > index
                  ? "bg-primary"
                  : "bg-muted"
                  }`}
              />
            )}
          </div>
        ))}
      </div>
    );
  };

  const renderSignUpContent = () => {
    switch (signUpStep) {
      case "credentials":
        return (
          <form onSubmit={handleCredentialsNext} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Full Name</Label>
              <Input
                id="fullName"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="John Doe"
                required
              />
            </div>

            <div className="space-y-2">
              <Label>Account Type</Label>
              <RadioGroup
                value={userType}
                onValueChange={(value) => setUserType(value as "individual" | "company")}
                className="flex gap-4"
              >
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="individual" id="individual" />
                  <Label htmlFor="individual" className="cursor-pointer">Individual</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="company" id="company" />
                  <Label htmlFor="company" className="cursor-pointer">Company</Label>
                </div>
              </RadioGroup>
            </div>

            {userType === "company" && (
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Mining Corp Ltd"
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className={errors.email ? "border-destructive" : ""}
              />
              {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className={errors.password ? "border-destructive" : ""}
              />
              {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
            </div>

            <Button type="submit" className="w-full">
              Continue <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </form>
        );

      case "category":
        return (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h3 className="font-semibold">What best describes you?</h3>
              <p className="text-sm text-muted-foreground">
                This helps us customize your experience
              </p>
            </div>
            <CategorySelector value={businessCategory} onChange={setBusinessCategory} />
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSignUpStep("credentials")}
                className="flex-1"
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button type="button" onClick={handleCategoryNext} className="flex-1">
                Continue <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </div>
        );

      case "details":
        return (
          <div className="space-y-4">
            <div className="text-center mb-4">
              <h3 className="font-semibold">Tell us more about your business</h3>
              <p className="text-sm text-muted-foreground">
                This information helps match you with the right opportunities
              </p>
            </div>
            {businessCategory && (
              <CategoryOnboardingForm
                category={businessCategory}
                details={categoryDetails}
                onChange={setCategoryDetails}
              />
            )}
            <div className="flex gap-3 pt-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => setSignUpStep("category")}
                className="flex-1"
              >
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button
                type="button"
                onClick={handleSignUp}
                className="flex-1"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Creating...
                  </>
                ) : (
                  <>
                    Create Account <Check className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </div>
        );
    }
  };

  // Prevent render if redirecting
  if (user) {
    return null;
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-background px-4 py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-2 mb-4">
            <Mountain className="h-10 w-10 text-primary" />
            <span className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600">OreX</span>
          </div>
          <p className="text-muted-foreground">
            {isLogin
              ? "Welcome back! Sign in to your account."
              : signUpStep === "credentials"
                ? "Create your account to get started."
                : signUpStep === "category"
                  ? "Select your business category."
                  : "Complete your profile."}
          </p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          {!isLogin && renderStepIndicator()}

          {isLogin ? (
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className={errors.email ? "border-destructive" : ""}
                />
                {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className={errors.password ? "border-destructive" : ""}
                />
                {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
              </div>

              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Signing in...
                  </>
                ) : (
                  "Sign In"
                )}
              </Button>
            </form>
          ) : (
            renderSignUpContent()
          )}

          <div className="mt-6 text-center">
            <button
              type="button"
              onClick={() => {
                setIsLogin(!isLogin);
                setSignUpStep("credentials");
                setErrors({});
                setBusinessCategory(null);
                setCategoryDetails({});
              }}
              className="text-sm text-primary hover:underline"
            >
              {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
            </button>
          </div>
        </div>

        <p className="text-center text-sm text-muted-foreground mt-4">
          <Link to="/" className="hover:text-primary">← Back to home</Link>
        </p>
      </div>
    </div>
  );
}