import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const plans = [
  {
    name: "Client",
    price: "Free to Join",
    description: "Perfect for entrepreneurs and growing businesses to connect with top-tier talent for any project, big or small.",
    features: [
      "Post unlimited jobs",
      "Access a global talent pool",
      "Secure payments with milestone support",
      "Built-in collaboration tools",
      "Verified reviews and work history"
    ],
    isPopular: false,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "A tailored solution for large organizations requiring advanced features, compliance, and dedicated support.",
    features: [
      "All Client features, plus:",
      "Dedicated Enterprise account manager",
      "Advanced reporting and analytics",
      "Customized onboarding and training",
      "Worker classification & compliance services",
      "Enhanced security with SSO"
    ],
    isPopular: true,
  },
  {
    name: "Talent",
    price: "Free to Start",
    description: "For skilled professionals seeking to build their business, connect with quality clients, and work on their own terms.",
    features: [
      "Build a professional portfolio",
      "Get matched with ideal projects",
      "Flexible and secure payment protection",
      "Control your own rates and schedule",
      "Access to skill-building resources"
    ],
    isPopular: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="w-full py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-center justify-center space-y-4 text-center">
          <div className="inline-block rounded-lg bg-secondary px-3 py-1 text-sm shadow-md">Pricing</div>
          <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline">Flexible Plans for Everyone</h2>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Choose the plan that's right for you. Get started for free and unlock a world of possibilities, with transparent pricing and no hidden fees.
          </p>
        </div>
        <div className="mx-auto grid grid-cols-1 gap-8 py-12 sm:grid-cols-2 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Card key={plan.name} className={`relative flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/20 ${plan.isPopular ? 'border-primary ring-2 ring-primary' : ''}`}>
              {plan.isPopular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground shadow-lg">
                  Most Popular
                </div>
              )}
              <CardHeader className="pt-8">
                <CardTitle>{plan.name}</CardTitle>
                <CardDescription>{plan.description}</CardDescription>
                <div className="text-4xl font-bold pt-4">{plan.price}</div>
              </CardHeader>
              <CardContent className="flex-1">
                <ul className="space-y-2">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center">
                      <Check className="mr-2 h-4 w-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button className="w-full shadow-md hover:shadow-lg transition-shadow" variant={plan.isPopular ? "default" : "outline"}>
                  {plan.name === 'Enterprise' ? 'Contact Sales' : 'Get Started'}
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
