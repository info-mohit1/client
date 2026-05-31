import { Layout } from "@/components/layout/Layout";
import { useGetMyBookings, useCancelBooking, getGetMyBookingsQueryKey } from "@/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CalendarDays, Clock, MapPin } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { Link } from "wouter";

export default function MyBookings() {
  const { data: bookings, isLoading } = useGetMyBookings();
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const cancelBooking = useCancelBooking({
    mutation: {
      onSuccess: () => {
        toast({ title: "Booking cancelled", description: "Your booking has been cancelled successfully." });
        queryClient.invalidateQueries({ queryKey: getGetMyBookingsQueryKey() });
      },
      onError: (err: any) => {
        toast({ title: "Cancellation failed", description: err?.message || "Could not cancel booking", variant: "destructive" });
      }
    }
  });

  const handleCancel = (id: string) => {
    if (confirm("Are you sure you want to cancel this booking?")) {
      cancelBooking.mutate({ id });
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <h1 className="text-3xl font-bold tracking-tight mb-8">My Bookings</h1>

        {isLoading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardContent className="h-32 p-6" />
              </Card>
            ))}
          </div>
        ) : bookings && bookings.length > 0 ? (
          <div className="space-y-4">
            {bookings.map((booking) => (
              <Card key={booking._id} className="overflow-hidden">
                <div className="flex flex-col sm:flex-row">
                  <div className="sm:w-48 h-32 sm:h-auto shrink-0 relative bg-muted">
                    {booking.facility_image && (
                      <img 
                        src={booking.facility_image} 
                        alt={booking.facility_name} 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = "none";
                        }}
                      />
                    )}
                  </div>
                  <CardContent className="flex-1 p-6 flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-bold text-xl">{booking.facility_name}</h3>
                        <Badge variant={booking.status === "pending" ? "default" : "secondary"}>
                          {booking.status}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1.5">
                          <CalendarDays className="w-4 h-4" />
                          <span>{booking.booking_date}</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <Clock className="w-4 h-4" />
                          <span>{booking.time_slot} ({booking.hours} hr)</span>
                        </div>
                        <div className="font-semibold text-foreground">
                          ৳{booking.total_price}
                        </div>
                      </div>
                    </div>
                    <div className="flex flex-col sm:items-end gap-2 w-full sm:w-auto">
                      <Button asChild variant="outline" className="w-full sm:w-auto">
                        <Link href={`/facilities/${booking.facility_id}`}>View Facility</Link>
                      </Button>
                      {booking.status === "pending" && (
                        <Button 
                          variant="destructive" 
                          className="w-full sm:w-auto"
                          onClick={() => handleCancel(booking._id)}
                          disabled={cancelBooking.isPending}
                        >
                          Cancel Booking
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </div>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-slate-50 rounded-2xl border border-dashed">
            <h3 className="text-xl font-semibold mb-2">No bookings yet</h3>
            <p className="text-muted-foreground mb-6">You haven't booked any facilities yet.</p>
            <Button asChild>
              <Link href="/facilities">Find a Facility</Link>
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}
