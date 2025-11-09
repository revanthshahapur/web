import { Card } from "@/components/ui/card";
import { Library, BookOpen, BookMarked } from "lucide-react";

const ResourcesLibrary = () => {
  return (
    <div className="min-h-screen">
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Library</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Extensive collection of books and resources
          </p>
        </div>
      </section>

      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Card className="p-8 mb-8">
              <div className="flex items-start gap-4 mb-6">
                <Library className="h-8 w-8 text-accent flex-shrink-0" />
                <div>
                  <h2 className="text-3xl font-bold text-primary mb-4">Library Resources</h2>
                  <p className="text-muted-foreground leading-relaxed">
                    Our library houses an extensive collection of books, journals, reference 
                    materials, and digital resources to support learning and research. Students 
                    have access to a wide range of academic and recreational reading materials.
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div className="p-4 border border-border rounded-lg">
                  <BookOpen className="h-6 w-6 text-accent mb-2" />
                  <h3 className="font-semibold text-primary mb-2">Academic Books</h3>
                  <p className="text-muted-foreground text-sm">
                    Comprehensive collection of textbooks and reference materials for all subjects
                  </p>
                </div>
                <div className="p-4 border border-border rounded-lg">
                  <BookMarked className="h-6 w-6 text-accent mb-2" />
                  <h3 className="font-semibold text-primary mb-2">Digital Resources</h3>
                  <p className="text-muted-foreground text-sm">
                    Access to online databases, e-books, and digital learning resources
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

export default ResourcesLibrary;

