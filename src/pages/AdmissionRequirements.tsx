import { Card } from "@/components/ui/card";
import { FileText, CheckCircle } from "lucide-react";

const AdmissionRequirements = () => {
  const requirements = [
    "Completed application form",
    "Birth certificate",
    "Previous academic records",
    "Transfer certificate (if applicable)",
    "Passport size photographs",
    "Medical certificate",
    "Parent/Guardian identification documents",
  ];

  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Admission Requirements</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Documents and prerequisites for admission
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 mb-8">
              <h2 className="text-3xl font-bold text-primary mb-6">Required Documents</h2>
              <div className="space-y-3">
                {requirements.map((req, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-accent mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">{req}</p>
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-8">
              <div className="flex items-start gap-4">
                <FileText className="h-8 w-8 text-accent flex-shrink-0" />
                <div>
                  <h3 className="text-2xl font-bold text-primary mb-4">Additional Information</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Please ensure all documents are properly attested and submitted along with 
                    the application form. For international students, additional documentation 
                    may be required. Contact our admission office for specific requirements 
                    based on the grade level.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdmissionRequirements;

