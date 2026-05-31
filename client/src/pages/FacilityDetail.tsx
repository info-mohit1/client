import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { useGetFacility, useCreateBooking, getGetFacilityQueryKey, getGetMyBookingsQueryKey } from "@/api";
import { useParams, useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { MapPin, Users, Info, CalendarDays, Clock, Tag, ArrowLeft } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { useUser } from "@clerk/react";

export default function FacilityDetail() {
  const params = useParams();
  const id = params.id as string;
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const { isSignedIn } = useUser();
  
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);

  const { data: facility, isLoading } = useGetFacility(id, {
    query: {
      enabled: !!id,
      queryKey: getGetFacilityQueryKey(id)
    }
  });

  const createBooking = useCreateBooking({
    mutation: {
      onSuccess: () => {
        toast({ title: "Booking successful!", description: "Your slot has been reserved." });
        queryClient.invalidateQueries({ queryKey: getGetMyBookingsQueryKey() });
        queryClient.invalidateQueries({ queryKey: getGetFacilityQueryKey(id) });
        setLocation("/bookings");
      },
      onError: (err: any) => {
        toast({ title: "Booking failed", description: err?.message || "Could not complete booking", variant: "destructive" });
      }
    }
  });

  const handleBook = () => {
    if (!isSignedIn) {
      toast({ title: "Please sign in", description: "You need to be signed in to book a facility." });
      setLocation("/sign-in");
      return;
    }
    if (!selectedSlot) return;
    
    createBooking.mutate({
      data: {
        facility_id: id,
        booking_date: format(selectedDate, "yyyy-MM-dd"),
        time_slot: selectedSlot,
        hours: 1 // default 1 hr for now
      }
    });
  };

  if (isLoading) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-8">
          <Skeleton className="h-8 w-32 mb-6" />
          <Skeleton className="w-full aspect-[21/9] rounded-2xl mb-8" />
          <div className="grid md:grid-cols-3 gap-8">
            <div className="md:col-span-2 space-y-6">
              <Skeleton className="h-10 w-3/4" />
              <Skeleton className="h-6 w-1/4" />
              <Skeleton className="h-32 w-full" />
            </div>
            <Skeleton className="h-[400px] w-full" />
          </div>
        </div>
      </Layout>
    );
  }

  if (!facility) {
    return (
      <Layout>
        <div className="container mx-auto px-4 py-24 text-center">
          <h2 className="text-2xl font-bold mb-4">Facility not found</h2>
          <Button onClick={() => setLocation("/facilities")}>Back to Facilities</Button>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="container mx-auto px-4 py-6">
        <Button variant="ghost" onClick={() => setLocation("/facilities")} className="mb-6 -ml-4 text-muted-foreground">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to list
        </Button>
        
        <div className="relative w-full aspect-[21/9] max-h-[500px] rounded-3xl overflow-hidden mb-10 bg-slate-100">
          <img 
            src={facility.image || "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?q=80&w=1200&auto=format&fit=crop"} 
            alt={facility.name} 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          <div className="md:col-span-2 space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-3">
                <Badge variant="secondary" className="bg-primary/10 text-primary hover:bg-primary/20">{facility.facility_type}</Badge>
              </div>
              <h1 className="text-4xl font-bold tracking-tight mb-4">{facility.name}</h1>
              <div className="flex flex-wrap gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span>{facility.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5" />
                  <span>Capacity: {facility.capacity}</span>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-semibold flex items-center gap-2">
                <Info className="h-5 w-5 text-primary" /> About
              </h3>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                {facility.description}
              </p>
            </div>
          </div>

          <div className="md:col-span-1">
            <Card className="sticky top-24 border shadow-sm">
              <CardContent className="p-6 space-y-6">
                <div className="flex justify-between items-end border-b pb-4">
                  <div>
                    <p className="text-sm text-muted-foreground font-medium mb-1">Price</p>
                    <p className="text-3xl font-bold text-primary">৳{facility.price_per_hour}<span className="text-lg text-muted-foreground font-normal">/hr</span></p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-semibold text-sm uppercase tracking-wider text-muted-foreground">Available Slots</h4>
                  
                  {facility.available_slots && facility.available_slots.length > 0 ? (
                    <div className="grid grid-cols-2 gap-2">
                      {facility.available_slots.map((slot) => (
                        <Button
                          key={slot}
                          variant={selectedSlot === slot ? "default" : "outline"}
                          className={`w-full ${selectedSlot === slot ? "ring-2 ring-primary ring-offset-2" : ""}`}
                          onClick={() => setSelectedSlot(slot)}
                        >
                          {slot}
                        </Button>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-slate-50 p-4 text-center rounded-lg text-sm text-muted-foreground border">
                      No slots available for booking.
                    </div>
                  )}
                </div>

                <div className="pt-4">
                  <Button 
                    className="w-full h-12 text-lg font-semibold" 
                    disabled={!selectedSlot || createBooking.isPending}
                    onClick={handleBook}
                  >
                    {createBooking.isPending ? "Booking..." : "Book Now"}
                  </Button>
                  {!isSignedIn && (
                    <p className="text-xs text-center text-muted-foreground mt-3">
                      You will be asked to login first.
                    </p>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
