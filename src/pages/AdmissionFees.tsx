import { Card } from "@/components/ui/card";
import { DollarSign } from "lucide-react";

const AdmissionFees = () => {
  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Fee Structure</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Transparent and affordable fee structure
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 mb-8">
              <div className="flex items-start gap-4 mb-6">
                <DollarSign className="h-8 w-8 text-accent flex-shrink-0" />
                <div>
                  <h2 className="text-3xl font-bold text-primary mb-4">Fee Information</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our fee structure is designed to be affordable while maintaining high standards 
                    of education. Fees vary by grade level and program. Please contact our admission 
                    office for detailed fee information and payment schedules.
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <div className="p-4 border border-border rounded-lg">
                  <h3 className="font-semibold text-primary mb-2">Payment Options</h3>
                  <p className="text-muted-foreground">
                    We offer flexible payment options including annual, semi-annual, and monthly 
                    payment plans to suit your convenience.
                  </p>
                </div>
                <div className="p-4 border border-border rounded-lg">
                  <h3 className="font-semibold text-primary mb-2">Fee Inclusions</h3>
                  <p className="text-muted-foreground">
                    Fees include tuition, library access, laboratory facilities, and basic 
                    co-curricular activities. Additional charges may apply for specialized 
                    programs and activities.
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-8">
              <h3 className="text-2xl font-bold text-primary mb-4">Contact for Details</h3>
              <p className="text-muted-foreground">
                For detailed fee structure and payment information, please contact our 
                admission office. We are happy to provide comprehensive information and 
                answer any questions you may have.
              </p>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AdmissionFees;

