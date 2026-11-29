"use client";
import { useSearch } from "@/app/hooks/useSearch";
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { useQuery } from "convex/react";
import { useEffect, useState } from "react";
import { api } from "../../../../convex/_generated/api";
import { useUser } from "@clerk/nextjs";
import { File } from "lucide-react";
import { useRouter } from "next/navigation";
export default function SearchCommand() {
  const { isOpen, onClose, toggle } = useSearch();
  const documents = useQuery(api.documents.getSearch);
  const { user } = useUser();
  const [isMounted, setIsMounted] = useState(false);
  const router = useRouter();
  const handleSelect = (id: string) => {
    router.push(`/documents/${id}`);
    onClose();
  };
  useEffect(() => {
    setIsMounted(true);
  }, []);
  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        toggle();
      }
    };
    document.addEventListener("keydown", down);
    return () => document.removeEventListener("keydown", down);
  }, [toggle]);
  if (!isMounted) {
    return;
  }
  return (
    <CommandDialog open={isOpen} onOpenChange={onClose}>
      <Command>
        <CommandInput placeholder={`Search ${user?.fullName}'s Jotion...`} />
        <CommandList>
          <CommandEmpty>No results found.</CommandEmpty>
          <CommandGroup heading="Documents">
            {documents?.map((document) => (
              <CommandItem
                onSelect={() => handleSelect(document._id)}
                key={document._id}
                value={`${document._id}-${document.title}`}
                title={document.title}
              >
                {document.icon ? (
                  <p className="mr-1 text-[18px]">{document.icon}</p>
                ) : (
                  <File className="mr-1 w-4 h-4" />
                )}
                <span>{document.title}</span>
              </CommandItem>
            ))}
          </CommandGroup>
        </CommandList>
      </Command>
    </CommandDialog>
  );
}
