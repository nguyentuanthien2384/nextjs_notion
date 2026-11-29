"use client";
import { cn } from "@/lib/utils";
import { useConvexAuth, useMutation } from "convex/react";
import {
  ChevronsLeft,
  Plus,
  PlusCircle,
  Search,
  Settings,
  Trash,
} from "lucide-react";
import { AlignJustify } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { useMediaQuery } from "usehooks-ts";
import UserItem from "./UserItem";
import { api } from "../../../../convex/_generated/api";
import Item from "./Item";
import { toast } from "sonner";
import DocumentList from "./DocumentList";
import { useParams, useRouter } from "next/navigation";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import Trashbox from "./Trashbox";
import { useSearch } from "@/app/hooks/useSearch";
import { useSettings } from "@/app/hooks/useSettings";
import NavBar from "./NavBar";
export default function Navigation() {
  const { isLoading } = useConvexAuth();
  const sidebarRef = useRef<HTMLBaseElement>(null);
  const navbarRef = useRef<HTMLDivElement>(null);
  const sidebarWidthRef = useRef<number>(0);
  const isMobile = useMediaQuery("(max-width: 767px)");
  const [toggle, setToggle] = useState<boolean>(isMobile);
  const mutateDocument = useMutation(api.documents.create);
  const router = useRouter();
  const search = useSearch();
  const settings = useSettings();
  const params = useParams();
  const handleMouseMove = (e: MouseEvent) => {
    let x = e.clientX;
    if (x < sidebarWidthRef.current) {
      x = sidebarWidthRef.current;
    }
    if (x > 500) {
      x = 500;
    }
    if (sidebarRef.current) {
      sidebarRef.current.style.width = `${x}px`;
    }
    if (navbarRef.current) {
      navbarRef.current.style.left = `${x}px`;
      navbarRef.current.style.width = `calc(100% - ${x}px)`;
    }
    document.body.style.userSelect = "none";
  };
  const handleMouseUp = () => {
    document.removeEventListener("mousemove", handleMouseMove);
    document.removeEventListener("mouseup", handleMouseUp);
    document.body.style.userSelect = "auto";
  };
  const handleMouseDown = () => {
    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
    if (sidebarRef.current) {
      sidebarRef.current.style.transition = "";
    }
    if (navbarRef.current) {
      navbarRef.current.style.transition = "";
    }
  };
  const handleToggleSidebar = () => {
    if (sidebarRef.current) {
      sidebarRef.current.style.width = "0";
      sidebarRef.current.style.transition = `all 0.3s ease-in-out`;
      sidebarRef.current.style.paddingLeft = "0";
      sidebarRef.current.style.paddingRight = "0";
    }

    if (navbarRef.current) {
      navbarRef.current.style.left = "20px";
      navbarRef.current.style.transition = `all 0.3s ease-in-out`;
      if (isMobile) {
        navbarRef.current.style.width = `100%`;
      }
    }

    setToggle(!toggle);
  };

  const handleResetSidebar = () => {
    if (navbarRef.current) {
      navbarRef.current.style.left = isMobile
        ? "100%"
        : `${sidebarWidthRef.current}px`;
      if (isMobile) {
        navbarRef.current.style.width = "0";
      } else {
        navbarRef.current.style.width = `calc(100% - ${sidebarWidthRef.current}px)`;
      }
    }
    if (sidebarRef.current) {
      if (isMobile) {
        sidebarRef.current.style.width = "100%";
      } else {
        sidebarRef.current.style.width = `${sidebarWidthRef.current}px`;
      }

      sidebarRef.current.style.paddingLeft = "";
      sidebarRef.current.style.paddingRight = "";
    }
    setToggle(!toggle);
  };

  const handleCreate = () => {
    const promise = mutateDocument({
      title: "Untitled",
    }).then((documentId) => {
      router.push(`/documents/${documentId}`);
    });
    toast.promise(promise, {
      loading: "Creating a note...",
      success: "Note created successfully",
      error: "Failed to create note",
    });
  };

  useEffect(() => {
    sidebarWidthRef.current = sidebarRef.current?.clientWidth || 0;
  }, [isLoading]);

  if (isLoading) {
    return;
  }

  return (
    <>
      <aside
        ref={sidebarRef}
        className={cn(
          "group/sidebar z-[9999] relative bg-[#efefef] dark:bg-secondary h-full overflow-x-hidden",
          isMobile
            ? "w-0 px-0 transition-all duration-300 ease-in-out"
            : "w-[250px]",
        )}
      >
        <UserItem />
        <Item label="New page" icon={PlusCircle} onClick={handleCreate} />
        <Item
          label="Search"
          icon={Search}
          isSearch
          onClick={() => {
            search.toggle();
          }}
        />
        <Item
          label="Settings"
          icon={Settings}
          onClick={() => settings.onOpen()}
        />

        <div className="mt-3">
          <DocumentList />
          <Item label="Add a page" icon={Plus} onClick={handleCreate} />
          <Popover>
            <PopoverTrigger className="mt-4 w-full">
              <Item label="Trash" icon={Trash} />
            </PopoverTrigger>
            <PopoverContent
              className="p-0 w-72"
              side={isMobile ? "bottom" : "right"}
            >
              <Trashbox />
            </PopoverContent>
          </Popover>
        </div>

        <div
          className={cn(
            "top-3 right-[5px] absolute hover:bg-gray-300 group-hover/sidebar:opacity-100 rounded-sm text-[#999] transition-all duration-300 cursor-pointer",
            isMobile ? "opacity-100" : "opacity-0",
          )}
          onClick={handleToggleSidebar}
        >
          <ChevronsLeft />
        </div>
        <div
          onMouseDown={handleMouseDown}
          className="top-0 right-0 absolute bg-gray-300 dark:bg-gray-600 opacity-0 group-hover/sidebar:opacity-100 w-[4px] h-full transition-all duration-300 cursor-ew-resize"
        ></div>
      </aside>
      <div
        ref={navbarRef}
        className={cn(
          "top-0 z-[9999] absolute bg-white",
          !toggle ? "w-[calc(100%-250px)]" : "w-[calc(100%-20px)]",
          isMobile ? "left-5 w-[calc(100%-20px)]" : "left-[250px]",
        )}
      >
        {params.id ? (
          <NavBar isCollapsed={toggle} onResetWidth={handleResetSidebar} />
        ) : (
          toggle && (
            <>
              <div className="py-3 cursor-pointer" onClick={handleResetSidebar}>
                <AlignJustify />
              </div>
            </>
          )
        )}
      </div>
    </>
  );
}
