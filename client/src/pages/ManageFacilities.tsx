import { Layout } from "@/components/layout/Layout";
import { useGetMyFacilities, useDeleteFacility, getGetMyFacilitiesQueryKey, useUpdateFacility } from "@/api";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Link } from "wouter";
import { useToast } from "@/hooks/use-toast";
import { useQueryClient } from "@tanstack/react-query";
import { Edit, Trash2, Plus, MapPin, Users } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";

export default function ManageFacilities() {
  const { data: facilities, isLoading } = useGetMyFacilities();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [editingId, setEditingId] = useState<string | null>(null);

  const deleteFacility = useDeleteFacility({
    mutation: {
      onSuccess: () => {
        toast({ title: "Facility deleted" });
        queryClient.invalidateQueries({ queryKey: getGetMyFacilitiesQueryKey() });
      },
      onError: (err: any) => {
        toast({ title: "Failed to delete", description: err?.message, variant: "destructive" });
      }
    }
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this facility? This action cannot be undone.")) {
      deleteFacility.mutate({ id });
    }
  };

  return (
    <Layout>
      <div className="container mx-auto px-4 py-12">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Manage Facilities</h1>
            <p className="text-muted-foreground mt-1">Manage your listed properties and venues.</p>
          </div>
          <Button asChild className="gap-2">
            <Link href="/add-facility">
              <Plus className="w-4 h-4" /> Add New Facility
            </Link>
          </Button>
        </div>

        {isLoading ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="animate-pulse h-64" />
            ))}
          </div>
        ) : facilities && facilities.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {facilities.map((facility) => (
              <Card key={facility._id} className="overflow-hidden flex flex-col">
                <div className="aspect-video relative bg-muted">
                  <img src={facility.image} alt={facility.name} className="w-full h-full object-cover" />
                </div>
                <CardContent className="p-5 flex-grow">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="font-bold text-xl line-clamp-1">{facility.name}</h3>
                    <span className="font-semibold text-primary">৳{facility.price_per_hour}/hr</span>
                  </div>
                  <div className="space-y-1 text-sm text-muted-foreground mb-4">
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4" /> {facility.location}
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4" /> Capacity: {facility.capacity}
                    </div>
                  </div>
                  <p className="text-sm line-clamp-2 text-slate-600 mb-4">{facility.description}</p>
                  
                  <div className="mt-auto flex justify-between items-center pt-4 border-t">
                    <span className="text-sm font-medium">
                      {facility.booking_count || 0} Bookings
                    </span>
                    <div className="flex gap-2">
                      <EditDialog facility={facility} />
                      <Button 
                        variant="ghost" 
                        size="icon" 
                        className="text-destructive hover:bg-destructive/10"
                        onClick={() => handleDelete(facility._id)}
                        disabled={deleteFacility.isPending}
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-slate-50 rounded-2xl border border-dashed">
            <h3 className="text-xl font-semibold mb-2">No facilities listed</h3>
            <p className="text-muted-foreground mb-6">You haven't added any facilities yet.</p>
            <Button asChild>
              <Link href="/add-facility">Add Your First Facility</Link>
            </Button>
          </div>
        )}
      </div>
    </Layout>
  );
}

function EditDialog({ facility }: { facility: any }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState(facility.name);
  const [type, setType] = useState(facility.facility_type);
  const [price, setPrice] = useState(facility.price_per_hour.toString());
  const [capacity, setCapacity] = useState(facility.capacity.toString());
  const [location, setLocation] = useState(facility.location);
  const [description, setDescription] = useState(facility.description);
  const [slots, setSlots] = useState(facility.available_slots.join(", "));
  const [image, setImage] = useState(facility.image);

  const { toast } = useToast();
  const queryClient = useQueryClient();

  const updateFacility = useUpdateFacility({
    mutation: {
      onSuccess: () => {
        toast({ title: "Facility updated" });
        queryClient.invalidateQueries({ queryKey: getGetMyFacilitiesQueryKey() });
        setOpen(false);
      },
      onError: (err: any) => {
        toast({ title: "Update failed", description: err?.message, variant: "destructive" });
      }
    }
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateFacility.mutate({
      id: facility._id,
      data: {
        name,
        facility_type: type,
        price_per_hour: Number(price),
        capacity: Number(capacity),
        location,
        description,
        available_slots: slots.split(",").map((s) => s.trim()).filter(Boolean),
        image
      }
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" size="sm" className="gap-2">
          <Edit className="w-4 h-4" /> Edit
        </Button>
      </DialogTrigger>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Edit Facility</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Facility Name</label>
              <Input value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Sport Type</label>
              <Select value={type} onValueChange={setType}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Football">Football</SelectItem>
                  <SelectItem value="Badminton">Badminton</SelectItem>
                  <SelectItem value="Swimming">Swimming</SelectItem>
                  <SelectItem value="Tennis">Tennis</SelectItem>
                  <SelectItem value="Basketball">Basketball</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Price per Hour (৳)</label>
              <Input type="number" value={price} onChange={(e) => setPrice(e.target.value)} required />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Capacity</label>
              <Input type="number" value={capacity} onChange={(e) => setCapacity(e.target.value)} required />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-medium">Location</label>
            <Input value={location} onChange={(e) => setLocation(e.target.value)} required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Image URL</label>
            <Input value={image} onChange={(e) => setImage(e.target.value)} required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Available Slots (comma separated)</label>
            <Input value={slots} onChange={(e) => setSlots(e.target.value)} placeholder="e.g. 10:00 AM, 11:00 AM" required />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium">Description</label>
            <Textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={4} required />
          </div>

          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>Cancel</Button>
            <Button type="submit" disabled={updateFacility.isPending}>
              {updateFacility.isPending ? "Saving..." : "Save Changes"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
