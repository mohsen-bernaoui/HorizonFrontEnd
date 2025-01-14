import * as React from "react";
import {
  AudioWaveform,
  BookOpen,
  Bot,
  Briefcase,
  ChevronsUpDown,
  Command,
  Frame,
  GalleryVerticalEnd,
  LogIn,
  Map,
  PieChart,
  Settings2,
  SquareTerminal,
  User,
  UserPlus,
  Users,
} from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { NavMain } from "@/SideBar/SidebarContent/nav-main";
import { NavProjects } from "@/SideBar/SidebarContent/nav-projects";
import { NavUser } from "@/SideBar/SidebarContent/nav-user";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarRail,
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from "@/components/ui/sidebar";
import { Link, Outlet, useLocation } from "react-router-dom";
import Footer from "@/Layout/Footer/Footer";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";

// This is sample data.
const data = {
  user: {
    name: "shadcn",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    {
      title: "Personnel et Étudiants",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Étudiants",
          url: "/Etudiants",
          icon: User, // Icon added
        },
        {
          title: "Enseignants",
          url: "/Enseignant",
          icon: Users, // Icon added
        },
        {
          title: "Classe",
          url: "/Classe",
        },
        {
          title: "Classe",
          url: "/Classe",
        },
        {
          title: "Personnel",
          url: "#",
        },
      ],
    },
    {
      title: "Ressource",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Classe",
          url: "/Classe",
        },
      ]
    
    },
    {
      title: "Models",
      url: "#",
      icon: Bot,
      items: [
        {
          title: "Genesis",
          url: "#",
        },
        {
          title: "Login",
          url: "/login",
          icon: LogIn, // Icon added
        },
        {
          title: "Create sub admin",
          url: "/create-sub-admin",
          icon: UserPlus, // Icon added
        },
      ],
    },
  ],
};


function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const location = useLocation();
  const pathnames = location.pathname.split("/").filter(Boolean);
  return (
    <SidebarProvider>
      {/* Sidebar */}
      <Sidebar collapsible="icon" {...props} >
       
        <SidebarContent className="mt-20">
          <NavMain items={data.navMain} />
        </SidebarContent>
        <SidebarFooter>
          <NavUser user={data.user} />
        </SidebarFooter>
        <SidebarRail />
      </Sidebar>

      {/* Main Content Area */}
      <SidebarInset>
        <header className="flex h-26 shrink-0 items-center gap-2 transition-[width,height] ease-linear group-has-[[data-collapsible=icon]]/sidebar-wrapper:h-12">
          <div className="flex items-center gap-2 px-4">
            <SidebarTrigger className="-ml-1" />
          </div>
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem>
                <Link to="/" className="text-gray-300 hover:text-white">
                  Dashboard
                </Link>
              </BreadcrumbItem>
              {pathnames.map((segment, index) => {
                const url = `/${pathnames.slice(0, index + 1).join("/")}`;
                return (
                  <React.Fragment key={url}>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                      <BreadcrumbLink as={Link} to={url}>
                        {segment.replace(/-/g, " ")}
                      </BreadcrumbLink>
                    </BreadcrumbItem>
                  </React.Fragment>
                );
              })}
            </BreadcrumbList>
          </Breadcrumb>
        </header>

        {/* Page Content */}
        <main className="p-4 bg-gray-100 min-h-screen">
          <Outlet />
        </main>

        {/* Footer */}
        <Footer />
      </SidebarInset>
    </SidebarProvider>
  );
}

export default AppSidebar;
