import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState, type FormEvent, type ReactNode } from "react";
import { Controller, useForm } from "react-hook-form";

import { FormField } from "@/components/form-field";
import { ImageField } from "@/components/image-field";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { CATEGORIES, imageError, itemSchema, SEASONS, type ItemValues } from "@/lib/wardrobe";
import { saveItem, type WardrobeItem } from "@/lib/wardrobe-data";

interface ItemFormProps {
  userId: string;
  item?: WardrobeItem;
  onSaved: () => void;
  secondaryAction?: ReactNode;
}

const TEXT_FIELDS = [
  { name: "brand", label: "Brand", maxLength: 100 },
  { name: "color", label: "Color", maxLength: 50 },
  { name: "size", label: "Size", maxLength: 30 },
] as const;
const SELECT_FIELDS = [
  { name: "category", label: "Category", options: CATEGORIES },
  { name: "season", label: "Season", options: SEASONS },
] as const;

export function ItemForm({ userId, item, onSaved, secondaryAction }: ItemFormProps) {
  const queryClient = useQueryClient();
  const [file, setFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);

  const initial = itemSchema.safeParse({ ...item, notes: item?.notes ?? "" });
  const form = useForm<ItemValues>({
    resolver: zodResolver(itemSchema),
    defaultValues: initial.success
      ? initial.data
      : { name: "", brand: "", color: "", size: "", notes: "" },
  });
  const { errors } = form.formState;

  const save = useMutation({
    mutationFn: (values: ItemValues) =>
      saveItem({ userId, values, file, ...(item ? { existing: item } : {}) }),
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: ["wardrobe", userId] }),
        queryClient.invalidateQueries({ queryKey: ["outfits", userId] }),
      ]);
      onSaved();
    },
    onError: (error) => console.error("Could not save item", error),
  });

  const submit = (event: FormEvent) => {
    const missingImage = !file && !item;
    if (missingImage) setFileError("Add an image of the item.");
    void form.handleSubmit((values) => {
      if (!missingImage) save.mutate(values);
    })(event);
  };

  return (
    <form
      noValidate
      onSubmit={submit}
      className="mt-10 grid gap-10 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] md:gap-14"
    >
      <ImageField
        file={file}
        currentSrc={item?.imageSrc ?? null}
        error={fileError}
        onSelect={(selected) => {
          const problem = imageError(selected);
          setFileError(problem);
          if (!problem) setFile(selected);
        }}
      />
      <div className="grid content-start gap-6 sm:grid-cols-2">
        <FormField label="Item name" error={errors.name?.message} className="sm:col-span-2">
          {(props) => <Input {...props} maxLength={100} {...form.register("name")} />}
        </FormField>
        {SELECT_FIELDS.map(({ name, label, options }) => (
          <FormField key={name} label={label} error={errors[name]?.message}>
            {(props) => (
              <Controller
                control={form.control}
                name={name}
                render={({ field }) => (
                  <Select value={field.value ?? ""} onValueChange={field.onChange}>
                    <SelectTrigger {...props} ref={field.ref} onBlur={field.onBlur}>
                      <SelectValue placeholder={`Choose a ${name}`} />
                    </SelectTrigger>
                    <SelectContent>
                      {options.map((option) => (
                        <SelectItem key={option} value={option}>
                          {option}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                )}
              />
            )}
          </FormField>
        ))}
        {TEXT_FIELDS.map(({ name, label, maxLength }) => (
          <FormField
            key={name}
            label={label}
            error={errors[name]?.message}
            {...(name === "brand" ? { className: "sm:col-span-2" } : {})}
          >
            {(props) => <Input {...props} maxLength={maxLength} {...form.register(name)} />}
          </FormField>
        ))}
        <FormField label="Notes" optional error={errors.notes?.message} className="sm:col-span-2">
          {(props) => <Textarea {...props} rows={4} maxLength={1000} {...form.register("notes")} />}
        </FormField>
        {save.isError && (
          <p role="alert" className="text-sm text-destructive sm:col-span-2">
            We couldn't save this item. Check your connection and try again.
          </p>
        )}
        <div className="flex flex-wrap gap-3 sm:col-span-2">
          <Button type="submit" disabled={save.isPending}>
            {save.isPending ? "Saving…" : item ? "Save Changes" : "Save Item"}
          </Button>
          {secondaryAction}
        </div>
      </div>
    </form>
  );
}
