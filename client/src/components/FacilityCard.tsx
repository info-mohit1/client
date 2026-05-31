import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, Users } from "lucide-react";
import { Link } from "wouter";
import type { Facility } from "@/api";

export function FacilityCard({ facility }: { facility: Facility }) {
  return (
    <Link href={`/facilities/${facility._id}`}>
      <Card className="overflow-hidden hover-elevate transition-all duration-300 cursor-pointer group h-full flex flex-col">
        <div className="aspect-[4/3] relative overflow-hidden bg-muted">
          <img 
            src={facility.image || "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=600&auto=format&fit=crop"} 
            alt={facility.name} 
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
            onError={(e) => {
              (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=600&auto=format&fit=crop";
            }}
          />
          <div className="absolute top-3 left-3">
            <Badge variant="secondary" className="bg-white/90 text-slate-900 backdrop-blur-sm border-none shadow-sm font-semibold">
              {facility.facility_type}
            </Badge>
          </div>
        </div>
        <CardHeader className="p-4 pb-2">
          <div className="flex justify-between items-start gap-2">
            <h3 className="font-bold text-lg line-clamp-1 group-hover:text-primary transition-colors">{facility.name}</h3>
            <span className="font-bold text-primary whitespace-nowrap">৳{facility.price_per_hour}/hr</span>
          </div>
        </CardHeader>
        <CardContent className="p-4 pt-0 flex-grow">
          <div className="flex flex-col gap-2 text-sm text-muted-foreground mt-2">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-4 h-4 shrink-0" />
              <span className="line-clamp-1">{facility.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-4 h-4 shrink-0" />
              <span>Capacity: {facility.capacity}</span>
            </div>
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 border-t mt-auto">
          <div className="w-full flex items-center justify-between text-sm mt-3">
            <span className="text-muted-foreground">{facility.available_slots?.length || 0} slots available</span>
            <span className="text-primary font-medium group-hover:underline">Book Now</span>
          </div>
        </CardFooter>
      </Card>
    </Link>
  );
}
