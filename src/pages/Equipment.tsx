import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useEquipmentListings, useEquipmentCategories } from "@/hooks/useEquipment";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { MapPin, Search, Loader2 } from "lucide-react";

export default function Equipment() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("");
  const [location, setLocation] = useState("");

  const { data: categories } = useEquipmentCategories();
  const { data: equipment, isLoading } = useEquipmentListings({
    category: category && category !== "all" ? category : undefined,
    location: location || undefined,
  });

  const filteredEquipment = equipment?.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase()) ||
    item.equipment_type.toLowerCase().includes(search.toLowerCase())
  );

  const statusColors = {
    available: "bg-green-500/10 text-green-500",
    busy: "bg-yellow-500/10 text-yellow-500",
    offline: "bg-muted text-muted-foreground",
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <h1 className="text-3xl font-display font-bold mb-2">Mining Equipment</h1>
            <p className="text-muted-foreground">
              Browse and find the equipment you need for your mining operations.
            </p>
          </div>

          {/* Filters */}
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search equipment..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="All Categories" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                {categories?.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Location..."
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="pl-9"
              />
            </div>
            <Link to="/dashboard/equipment/new">
              <Button className="w-full">List Your Equipment</Button>
            </Link>
          </div>

          {/* Results */}
          {isLoading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          ) : filteredEquipment && filteredEquipment.length > 0 ? (
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredEquipment.map((item) => (
                <Link key={item.id} to={`/equipment/${item.id}`}>
                  <Card className="h-full hover:border-primary/50 transition-colors overflow-hidden">
                    <div className="aspect-video bg-muted flex items-center justify-center">
                      {item.images && item.images.length > 0 ? (
                        <img
                          src={item.images[0]}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <span className="text-4xl">🚜</span>
                      )}
                    </div>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-semibold line-clamp-1">{item.title}</h3>
                          <p className="text-sm text-muted-foreground">{item.equipment_type}</p>
                        </div>
                        <Badge className={statusColors[item.availability_status]}>
                          {item.availability_status}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                        <MapPin className="h-3 w-3" />
                        {item.location}
                      </div>
                      <div className="flex items-center justify-between">
                        <div>
                          {item.price_daily ? (
                            <span className="font-semibold text-primary">
                              R{item.price_daily.toLocaleString()}/day
                            </span>
                          ) : (
                            <span className="text-sm text-muted-foreground">Contact for pricing</span>
                          )}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground mb-4">No equipment found matching your criteria.</p>
              <Link to="/dashboard/equipment/new">
                <Button>List Your Equipment</Button>
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
