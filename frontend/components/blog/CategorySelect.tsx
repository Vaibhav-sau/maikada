"use client";

import { useEffect, useState } from "react";

import { getCategories } from "@/services/category.service";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface Category {
  id: string;
  name: string;
}

interface Props {
  value: string;
  onChange: (value: string) => void;
}

export default function CategorySelect({
  value,
  onChange,
}: Props) {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCategories() {
      try {
        const response = await getCategories();

        setCategories(response.data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    loadCategories();
  }, []);

  if (loading) {
    return (
      <p className="text-sm text-gray-500">
        Loading categories...
      </p>
    );
  }

  return (
    <Select
      value={value}
      onValueChange={onChange}
    >
      <SelectTrigger>

        <SelectValue placeholder="Choose a category" />

      </SelectTrigger>

      <SelectContent>

        {categories.map((category) => (

          <SelectItem
            key={category.id}
            value={category.id}
          >

            {category.name}

          </SelectItem>

        ))}

      </SelectContent>

    </Select>
  );
}