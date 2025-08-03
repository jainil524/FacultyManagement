import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/app-sidebar";
import { Outlet } from "react-router-dom";

export default function FacultyLayout() {
    return (
        <SidebarProvider>
            <AppSidebar />
            <main className="w-full">
                <SidebarTrigger />
                <Outlet /> {/* This renders the nested route (e.g., /faculty/dashboard) */}
            </main>
        </SidebarProvider>
    );
}
