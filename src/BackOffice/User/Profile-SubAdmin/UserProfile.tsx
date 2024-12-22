import React, { useEffect, useState } from "react";
import { User, Mail, Phone, Activity, MapPin, Calendar } from "lucide-react";
import { users, User as UserType } from "@/utils/mock-data";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

function UserProfile() {
  const { userId } = useParams<{ userId: string }>();
  const [user, setUser] = useState<UserType | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1000));
      const foundUser = users.find((u) => u.id === userId);
      setUser(foundUser || null);
      setLoading(false);
    };
    fetchUser();
  }, [userId]);

  if (loading) {
    return (
      <Card className="w-full max-w-2xl mx-auto my-8">
        <CardHeader>
          <Skeleton className="h-8 w-3/4" />
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {Array.from({ length: 5 }).map((_, index) => (
              <div key={index} className="flex items-center space-x-4">
                <Skeleton className="h-10 w-10 rounded-full" />
                <div className="space-y-2">
                  <Skeleton className="h-4 w-[250px]" />
                  <Skeleton className="h-4 w-[200px]" />
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!user) {
    return (
      <Card className="w-full max-w-2xl mx-auto my-8">
        <CardContent className="text-center py-8">
          <p className="text-xl font-semibold">User not found</p>
          <Button onClick={() => navigate("/List-Sub-Admin")} className="mt-4">
            Return to List
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="w-full max-w-2xl mx-auto my-8">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-2xl font-bold">User Profile</CardTitle>
        <div className="flex space-x-2">
          <Button onClick={() => navigate("/List-Sub-Admin")} variant="outline">
            Return to List
          </Button>
          <Button onClick={() => navigate(`/edit-sub-admin/${userId}`)}>
            Edit
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        <dl className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="flex items-center space-x-2">
            <User className="h-5 w-5 text-gray-500" />
            <dt className="font-medium text-gray-500">Nom:</dt>
            <dd>{`${user.firstName} ${user.lastName}`}</dd>
          </div>
          <div className="flex items-center space-x-2">
            <Mail className="h-5 w-5 text-gray-500" />
            <dt className="font-medium text-gray-500">Email:</dt>
            <dd>{user.email}</dd>
          </div>
          <div className="flex items-center space-x-2">
            <Phone className="h-5 w-5 text-gray-500" />
            <dt className="font-medium text-gray-500">Numéro de téléphone:</dt>
            <dd>{user.phone}</dd>
          </div>
          <div className="flex items-center space-x-2">
            <Activity className="h-5 w-5 text-gray-500" />
            <dt className="font-medium text-gray-500">Status:</dt>
            <dd
              className={
                user.status === "active" ? "text-green-600" : "text-red-600"
              }
            >
              {user.status}
            </dd>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-5 w-5 text-gray-500" />
            <dt className="font-medium text-gray-500">Location:</dt>
            <dd>{`${user.city}, ${user.state} ${user.zip}`}</dd>
          </div>
          <div className="flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-gray-500" />
            <dt className="font-medium text-gray-500">Date de Naissance:</dt>
            <dd>{user.dob}</dd>
          </div>
        </dl>
      </CardContent>
    </Card>
  );
}

export default UserProfile;
