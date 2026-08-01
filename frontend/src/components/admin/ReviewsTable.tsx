"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { AdminReview } from "@/types/admin";
import { useState } from "react";
import { Trash2, EyeOff } from "lucide-react";

interface ReviewsTableProps {
  reviews: AdminReview[];
}

export function ReviewsTable({ reviews }: ReviewsTableProps) {
  const [items, setItems] = useState(reviews);

  const hideReview = async (id: string) => {
    const res = await fetch(`/api/proxy/admin/reviews/${id}/hide`, {
      method: "PATCH",
    });
    if (res.ok) setItems((prev) => prev.filter((r) => r.id !== id));
  };

  const deleteReview = async (id: string) => {
    const res = await fetch(`/api/proxy/admin/reviews/${id}`, {
      method: "DELETE",
    });
    if (res.ok) setItems((prev) => prev.filter((r) => r.id !== id));
  };

  if (items.length === 0) {
    return <p className="py-8 text-center text-muted-foreground">No reviews yet</p>;
  }

  return (
    <div className="overflow-hidden rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow className="bg-muted/50">
            <TableHead>User</TableHead>
            <TableHead>Rating</TableHead>
            <TableHead>Comment</TableHead>
            <TableHead>Date</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {items.map((review) => (
            <TableRow key={review.id}>
              <TableCell>
                <div className="text-sm font-medium text-foreground">
                  {review.user.name ?? review.user.email}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="secondary">{review.rating} / 5</Badge>
              </TableCell>
              <TableCell className="max-w-xs">
                <p className="truncate text-sm text-foreground">
                  {review.comment ?? <span className="text-muted-foreground">—</span>}
                </p>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {new Date(review.createdAt).toLocaleDateString("en-LK")}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex justify-end gap-1">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-muted-foreground hover:text-foreground"
                    onClick={() => hideReview(review.id)}
                  >
                    <EyeOff className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="text-red-500 hover:text-red-700"
                    onClick={() => deleteReview(review.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
