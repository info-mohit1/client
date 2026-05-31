import { Layout } from "@/components/layout/Layout";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useCreateFacility, getGetMyFacilitiesQueryKey } from "@/api";
import { useToast } from "@/hooks/use-toast";
import { useLocation, Link } from "wouter";
import { useQueryClient } from "@tanstack/react-query";
import { ArrowLeft } from "lucide-react";

const facilitySchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  facility_type: z.string().min(1, "Please select a facility type"),
  image: z.string().url("Must be a valid URL"),
  location: z.string().min(5, "Location must be at least 5 characters"),
  price_per_hour: z.coerce.number().min(0, "Price must be positive"),
  capacity: z.coerce.number().min(1, "Capacity must be at least 1"),
  available_slots: z.string().min(1, "Please provide at least one slot"),
  description: z.string().min(10, "Description must be at least 10 characters"),
});

export default function AddFacility() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const queryClient = useQueryClient();

  const form = useForm<z.infer<typeof facilitySchema>>({
    resolver: zodResolver(facilitySchema),
    defaultValues: {
      name: "",
      facility_type: "",
      image: "",
      location: "",
      price_per_hour: 0,
      capacity: 1,
      available_slots: "09:00 AM, 10:00 AM, 11:00 AM",
      description: "",
    },
  });

  const createFacility = useCreateFacility({
    mutation: {
      onSuccess: () => {
        toast({ title: "Facility listed successfully!" });
        queryClient.invalidateQueries({ queryKey: getGetMyFacilitiesQueryKey() });
        setLocation("/manage");
      },
      onError: (err: any) => {
        toast({ title: "Failed to list facility", description: err?.message, variant: "destructive" });
      }
    }
  });

  const onSubmit = (values: z.infer<typeof facilitySchema>) => {
    const slotsArray = values.available_slots.split(",").map(s => s.trim()).filter(Boolean);
    
    createFacility.mutate({
      data: {
        ...values,
        available_slots: slotsArray,
      }
    });
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <Button variant="ghost" asChild className="mb-6 -ml-4 text-muted-foreground">
          <Link href="/manage">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to Manage
          </Link>
        </Button>
        
        <div className="bg-white rounded-2xl shadow-sm border p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold tracking-tight mb-2">List New Facility</h1>
            <p className="text-muted-foreground">Add your venue to SportNest to start receiving bookings.</p>
          </div>

          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <FormField
                  control={form.control}
                  name="name"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Facility Name</FormLabel>
                      <FormControl>
                        <Input placeholder="e.g. Bashundhara Kings Arena" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="facility_type"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Sport Type</FormLabel>
                      <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                          <SelectTrigger>
                            <SelectValue placeholder="Select a sport" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="Football">Football</SelectItem>
                          <SelectItem value="Badminton">Badminton</SelectItem>
                          <SelectItem value="Swimming">Swimming</SelectItem>
                          <SelectItem value="Tennis">Tennis</SelectItem>
                          <SelectItem value="Basketball">Basketball</SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="price_per_hour"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Price per Hour (৳)</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="capacity"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Max Capacity</FormLabel>
                      <FormControl>
                        <Input type="number" {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Address</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 123 Sports Avenue, Dhaka" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="image"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Image URL</FormLabel>
                    <FormControl>
                      <Input placeholder="https://..." {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="available_slots"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Available Time Slots (comma-separated)</FormLabel>
                    <FormControl>
                      <Input placeholder="e.g. 08:00 AM, 09:00 AM, 10:00 AM" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Describe your facility, amenities, and any rules..." 
                        rows={5}
                        {...field} 
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="pt-4 border-t flex justify-end">
                <Button type="submit" size="lg" disabled={createFacility.isPending}>
                  {createFacility.isPending ? "Creating Listing..." : "List Facility"}
                </Button>
              </div>
            </form>
          </Form>
        </div>
      </div>
    </Layout>
  );
}
