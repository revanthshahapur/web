import { Card } from "@/components/ui/card";
import { FileText, Building2, Users, Award } from "lucide-react";

const MandatoryDisclosure = () => {
  const disclosures = [
    {
      title: "General Information",
      items: [
        "Name of the School: Sree Vijaya PU College & Public School",
        "Affiliation Number: 831492",
        "School Code: As per CBSE",
        "Complete Address: Honnali Taluk, Davanagere District",
      ],
      icon: Building2,
    },
    {
      title: "Management Information",
      items: [
        "Name of Trust/Society: Sree Vijaya Educational Trust",
        "Year of Establishment: As per records",
        "Registration Details: Registered under applicable laws",
      ],
      icon: Users,
    },
    {
      title: "Academic Information",
      items: [
        "CBSE Affiliation: Yes",
        "Classes: From Kindergarten to PU College",
        "Streams Offered: Science and Commerce",
        "Academic Year: As per CBSE calendar",
      ],
      icon: Award,
    },
  ];

  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Mandatory Public Disclosure</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Transparency and accountability in education
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <Card className="p-8 mb-8">
              <div className="flex items-start gap-4 mb-6">
                <FileText className="h-8 w-8 text-accent flex-shrink-0" />
                <div>
                  <h2 className="text-3xl font-bold text-primary mb-4">Public Disclosure</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    As per CBSE guidelines, we provide comprehensive information about our 
                    institution, management, academic programs, facilities, and other relevant 
                    details for the benefit of parents, students, and stakeholders.
                  </p>
                </div>
              </div>
            </Card>

            <div className="space-y-6">
              {disclosures.map((disclosure, index) => {
                const Icon = disclosure.icon;
                return (
                  <Card key={index} className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="h-6 w-6 text-accent" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-primary mb-4">
                          {disclosure.title}
                        </h3>
                        <ul className="space-y-2">
                          {disclosure.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="text-muted-foreground flex items-start">
                              <span className="mr-2">•</span>
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>

            <Card className="p-8 mt-8">
              <h3 className="text-2xl font-bold text-primary mb-4">Additional Information</h3>
              <p className="text-muted-foreground leading-relaxed">
                For detailed information about fees, facilities, staff qualifications, and other 
                aspects of our institution, please contact our administrative office. We are 
                committed to maintaining transparency and providing all necessary information 
                to stakeholders.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default MandatoryDisclosure;

