import { Card } from "@/components/ui/card";
import heroImage from "@/assets/hero-banner1.jpg";
import studentsImage from "@/assets/students-learning.jpg";
import priceDistributionImage from "@/assets/price distrbution.jpg";
import Activity from "@/assets/activity.jpg";

const Gallery = () => {
  const galleryItems = [
    { id: 1, image: heroImage, title: "School Campus", category: "Campus" },
    { id: 2, image: studentsImage, title: "Students Learning", category: "Academics" },
    { id: 3, image: priceDistributionImage, title: "Our Leadership", category: "Staff" },
    { id: 4, image: heroImage, title: "Sports Day", category: "Events" },
    { id: 5, image: studentsImage, title: "Science Lab", category: "Facilities" },
    { id: 6, image: Activity, title: "Annual Day", category: "Events" },
    { id: 7, image: heroImage, title: "Library", category: "Facilities" },
    { id: 8, image: studentsImage, title: "Art Class", category: "Activities" },
  ];

  return (
    <div className="min-h-screen">
      {/* Page Header */}
      <section className="py-16 bg-gradient-navy text-primary-foreground">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Gallery</h1>
          <p className="text-xl max-w-2xl mx-auto text-primary-foreground/90">
            Explore our campus, events, and student activities
          </p>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 bg-background">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {galleryItems.map((item) => (
              <Card 
                key={item.id} 
                className="overflow-hidden group cursor-pointer hover:shadow-lg transition-all"
              >
                <div className="relative overflow-hidden aspect-square">
                  <img 
                    src={item.image} 
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                    <div className="p-4 text-primary-foreground">
                      <h3 className="font-semibold text-lg">{item.title}</h3>
                      <p className="text-sm text-accent">{item.category}</p>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Gallery;
